"""Create a new distribution ZIP with one explicitly chosen package, not source folders."""
from __future__ import annotations

import argparse
import hashlib
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED


ROOT = Path(__file__).resolve().parent.parent
EXTENSIONS = {"windows": {".exe"}, "android": {".apk", ".aab"}, "ios": {".ipa"},
              "linux": {".deb", ".appimage", ".rpm"}, "macos": {".dmg", ".pkg"},
              "xbox": {".appx", ".msix", ".appxbundle", ".msixbundle"}}


def prepare(platform: str, source: Path, output: Path) -> str:
    if platform not in EXTENSIONS:
        raise ValueError("Plateforme non prise en charge par cet outil.")
    if source.is_symlink() or not source.is_file() or source.suffix.lower() not in EXTENSIONS[platform]:
        raise ValueError("Choisissez un fichier existant, non lié et d'extension adaptée à la plateforme.")
    # Avoid packaging the ZIP into the source tree or accidentally replacing a file.
    if output.exists() or output.is_symlink():
        raise ValueError("Le fichier de sortie existe déjà : aucun fichier ne sera remplacé.")
    destination = output.resolve()
    if ROOT == destination or ROOT in destination.parents:
        raise ValueError("Choisissez une sortie en dehors du dossier du projet source.")
    if destination.suffix.lower() != ".zip":
        raise ValueError("Le fichier de sortie doit se terminer par .zip.")
    if destination.exists():
        raise ValueError("Le fichier de sortie existe déjà : aucun fichier ne sera remplacé.")
    if not destination.parent.is_dir():
        raise ValueError("Le dossier de sortie doit déjà exister.")
    if source.resolve() == destination:
        raise ValueError("Le fichier source et la sortie doivent être différents.")
    # Exclusive creation preserves any existing output. Only these three files are included.
    digest = hashlib.sha256()
    with ZipFile(destination, "x", compression=ZIP_DEFLATED) as archive:
        with source.open("rb") as stream, archive.open(source.name, "w") as entry:
            for chunk in iter(lambda: stream.read(1024 * 1024), b""):
                digest.update(chunk)
                entry.write(chunk)
        checksum = digest.hexdigest()
        text = (f"DeviceAtlas — paquet pour {platform}\n\n"
                f"Fichier choisi : {source.name}\nSHA-256 : {checksum}\n\n"
                "Utilisation soumise aux conditions de LICENSE.md.\n"
                "La signature et l'installation dépendent de la plateforme. Vérifiez-les avant diffusion.\n"
                "Ce ZIP ne chiffre pas l'application. Un exécutable peut contenir des fichiers lisibles et être analysé ou modifié.\n"
                "L'empreinte détecte une différence seulement si elle est obtenue par un canal fiable; ce ZIP ne prouve pas l'identité de l'auteur.\n")
        archive.write(ROOT / "LICENSE.md", arcname="LICENSE.md")
        archive.writestr("LISEZ-MOI.txt", text)
    return checksum


def main():
    parser = argparse.ArgumentParser(description="Préparer une archive de distribution sans inclure les dossiers sources.")
    parser.add_argument("--plateforme", required=True, choices=sorted(EXTENSIONS))
    parser.add_argument("--fichier", required=True, type=Path)
    parser.add_argument("--sortie", required=True, type=Path)
    args = parser.parse_args()
    try:
        digest = prepare(args.plateforme, args.fichier, args.sortie)
    except (ValueError, OSError) as exc:
        parser.exit(1, f"Impossible de préparer l'archive : {exc}\n")
    print(f"Archive créée : {args.sortie}\nSHA-256 du fichier choisi : {digest}")
    print("Attention : l'archive ne chiffre pas le programme et ne garantit pas l'absence de code lisible à l'intérieur.")


if __name__ == "__main__":
    main()
