"""One diagnostic at a time, with genuine progress and resilient collectors."""
import copy
import threading
import time
from .collectors import collect_system, collect_cpu_memory, collect_battery, collect_storage, collect_gpu
from .model import create_report, interpret, section
from .advanced import collect_windows_details, collect_security
from .projection import project_battery
from .lifetime import summarize_lifetime
from .deep_scan import collect_deep_windows


class ScanManager:
    def __init__(self, store, security=None):
        self.store = store
        self.security = security
        self.lock = threading.RLock()
        self.state = {"status": "idle", "progress": 0, "logs": [], "report": None}

    def snapshot(self):
        with self.lock: return copy.deepcopy(self.state)

    def log(self, message, progress):
        with self.lock:
            self.state["progress"] = progress
            self.state["logs"].append({"time": time.strftime("%H:%M:%S"), "message": message})

    def start(self, extended=False):
        with self.lock:
            if self.state["status"] == "running": return False
            self.state = {"status": "running", "progress": 0, "logs": [], "report": None}
            threading.Thread(target=self._run, args=(extended,), daemon=True).start()
            return True

    def _run(self, extended=False):
        report = create_report()
        steps = [
            ("Lecture des informations du système", collect_system, "system", "Système"),
            ("Lecture du processeur et de la mémoire", collect_cpu_memory, "cpu", "Processeur et mémoire"),
            ("Recherche des informations de batterie", collect_battery, "battery", "Batterie"),
            ("Lecture du stockage et recherche SMART", collect_storage, "storage", "Stockage"),
            ("Recherche de la carte graphique", collect_gpu, "gpu", "Carte graphique"),
            ("Lecture de l'inventaire matériel et système", collect_windows_details, "inventory", "Inventaire"),
            ("Lecture de l'état antivirus et des détections connues", collect_security, "security", "Sécurité antivirus"),
        ]
        if extended:
            steps.append(("Lecture approfondie autorisée des périphériques et disques", collect_deep_windows, "deep_windows", "Diagnostic approfondi"))
        try:
            for i, (title, operation, key, label) in enumerate(steps):
                self.log(title + "…", int(i * 80 / len(steps)))
                try: operation(report)
                except Exception:
                    # Do not place raw exception text, paths or secrets into the report.
                    placeholder = section(key, label, "Lecture indisponible.")
                    placeholder["notes"].append("Ce module n'a pas pu terminer la lecture. Vérifiez la compatibilité et les autorisations.")
                    report["sections"].append(placeholder)
                    self.log("Lecture partielle : données non accessibles pour ce module.", int((i + 1) * 80 / len(steps)))
            self.log("Application des règles d'interprétation…", 85)
            interpret(report)
            try:
                enabled = self.store.enabled()
                if enabled:
                    report["battery_tracking_period"] = self.store.battery_period()
                    report["battery_continuity_confirmed"] = self.store.battery_continuity()
                report["battery_projection"] = project_battery(report, self.store.list(limit=500) if enabled else [], enabled)
            except Exception:
                report["battery_projection"] = {"status": "indisponible", "message": "Projection indisponible : historique illisible.", "limitations": "Aucune date de panne ne peut être déduite d'une mesure isolée."}
            report["lifetime_review"] = summarize_lifetime(report)
            if self.security and isinstance(report.get("security"), dict):
                report["security"]["antivirus_action"] = self.security.snapshot()
            self.log("Préparation du rapport…", 92)
            try:
                if self.store.save(report): self.log("Rapport ajouté à l'historique local autorisé.", 97)
            except (OSError, ValueError):
                report["limitations"].append("Enregistrement local impossible; ce rapport reste disponible dans la session.")
            except Exception:
                report["limitations"].append("Historique local indisponible; ce rapport reste disponible dans la session.")
            with self.lock:
                self.state.update({"report": report, "status": "complete", "progress": 100})
                self.state["logs"].append({"time": time.strftime("%H:%M:%S"), "message": "Analyse terminée."})
        except Exception:
            with self.lock:
                self.state["status"] = "error"
                self.state["logs"].append({"time": time.strftime("%H:%M:%S"), "message": "L'analyse n'a pas pu être terminée."})
