import json
import tempfile
import threading
import unittest
from pathlib import Path
from unittest.mock import Mock, patch
from urllib.error import HTTPError
from urllib.request import Request, urlopen

from atlas.advanced import collect_security
from atlas.collectors import Unavailable
from atlas.model import create_report, interpret
from atlas.security import SecurityManager, security_snapshot
from atlas.server import AtlasServer
from atlas.store import HistoryStore


class DefenderSnapshotTests(unittest.TestCase):
    def test_detection_history_is_separate_from_active_and_paths_are_omitted(self):
        results = [
            {"AntivirusEnabled": True, "RealTimeProtectionEnabled": True, "AMRunningMode": "Normal", "AntivirusSignatureVersion": "1.2"},
            [{"ThreatID": 77, "ThreatName": "Test threat", "IsActive": False, "SeverityID": 3, "Resources": [r"file:_C:\Users\Private\Documents\secret.txt"]}],
            [{"ThreatID": 77, "ThreatStatusID": 3, "ActionSuccess": True, "Resources": [r"file:_C:\Users\Private\Documents\secret.txt"]}],
            {"DisableArchiveScanning": False, "ExclusionPath": [r"C:\Users\Private\Secrets"], "ExclusionExtension": None},
        ]
        with patch("atlas.security.is_windows", return_value=True), patch("atlas.security.elevated", return_value=True), patch("atlas.security.powershell_json", side_effect=results):
            data = security_snapshot()
        self.assertTrue(data["defender_available"])
        self.assertFalse(data["threats"][0]["active"])
        self.assertEqual(data["detections"][0]["status"], "En quarantaine")
        self.assertEqual(data["policy"]["excluded_paths_count"], 1)
        self.assertNotIn("Private", json.dumps(data))
        self.assertNotIn("secret.txt", json.dumps(data))
        report = create_report()
        with patch("atlas.advanced.security_snapshot", return_value=data): collect_security(report)
        interpret(report)
        self.assertFalse(any("Menace active" in x["title"] for x in report["findings"]))

    def test_active_threat_is_reported_but_not_given_fake_cleanup_result(self):
        data = {"platform":"Windows", "administrator":True, "collected_at":"2026-10-27T00:00:00Z",
                "protection":{"antivirus_enabled":True}, "policy":{}, "threats_available":True,
                "detections_available":True, "threats":[{"active":True}], "detections":[], "notes":[]}
        report = create_report()
        with patch("atlas.advanced.security_snapshot", return_value=data): collect_security(report)
        interpret(report)
        self.assertTrue(any("Menace active" in x["title"] for x in report["findings"]))
        self.assertNotIn("supprimée", json.dumps(report, ensure_ascii=False).lower())

    def test_failure_is_unavailable_not_clean(self):
        with patch("atlas.security.is_windows", return_value=True), patch("atlas.security.elevated", return_value=False), patch("atlas.security.powershell_json", side_effect=Unavailable("denied")):
            data = security_snapshot()
        self.assertFalse(data["defender_available"])
        self.assertFalse(data["threats_available"])
        self.assertFalse(data["detections_available"])


class DefenderActionTests(unittest.TestCase):
    def test_unconfirmed_actions_never_invoke_powershell(self):
        manager = SecurityManager()
        with patch("atlas.security.native_confirmation", return_value=False), patch("atlas.security.subprocess.Popen") as popen:
            manager._run("remediate")
        self.assertEqual(manager.snapshot()["job"], "cancelled")
        popen.assert_not_called()

    def test_no_verified_active_threat_never_invokes_removal(self):
        manager = SecurityManager()
        with patch("atlas.security.native_confirmation", return_value=True), patch("atlas.security.security_snapshot", return_value={"threats_available":True,"threats":[{"active":False}]}), patch("atlas.security.subprocess.Popen") as popen:
            manager._run("remediate")
        self.assertEqual(manager.snapshot()["job"], "error")
        popen.assert_not_called()

    def test_remediation_uses_fixed_defender_command_after_consent(self):
        manager = SecurityManager()
        child = Mock()
        child.wait.return_value = 0
        with patch("atlas.security.is_windows", return_value=True), patch("atlas.security.native_confirmation", return_value=True), patch("atlas.security.security_snapshot", return_value={"threats_available":True,"threats":[{"active":True}]}), patch("atlas.security.subprocess.Popen", return_value=child) as popen:
            manager._run("remediate")
        args, kwargs = popen.call_args
        self.assertIn("Remove-MpThreat", args[0][-1])
        self.assertNotIn("Start-MpScan", args[0][-1])
        self.assertNotIn("shell", kwargs)
        self.assertEqual(manager.snapshot()["job"], "complete")
        self.assertIn("vérifiez", manager.snapshot()["message"])

    def test_fullscan_is_not_available_without_admin(self):
        manager = SecurityManager()
        with patch("atlas.security.is_windows", return_value=True), patch("atlas.security.elevated", return_value=False):
            ok, message = manager.start("fullscan")
        self.assertFalse(ok)
        self.assertIn("administrateur", message)

    def test_confirmed_fullscan_uses_the_official_full_scan_command(self):
        manager = SecurityManager()
        child = Mock()
        child.wait.return_value = 0
        with patch("atlas.security.is_windows", return_value=True), patch("atlas.security.native_confirmation", return_value=True), patch("atlas.security.subprocess.Popen", return_value=child) as popen:
            manager._run("fullscan")
        args, _ = popen.call_args
        self.assertIn("Start-MpScan -ScanType FullScan", args[0][-1])
        self.assertIn("vérifiez la fin", manager.snapshot()["message"])


class LocalPrivilegeBoundaryTests(unittest.TestCase):
    def test_index_does_not_disclose_the_capability_and_actions_require_it(self):
        with tempfile.TemporaryDirectory() as tmp:
            server = AtlasServer(store=HistoryStore(Path(tmp) / "h.sqlite3"))
            worker = threading.Thread(target=server.serve_forever, daemon=True)
            worker.start()
            try:
                url = f"http://127.0.0.1:{server.server_address[1]}"
                with urlopen(url + "/", timeout=5) as response:
                    page = response.read().decode()
                self.assertNotIn(server.token, page)
                req = Request(url+"/api/security/start", data=b'{"kind":"remediate"}', method="POST", headers={"Content-Type":"application/json", "Origin":url})
                with self.assertRaises(HTTPError) as error: urlopen(req, timeout=5)
                self.assertEqual(error.exception.code, 403)
            finally:
                server.shutdown(); server.server_close(); worker.join()


if __name__ == "__main__": unittest.main()
