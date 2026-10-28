import hashlib
import tempfile
import unittest
from pathlib import Path
from zipfile import ZipFile

from distribution.preparer import ROOT, prepare


class DistributionTests(unittest.TestCase):
    def test_chooses_only_one_file_includes_license_and_hash(self):
        with tempfile.TemporaryDirectory() as tmp:
            base = Path(tmp)
            package = base / "test.apk"
            package.write_bytes(b"real test bytes")
            (base / "secret.py").write_text("should never be included")
            output = base / "distribution.zip"
            checksum = prepare("android", package, output)
            self.assertEqual(checksum, hashlib.sha256(package.read_bytes()).hexdigest())
            with ZipFile(output) as archive:
                self.assertEqual(set(archive.namelist()), {"test.apk", "LICENSE.md", "LISEZ-MOI.txt"})
                self.assertEqual(archive.read("test.apk"), package.read_bytes())
                self.assertEqual(archive.read("LICENSE.md"), (ROOT / "LICENSE.md").read_bytes())
                self.assertIn(checksum, archive.read("LISEZ-MOI.txt").decode())

    def test_refuses_to_overwrite_or_distribute_source_directly(self):
        with tempfile.TemporaryDirectory() as tmp:
            base = Path(tmp)
            source = base / "test.exe"
            source.write_bytes(b"x")
            output = base / "existing.zip"
            output.write_bytes(b"do not overwrite")
            with self.assertRaises(ValueError): prepare("windows", source, output)
            self.assertEqual(output.read_bytes(), b"do not overwrite")
            source = base / "test.py"
            source.write_text("secret")
            with self.assertRaises(ValueError): prepare("windows", source, base / "new.zip")
            with self.assertRaises(ValueError): prepare("windows", source, ROOT / "new.zip")
