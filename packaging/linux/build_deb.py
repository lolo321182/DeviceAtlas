"""Build an installable Debian package from the local desktop source tree."""
from pathlib import Path
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "dist" / "DeviceAtlas_0.6.1_all.deb"

def main():
    if not shutil.which("dpkg-deb"):
        raise SystemExit("dpkg-deb est nécessaire pour construire le paquet Debian.")
    if OUTPUT.exists():
        raise SystemExit(f"Le fichier {OUTPUT} existe déjà; il n'a pas été remplacé.")
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="deviceatlas-deb-") as temp:
        stage = Path(temp) / "stage"
        app = stage / "usr" / "lib" / "deviceatlas"
        app.mkdir(parents=True)
        for folder in ("atlas", "frontend"):
            shutil.copytree(ROOT / folder, app / folder, ignore=shutil.ignore_patterns("__pycache__", "*.pyc"))
        shutil.copy2(ROOT / "DeviceAtlas.py", app / "DeviceAtlas.py")
        launcher = stage / "usr" / "bin" / "deviceatlas"
        launcher.parent.mkdir(parents=True)
        launcher.write_text("#!/bin/sh\nexec python3 /usr/lib/deviceatlas/DeviceAtlas.py\n", encoding="utf-8")
        launcher.chmod(0o755)
        desktop = stage / "usr" / "share" / "applications" / "deviceatlas.desktop"
        desktop.parent.mkdir(parents=True)
        desktop.write_text("[Desktop Entry]\nType=Application\nName=DeviceAtlas\nComment=Diagnostic local et guide de réparation\nExec=deviceatlas\nTerminal=true\nCategories=Utility;System;\n", encoding="utf-8")
        doc = stage / "usr" / "share" / "doc" / "deviceatlas"
        doc.mkdir(parents=True)
        shutil.copy2(ROOT / "LISEZ-MOI.md", doc / "LISEZ-MOI.md")
        control = stage / "DEBIAN" / "control"
        control.parent.mkdir()
        control.write_text("Package: deviceatlas\nVersion: 0.6.1\nSection: utils\nPriority: optional\nArchitecture: all\nDepends: python3 (>= 3.10)\nMaintainer: DeviceAtlas contributors\nDescription: Diagnostic local et répertoire de réparation\n Données disponibles et limites expliquées, sans diagnostic inventé.\n", encoding="utf-8")
        subprocess.run(["dpkg-deb", "--build", "--root-owner-group", str(stage), str(OUTPUT)], check=True)
    print(f"Paquet créé : {OUTPUT}")

if __name__ == "__main__":
    main()
