"""Optional local history; the database is never created before consent."""
import json
import os
from pathlib import Path
import sqlite3
import threading
import uuid


def default_path():
    if os.name == "nt":
        base = Path(os.environ.get("LOCALAPPDATA") or Path.home() / "AppData" / "Local")
    elif os.uname().sysname == "Darwin":
        base = Path.home() / "Library" / "Application Support"
    else:
        base = Path(os.environ.get("XDG_DATA_HOME") or Path.home() / ".local" / "share")
    return base / "DeviceAtlas" / "history.sqlite3"


class HistoryStore:
    def __init__(self, path=None):
        self.path = Path(path) if path else default_path()
        self.lock = threading.RLock()

    def _db(self):
        db = sqlite3.connect(self.path, timeout=5)
        db.execute("CREATE TABLE IF NOT EXISTS preferences (key TEXT PRIMARY KEY, value TEXT NOT NULL)")
        db.execute("CREATE TABLE IF NOT EXISTS scans (id INTEGER PRIMARY KEY, scanned_at TEXT NOT NULL, report TEXT NOT NULL)")
        return db

    def enabled(self):
        with self.lock:
            if not self.path.exists(): return False
            with self._db() as db:
                row = db.execute("SELECT value FROM preferences WHERE key='history'").fetchone()
                return bool(row and row[0] == "on")

    def set_enabled(self, enabled):
        with self.lock:
            if not enabled and not self.path.exists(): return
            self.path.parent.mkdir(parents=True, exist_ok=True, mode=0o700)
            with self._db() as db:
                db.execute("INSERT OR REPLACE INTO preferences(key,value) VALUES('history',?)", ("on" if enabled else "off",))
            try: os.chmod(self.path, 0o600)
            except OSError: pass

    def save(self, report):
        with self.lock:
            if not self.enabled(): return False
            with self._db() as db:
                db.execute("INSERT INTO scans(scanned_at, report) VALUES(?, ?)",
                           (report["scanned_at"], json.dumps(report, ensure_ascii=False)))
            return True

    def battery_period(self, reset=False):
        """Random local period, not a battery serial; only after history is enabled."""
        with self.lock:
            if not self.enabled(): return None
            with self._db() as db:
                row = db.execute("SELECT value FROM preferences WHERE key='battery_period'").fetchone()
                value = uuid.uuid4().hex if reset or not row else row[0]
                if reset or not row:
                    db.execute("INSERT OR REPLACE INTO preferences(key,value) VALUES('battery_period',?)", (value,))
                    db.execute("INSERT OR REPLACE INTO preferences(key,value) VALUES('battery_continuity','off')")
                return value

    def battery_continuity(self, confirm=False):
        with self.lock:
            if not self.enabled(): return False
            self.battery_period()
            with self._db() as db:
                if confirm:
                    db.execute("INSERT OR REPLACE INTO preferences(key,value) VALUES('battery_continuity','on')")
                row = db.execute("SELECT value FROM preferences WHERE key='battery_continuity'").fetchone()
                return bool(row and row[0] == "on")

    def list(self, limit=100):
        with self.lock:
            if not self.path.exists(): return []
            with self._db() as db:
                return [json.loads(row[0]) for row in db.execute("SELECT report FROM scans ORDER BY id DESC LIMIT ?", (max(1, min(500, int(limit))),))]

    def clear(self):
        with self.lock:
            if not self.path.exists(): return
            with self._db() as db: db.execute("DELETE FROM scans")
