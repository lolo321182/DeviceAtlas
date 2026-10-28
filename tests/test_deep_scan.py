import unittest
from unittest.mock import patch

from atlas.collectors import Unavailable
from atlas.deep_scan import collect_deep_windows, physical_disks
from atlas.model import create_report


class DeepScanTests(unittest.TestCase):
    def test_reports_only_select_fields_and_no_fabricated_health(self):
        report = create_report()
        pnp = [{"Name": "Example device", "Status": "Error", "ConfigManagerErrorCode": 10, "SerialNumber": "SECRET"},
               {"Name": "OK", "ConfigManagerErrorCode": 0}, {"Name": "Unknown", "ConfigManagerErrorCode": None}]
        disks = [{"FriendlyName": "Example disk", "HealthStatus": "Healthy", "Size": 100, "SerialNumber": "SECRET"}]
        with patch("atlas.deep_scan.platform.system", return_value="Windows"), patch("atlas.deep_scan.cim", return_value=pnp), patch("atlas.deep_scan.physical_disks", return_value=disks):
            collect_deep_windows(report)
        s = report["sections"][0]
        values = {m["key"]: m["value"] for m in s["metrics"]}
        self.assertEqual(values["pnp_error_count"], 1)
        self.assertEqual(values["disk_1_HealthStatus"], "Healthy")
        self.assertNotIn("SECRET", str(report))
        self.assertIn("ne garantit", " ".join(s["notes"]))

    def test_inaccessible_is_not_reported_as_zero(self):
        report = create_report()
        with patch("atlas.deep_scan.platform.system", return_value="Windows"), patch("atlas.deep_scan.cim", side_effect=Unavailable()), patch("atlas.deep_scan.physical_disks", side_effect=Unavailable()):
            collect_deep_windows(report)
        values = {m["key"]: m["value"] for m in report["sections"][0]["metrics"]}
        self.assertIsNone(values["pnp_error_count"])
        self.assertIsNone(values["physical_disk_count"])

    def test_non_windows_does_not_run_windows_commands(self):
        report = create_report()
        with patch("atlas.deep_scan.platform.system", return_value="Linux"), patch("atlas.deep_scan.command") as cmd:
            collect_deep_windows(report)
        cmd.assert_not_called()
        self.assertIn("Windows", report["sections"][0]["notes"][-1])

    def test_disk_reader_rejects_failed_or_invalid_output(self):
        for result in [(1, "[]"), (0, "bad"), (0, "{}")]:
            with patch("atlas.deep_scan.command", return_value=result):
                with self.assertRaises(Unavailable): physical_disks()
        with patch("atlas.deep_scan.command", return_value=(0, '[{"FriendlyName":"Disk"}]')):
            self.assertEqual(physical_disks()[0]["FriendlyName"], "Disk")
