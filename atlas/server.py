"""Local-only HTTP bridge. No external service, tracking, or cross-origin API."""
import hmac
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import secrets
from urllib.parse import urlsplit
from .scan import ScanManager
from .store import HistoryStore
from .security import SecurityManager, security_snapshot


FRONTEND = Path(__file__).resolve().parent.parent / "frontend"


class AtlasServer(ThreadingHTTPServer):
    daemon_threads = True

    def __init__(self, address=("127.0.0.1", 0), store=None):
        super().__init__(address, Handler)
        self.token = secrets.token_hex(32)
        self.store = store or HistoryStore()
        self.security = SecurityManager()
        self.scans = ScanManager(self.store, self.security)


class Handler(BaseHTTPRequestHandler):
    server_version = "DeviceAtlas"
    def log_message(self, *args): pass  # Requests may contain private local data.

    def send_bytes(self, status, data, content_type="application/json; charset=utf-8"):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("Content-Security-Policy", "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'")
        self.end_headers()
        self.wfile.write(data)

    def send_json(self, status, obj):
        self.send_bytes(status, json.dumps(obj, ensure_ascii=False).encode("utf-8"))

    def host_ok(self):
        return self.headers.get("Host", "") == f"127.0.0.1:{self.server.server_address[1]}"

    def authorized(self):
        token = self.headers.get("X-DeviceAtlas-Token", "")
        return self.host_ok() and hmac.compare_digest(token, self.server.token)

    def do_GET(self):
        if not self.host_ok(): return self.send_json(403, {"error": "Accès refusé."})
        path = urlsplit(self.path).path
        files = {"/": ("index.html", "text/html; charset=utf-8"),
                 "/app.js": ("app.js", "text/javascript; charset=utf-8"),
                 "/i18n.js": ("i18n.js", "text/javascript; charset=utf-8"),
                 "/lifetime.js": ("lifetime.js", "text/javascript; charset=utf-8"),
                 "/conditions.txt": ("conditions.txt", "text/plain; charset=utf-8"),
                 "/repair_catalog.js": ("repair_catalog.js", "text/javascript; charset=utf-8"),
                 "/repair.js": ("repair.js", "text/javascript; charset=utf-8"),
                 "/style.css": ("style.css", "text/css; charset=utf-8")}
        if path in files:
            name, mime = files[path]
            try:
                content = (FRONTEND / name).read_text(encoding="utf-8")
                return self.send_bytes(200, content.encode("utf-8"), mime)
            except OSError: return self.send_json(404, {"error": "Interface introuvable."})
        if not self.authorized(): return self.send_json(403, {"error": "Accès refusé."})
        try:
            if path == "/api/state": return self.send_json(200, self.server.scans.snapshot())
            if path == "/api/security/state": return self.send_json(200, self.server.security.snapshot())
            if path == "/api/security/report": return self.send_json(200, security_snapshot())
            if path == "/api/history": return self.send_json(200, {"enabled": self.server.store.enabled(), "reports": self.server.store.list()})
        except Exception:
            return self.send_json(500, {"error": "Données locales indisponibles."})
        return self.send_json(404, {"error": "Route introuvable."})

    def do_POST(self):
        expected_origin = f"http://127.0.0.1:{self.server.server_address[1]}"
        if not self.authorized() or self.headers.get("Origin") != expected_origin:
            return self.send_json(403, {"error": "Accès refusé."})
        if self.headers.get("Content-Type", "").split(";")[0].strip().lower() != "application/json":
            return self.send_json(415, {"error": "Format non pris en charge."})
        try:
            size = int(self.headers.get("Content-Length", "0"))
            if not 0 <= size <= 48000: return self.send_json(413, {"error": "Requête trop grande."})
            data = json.loads(self.rfile.read(size) or b"{}")
            if not isinstance(data, dict): raise ValueError()
        except (ValueError, TypeError): return self.send_json(400, {"error": "Requête invalide."})
        path = urlsplit(self.path).path
        try:
            if path == "/api/scan":
                extended = data.get("extended", False)
                if not isinstance(extended, bool): return self.send_json(400, {"error": "Option d'analyse invalide."})
                if extended and data.get("consent") is not True: return self.send_json(400, {"error": "Confirmez l'avertissement avant l'analyse approfondie."})
                if not self.server.scans.start(extended=extended): return self.send_json(409, {"error": "Une analyse est déjà en cours."})
                return self.send_json(202, {"started": True})
            if path == "/api/security/start":
                if data.get("kind") not in ("fullscan", "remediate"): return self.send_json(400, {"error": "Action inconnue."})
                language = data.get("language", "fr")
                if language not in ("fr", "en"): return self.send_json(400, {"error": "Langue non prise en charge."})
                ok, message = self.server.security.start(data["kind"], language)
                if not ok: return self.send_json(409, {"error": message})
                return self.send_json(202, {"started": True, "message": message})
            if path == "/api/history/settings":
                if not isinstance(data.get("enabled"), bool): return self.send_json(400, {"error": "Valeur invalide."})
                self.server.store.set_enabled(data["enabled"])
                return self.send_json(200, {"enabled": self.server.store.enabled()})
            if path == "/api/history/clear":
                if data.get("confirm") is not True: return self.send_json(400, {"error": "Confirmation requise."})
                self.server.store.clear()
                return self.send_json(200, {"cleared": True})
            if path == "/api/history/battery-replaced":
                if data.get("confirm") is not True: return self.send_json(400, {"error": "Confirmation requise."})
                if not self.server.store.enabled(): return self.send_json(409, {"error": "Activez d'abord l'historique local."})
                self.server.store.battery_period(reset=True)
                return self.send_json(200, {"updated": True})
            if path == "/api/history/battery-continuity":
                if data.get("confirm") is not True: return self.send_json(400, {"error": "Confirmation requise."})
                if not self.server.store.enabled(): return self.send_json(409, {"error": "Activez d'abord l'historique local."})
                self.server.store.battery_continuity(confirm=True)
                return self.send_json(200, {"confirmed": True})
        except Exception:
            return self.send_json(500, {"error": "L'opération locale a échoué."})
        return self.send_json(404, {"error": "Route introuvable."})
