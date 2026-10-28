import importlib.util
import json
import tempfile
import threading
import unittest
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import urlopen

from atlas.server import AtlasServer
from atlas.store import HistoryStore

ROOT=Path(__file__).resolve().parent.parent
spec=importlib.util.spec_from_file_location("repair_catalog_source",ROOT/"catalogue"/"build_catalog.py")
catalog=importlib.util.module_from_spec(spec)
spec.loader.exec_module(catalog)


class RepairCatalogueTests(unittest.TestCase):
    def test_catalogue_is_large_unique_complete_and_packaged(self):
        self.assertTrue(catalog.validate())
        self.assertGreaterEqual(len(catalog.CASES),200)
        self.assertEqual(len({c["id"] for c in catalog.CASES}),len(catalog.CASES))
        raw=(ROOT/"frontend"/"repair_catalog.js").read_text(encoding="utf-8")
        payload=json.loads(raw.split("window.DEVICEATLAS_REPAIR_CATALOG = ",1)[1].strip().removesuffix(";"))
        self.assertEqual(payload["cases"],catalog.CASES)

    def test_each_device_has_scenarios_and_platform_specific_cases_are_scoped(self):
        for device in catalog.DEVICES:
            self.assertGreater(sum(device["id"] in c["devices"] for c in catalog.CASES),20)
        cases={c["id"]:c for c in catalog.CASES}
        self.assertIn("iphone",cases["biometric_ios"]["devices"])
        self.assertNotIn("android",cases["biometric_ios"]["devices"])
        self.assertIn("windows_laptop",cases["windows_blue_screen"]["devices"])
        self.assertNotIn("iphone",cases["windows_blue_screen"]["devices"])

    def test_broken_screen_is_not_glued_and_device_is_not_declared_dead(self):
        item=next(c for c in catalog.CASES if c["id"]=="screen_shattered")
        text=" ".join([item["assessment"],*item["actions"]]).lower()
        self.assertIn("colle",text)
        self.assertIn("remplac",text)
        self.assertIn("pas forcément hors service",text)
        self.assertTrue(item["branches"])

    def test_risky_cases_have_stop_guidance(self):
        cases={c["id"]:c for c in catalog.CASES}
        self.assertEqual(cases["battery_swollen"]["severity"],"stop")
        self.assertEqual(cases["liquid_laptop"]["severity"],"stop")
        self.assertIn("n'essayez pas de charger", " ".join(cases["liquid_phone"]["actions"]).lower())
        self.assertIn("n'ouvrez jamais",cases["desktop_psu_dead"]["escalation"].lower())

    def test_official_sources_use_https(self):
        for sources in catalog.SOURCES.values():
            for source in sources: self.assertTrue(source["url"].startswith("https://"))

    def test_local_server_serves_catalogue_without_network_or_ai_endpoint(self):
        with tempfile.TemporaryDirectory() as tmp:
            server=AtlasServer(store=HistoryStore(Path(tmp)/"h.sqlite3"))
            thread=threading.Thread(target=server.serve_forever,daemon=True);thread.start()
            try:
                base=f"http://127.0.0.1:{server.server_address[1]}"
                for path in ("/repair.js","/repair_catalog.js"):
                    with urlopen(base+path,timeout=5) as response:
                        self.assertEqual(response.status,200)
                        self.assertTrue(response.read())
            finally:
                server.shutdown();server.server_close();thread.join()


if __name__=="__main__": unittest.main()
