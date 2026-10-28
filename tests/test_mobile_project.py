import hashlib
import importlib.util
import io
import plistlib
from pathlib import Path
import re
import tempfile
import unittest
from urllib.error import URLError
from unittest import mock
from zipfile import is_zipfile
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
MOBILE = ROOT / "mobile"


class MobileProjectTests(unittest.TestCase):
    def test_mobile_reuses_current_repair_catalogue(self):
        self.assertEqual((MOBILE / "shared/repair_catalog.js").read_bytes(), (ROOT / "frontend/repair_catalog.js").read_bytes())
        self.assertEqual((MOBILE / "shared/lifetime.js").read_bytes(), (ROOT / "frontend/lifetime.js").read_bytes())
        desktop = (ROOT / "frontend/repair.js").read_text(encoding="utf-8")
        self.assertEqual((MOBILE / "shared/repair.js").read_text(encoding="utf-8"), desktop.replace('target="_blank"', 'target="_self"'))

    def test_android_manifest_and_local_assets_have_no_internet_permission(self):
        root = ET.parse(MOBILE / "android/app/src/main/AndroidManifest.xml").getroot()
        android = "{http://schemas.android.com/apk/res/android}"
        permissions = {item.get(android + "name") for item in root.findall("uses-permission")}
        self.assertNotIn("android.permission.INTERNET", permissions)
        native = (MOBILE / "android/app/src/main/java/com/deviceatlas/mobile/MainActivity.kt").read_text(encoding="utf-8")
        self.assertIn("WebViewAssetLoader", native)
        self.assertIn("allowFileAccess = false", native)
        self.assertIn("return blocked()", native)
        html = (MOBILE / "shared/index.html").read_text(encoding="utf-8")
        self.assertIn("connect-src 'none'", html)

    def test_ios_project_references_sources_and_shared_folder(self):
        project = (MOBILE / "ios/DeviceAtlas.xcodeproj/project.pbxproj").read_text(encoding="utf-8")
        all_ids = set(re.findall(r"\b[A-F0-9]{24}\b", project))
        definitions = re.findall(r"\b([A-F0-9]{24})\s*(?:/\*.*?\*/\s*)?=\s*\{isa\s*=", project)
        self.assertEqual(all_ids, set(definitions))
        self.assertEqual(len(definitions), len(set(definitions)))
        self.assertIn("shared in Resources", project)
        self.assertTrue((MOBILE / "ios/../shared/index.html").is_file())
        with (MOBILE / "ios/DeviceAtlas/Info.plist").open("rb") as stream:
            info = plistlib.load(stream)
        self.assertEqual(info["CFBundleDisplayName"], "DeviceAtlas")
        self.assertIn("UISupportedInterfaceOrientations~ipad", info)

    def test_ios_shared_scheme_refers_to_the_app_target(self):
        project = (MOBILE / "ios/DeviceAtlas.xcodeproj/project.pbxproj").read_text(encoding="utf-8")
        scheme = ET.parse(MOBILE / "ios/DeviceAtlas.xcodeproj/xcshareddata/xcschemes/DeviceAtlas.xcscheme").getroot()
        references = scheme.findall(".//BuildableReference")
        self.assertTrue(references)
        for ref in references:
            self.assertIn(ref.get("BlueprintIdentifier"), project)
            self.assertEqual(ref.get("BuildableName"), "DeviceAtlas.app")
            self.assertEqual(ref.get("ReferencedContainer"), "container:DeviceAtlas.xcodeproj")

    def test_ios_remote_build_produces_explicitly_unsigned_ipa_without_secrets(self):
        workflow = (ROOT / ".github/workflows/build-iphone.yml").read_text(encoding="utf-8")
        self.assertIn("workflow_dispatch:", workflow)
        self.assertIn("runs-on: macos-15", workflow)
        self.assertIn("CODE_SIGNING_ALLOWED=NO", workflow)
        self.assertIn("Payload/DeviceAtlas.app", workflow)
        self.assertIn("DeviceAtlas-iPhone-non-signe.ipa", workflow)
        self.assertIn("actions/upload-artifact@v6", workflow)
        self.assertNotIn("secrets.", workflow)

    def test_wrapper_download_checks_hash_and_preserves_existing_file(self):
        script = MOBILE / "android/prepare_gradle_wrapper.py"
        spec = importlib.util.spec_from_file_location("atlas_prepare_gradle", script)
        module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(module)
        with tempfile.TemporaryDirectory() as tmp:
            module.TARGET = Path(tmp) / "gradle-wrapper.jar"
            good = b"test wrapper bytes"
            module.EXPECTED = hashlib.sha256(good).hexdigest()
            with mock.patch.object(module, "urlopen", return_value=io.BytesIO(b"incorrect")):
                with self.assertRaises(SystemExit): module.main()
                self.assertFalse(module.TARGET.exists())
            with mock.patch.object(module, "urlopen", return_value=io.BytesIO(good)):
                module.main()
            self.assertEqual(module.TARGET.read_bytes(), good)
            module.EXPECTED = "0" * 64
            with self.assertRaises(SystemExit): module.main()
            self.assertEqual(module.TARGET.read_bytes(), good)

    def test_bundled_wrapper_has_the_official_gradle_89_hash(self):
        jar = MOBILE / "android/gradle/wrapper/gradle-wrapper.jar"
        self.assertTrue(is_zipfile(jar))
        self.assertEqual(hashlib.sha256(jar.read_bytes()).hexdigest(), "498495120a03b9a6ab5d155f5de3c8f0d986a449153702fb80fc80e134484f17")

    def test_wrapper_network_failure_leaves_no_file_and_explains_the_error(self):
        spec = importlib.util.spec_from_file_location("atlas_prepare_gradle_error", MOBILE / "android/prepare_gradle_wrapper.py")
        module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(module)
        with tempfile.TemporaryDirectory() as tmp:
            module.TARGET = Path(tmp) / "gradle-wrapper.jar"
            with mock.patch.object(module, "urlopen", side_effect=URLError("offline")):
                with self.assertRaisesRegex(SystemExit, "Téléchargement impossible"):
                    module.main()
            self.assertFalse(module.TARGET.exists())


if __name__ == "__main__": unittest.main()
