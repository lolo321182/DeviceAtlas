import json
import tempfile
import threading
import time
import unittest
from pathlib import Path
from unittest.mock import patch
from urllib.error import HTTPError
from urllib.request import Request, urlopen

from atlas.model import create_report, interpret, metric, ratio_percent, section
from atlas.collectors import collect_battery, smart_extract
from atlas.server import AtlasServer
from atlas.store import HistoryStore


class InterpretationTests(unittest.TestCase):
    def test_battery_ratio_requires_valid_comparable_values(self):
        self.assertEqual(ratio_percent(4000, 5000), 80.0)
        self.assertEqual(ratio_percent(5100, 5000), 102.0)
        for full, design in [(0, 100), (100, 0), (None, 100), (True, 1), (200, 100)]:
            self.assertIsNone(ratio_percent(full, design))

    def test_battery_alert_is_not_a_predicted_lifetime(self):
        report = create_report()
        b = section("battery", "Batterie", "")
        b["metrics"].append(metric("health_pct", "Capacité", 79, "%"))
        report["sections"].append(b)
        interpret(report)
        self.assertEqual(b["status"], "surveiller")
        self.assertEqual(len(report["findings"]), 1)
        self.assertEqual(report["lifetime"]["status"], "indisponible")
        b["metrics"][0]["value"] = None
        report["findings"] = []
        b["status"] = "non_evalue"
        interpret(report)
        self.assertEqual(b["status"], "non_evalue")
        self.assertEqual(report["findings"], [])

    def test_windows_battery_only_uses_actual_reported_capacities(self):
        row = {"EstimatedChargeRemaining": 57, "DesignCapacity": 50000, "FullChargeCapacity": 35000}
        report = create_report()
        with patch("atlas.collectors.platform.system", return_value="Windows"), patch("atlas.collectors.cim", return_value=[row]):
            collect_battery(report)
        values = {m["key"]: m["value"] for m in report["sections"][0]["metrics"]}
        self.assertEqual(values["charge_pct"], 57)
        self.assertEqual(values["health_pct"], 70)
        row["FullChargeCapacity"] = None
        report = create_report()
        with patch("atlas.collectors.platform.system", return_value="Windows"), patch("atlas.collectors.cim", return_value=[row]):
            collect_battery(report)
        values = {m["key"]: m["value"] for m in report["sections"][0]["metrics"]}
        self.assertIsNone(values["health_pct"])

    def test_smart_warning_and_serial_not_exported(self):
        data = {"model_name": "Example", "serial_number": "SERIAL_SECRET", "smart_status": {"passed": True},
                "nvme_smart_health_information_log": {"critical_warning": 1, "percentage_used": 14}}
        result = smart_extract(data, 1)
        self.assertNotIn("SERIAL_SECRET", json.dumps(result))
        self.assertTrue(next(x["value"] for x in result if x["key"] == "smart_alert_1"))
        r = create_report()
        s = section("storage", "Stockage", "")
        s["metrics"] = result
        r["sections"].append(s)
        interpret(r)
        self.assertEqual(s["status"], "critique")
        self.assertIn("sauvegard", r["findings"][0]["detail"].lower())


class HistoryTests(unittest.TestCase):
    def test_history_only_created_after_consent_and_can_be_cleared(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "data" / "history.sqlite3"
            store = HistoryStore(path)
            r = create_report()
            self.assertFalse(store.enabled())
            self.assertFalse(store.save(r))
            self.assertFalse(path.exists())
            store.set_enabled(True)
            self.assertTrue(store.save(r))
            self.assertEqual(len(store.list()), 1)
            store.set_enabled(False)
            self.assertFalse(store.save(r))
            self.assertEqual(len(store.list()), 1)
            store.clear()
            self.assertEqual(store.list(), [])


class IntegrationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory()
        cls.db = Path(cls.tmp.name) / "history.sqlite3"
        cls.server = AtlasServer(store=HistoryStore(cls.db))
        cls.base = f"http://127.0.0.1:{cls.server.server_address[1]}"
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        cls.thread.join()
        cls.tmp.cleanup()

    def request(self, path, method="GET", body=None, token=True, origin=True, host=None):
        headers = {}
        if token: headers["X-DeviceAtlas-Token"] = self.server.token
        if host: headers["Host"] = host
        data = None
        if method == "POST":
            headers["Content-Type"] = "application/json"
            if origin: headers["Origin"] = self.base
            data = json.dumps(body or {}).encode()
        try:
            with urlopen(Request(self.base + path, data=data, headers=headers, method=method), timeout=5) as r:
                return r.status, json.loads(r.read())
        except HTTPError as e:
            return e.code, json.loads(e.read())

    def test_api_requires_token_origin_and_loopback_host(self):
        self.assertEqual(self.request("/api/state", token=False)[0], 403)
        self.assertEqual(self.request("/api/scan", "POST", token=True, origin=False)[0], 403)
        self.assertEqual(self.request("/api/state", host="attacker.example")[0], 403)
        self.assertEqual(self.request("/api/state")[0], 200)

    def test_deep_scan_requires_explicit_consent_and_valid_flag(self):
        with patch.object(self.server.scans, "start", return_value=True) as start:
            self.assertEqual(self.request("/api/scan", "POST", {"extended": True})[0], 400)
            self.assertEqual(self.request("/api/scan", "POST", {"extended": True, "consent": "true"})[0], 400)
            self.assertEqual(self.request("/api/scan", "POST", {"extended": "true", "consent": True})[0], 400)
            start.assert_not_called()
            self.assertEqual(self.request("/api/scan", "POST", {"extended": True, "consent": True})[0], 202)
            start.assert_called_once_with(extended=True)

    def test_real_local_scan_without_history_then_opt_in(self):
        self.assertEqual(self.request("/api/scan", "POST")[0], 202)
        deadline = time.time() + 30
        while time.time() < deadline:
            _, state = self.request("/api/state")
            if state["status"] in ("complete", "error"): break
            time.sleep(0.15)
        self.assertEqual(state["status"], "complete")
        self.assertTrue(state["report"]["sections"])
        self.assertEqual(state["report"]["lifetime"]["status"], "indisponible")
        self.assertFalse(self.db.exists())
        self.assertEqual(self.request("/api/history/settings", "POST", {"enabled": True})[0], 200)
        self.assertTrue(self.db.exists())
        self.assertEqual(self.request("/api/scan", "POST")[0], 202)
        deadline = time.time() + 30
        while time.time() < deadline:
            _, state = self.request("/api/state")
            if state["status"] in ("complete", "error"): break
            time.sleep(0.15)
        self.assertEqual(state["status"], "complete")
        _, history = self.request("/api/history")
        self.assertEqual(len(history["reports"]), 1)
        self.assertEqual(self.request("/api/history/clear", "POST", {"confirm": True})[0], 200)
        self.assertEqual(self.request("/api/history")[1]["reports"], [])


if __name__ == "__main__": unittest.main()
