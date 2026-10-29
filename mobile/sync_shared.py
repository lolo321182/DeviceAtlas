"""Copy the desktop repair knowledge base into the two mobile app builds."""
from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parent.parent
DEST = ROOT / "mobile" / "shared"
DEST.mkdir(parents=True, exist_ok=True)
shutil.copyfile(ROOT / "frontend" / "repair_catalog.js", DEST / "repair_catalog.js")
shutil.copyfile(ROOT / "frontend" / "lifetime.js", DEST / "lifetime.js")
shutil.copyfile(ROOT / "frontend" / "i18n.js", DEST / "i18n.js")
shutil.copyfile(ROOT / "LICENSE.md", ROOT / "frontend" / "conditions.txt")
shutil.copyfile(ROOT / "LICENSE.md", DEST / "conditions.txt")
source = (ROOT / "frontend" / "repair.js").read_text(encoding="utf-8")
# Native WebViews open external source links in the system browser themselves.
source = source.replace('target="_blank"', 'target="_self"')
(DEST / "repair.js").write_text(source, encoding="utf-8")
print("Mobile repair files synchronized from the desktop source.")
