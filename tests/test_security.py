import json
import base64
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
from atlas.security import SecurityManager, security_snapshot, remediation_command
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

    def test_remediation_uses_fixed_defender_command_after_consent(self):
        manager = SecurityManager()
        child = Mock()
        child.wait.return_value = 0
        with patch("atlas.security.is_windows", return_value=True), patch("atlas.security.elevated", return_value=True), patch("atlas.security.native_confirmation", return_value=True), patch("atlas.security.subprocess.Popen", return_value=child) as popen:
            manager._run("remediate")
        args, kwargs = popen.call_args
        script = base64.b64decode(args[0][-1]).decode("utf-16le")
        self.assertIn("Remove-MpThreat", script)
        self.assertNotIn("Start-MpScan", script)
        self.assertNotIn("shell", kwargs)
        self.assertEqual(manager.snapshot()["job"], "complete")
        self.assertIn("vérifiez", manager.snapshot()["message"])

    def test_non_admin_can_request_remediation_and_uac_is_used(self):
        manager = SecurityManager()
        with patch("atlas.security.is_windows", return_value=True), patch("atlas.security.elevated", return_value=False), patch("atlas.security.threading.Thread") as thread:
            ok, _ = manager.start("remediate", "en")
        self.assertTrue(ok)
        thread.assert_called_once()
        command = remediation_command(False)
        self.assertIn("-Verb RunAs", command[-1])
        self.assertIn("-Wait -PassThru", command[-1])
        self.assertIn("exit $p.ExitCode", command[-1])

    def test_cancelled_uac_does_not_claim_treatment(self):
        manager = SecurityManager()
        child = Mock()
        child.wait.return_value = 122
        with patch("atlas.security.native_confirmation", return_value=True), patch("atlas.security.elevated", return_value=False), patch("atlas.security.subprocess.Popen", return_value=child):
            manager._run("remediate")
        self.assertEqual(manager.snapshot()["job"], "cancelled")
        self.assertIn("aucun traitement", manager.snapshot()["message"])

    def test_invalid_language_is_rejected(self):
        manager = SecurityManager()
        self.assertFalse(manager.start("remediate", "../../invalid")[0])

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
    def test_live_report_requires_token_and_does_not_start_a_hardware_scan(self):
        with tempfile.TemporaryDirectory() as tmp:
            server = AtlasServer(store=HistoryStore(Path(tmp) / "h.sqlite3"))
            worker = threading.Thread(target=server.serve_forever, daemon=True)
            worker.start()
            try:
                url = f"http://127.0.0.1:{server.server_address[1]}"
                with self.assertRaises(HTTPError) as error: urlopen(url + "/api/security/report", timeout=5)
                self.assertEqual(error.exception.code, 403)
                report = {"threats_available": True, "threats": [{"active": True}]}
                request = Request(url + "/api/security/report", headers={"X-DeviceAtlas-Token": server.token})
                with patch("atlas.server.security_snapshot", return_value=report), patch.object(server.scans, "start") as start:
                    with urlopen(request, timeout=5) as response:
                        self.assertEqual(json.load(response), report)
                start.assert_not_called()
            finally:
                server.shutdown(); server.server_close(); worker.join()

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
