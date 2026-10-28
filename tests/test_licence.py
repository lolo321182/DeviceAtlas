from pathlib import Path
import threading
import unittest
from urllib.request import urlopen
from atlas.server import AtlasServer

ROOT=Path(__file__).resolve().parent.parent

class LicenceTests(unittest.TestCase):
    def test_conditions_are_included_on_both_platforms(self):
        terms=(ROOT/'LICENSE.md').read_bytes()
        self.assertEqual((ROOT/'frontend/conditions.txt').read_bytes(),terms)
        self.assertEqual((ROOT/'mobile/shared/conditions.txt').read_bytes(),terms)
        for relative in ('frontend/index.html','mobile/shared/index.html'):
            html=(ROOT/relative).read_text(encoding='utf8')
            self.assertIn("Conditions d'utilisation",html)
            self.assertIn('modification, revente',html)
            self.assertIn('composants tiers',html.lower())

    def test_desktop_conditions_are_readable_offline(self):
        server=AtlasServer();thread=threading.Thread(target=server.serve_forever,daemon=True);thread.start()
        try:
            with urlopen(f'http://127.0.0.1:{server.server_address[1]}/conditions.txt',timeout=5) as response:
                self.assertEqual(response.read(),(ROOT/'LICENSE.md').read_bytes())
        finally:
            server.shutdown();server.server_close();thread.join()

if __name__=='__main__':unittest.main()
