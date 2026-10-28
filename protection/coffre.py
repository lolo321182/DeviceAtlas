"""Create or restore a password-encrypted 7z copy; never delete the originals."""
from __future__ import annotations
import argparse
from datetime import datetime, timezone
import getpass
import os
from pathlib import Path
import secrets
import shutil
import subprocess
import sys
import warnings


class CoffreError(Exception):
    pass


def trouver_7zip():
    for name in ("7z", "7zz", "7z.exe"):
        found = shutil.which(name)
        if found: return found
    if os.name == "nt":
        for key in ("ProgramFiles", "ProgramFiles(x86)"):
            base = os.environ.get(key)
            if base:
                candidate = Path(base) / "7-Zip" / "7z.exe"
                if candidate.is_file(): return str(candidate)
    raise CoffreError("7-Zip est introuvable. Installez-le depuis https://www.7-zip.org/ puis réessayez.")


def mot_de_passe(nouveau):
    try:
        with warnings.catch_warnings():
            # Never fall back to an input mode that echoes the password.
            warnings.simplefilter("error", getpass.GetPassWarning)
            value = getpass.getpass("Mot de passe du coffre (non affiché par ce programme) : ")
            if nouveau:
                confirmation = getpass.getpass("Confirmer le mot de passe : ")
                if value != confirmation: raise CoffreError("Les deux mots de passe ne correspondent pas.")
                if len(value) < 16: raise CoffreError("Choisissez une phrase de passe d'au moins 16 caractères.")
        if not value or "\n" in value or "\r" in value or not value.isascii():
            raise CoffreError("Utilisez une phrase non vide composée de caractères ASCII (sans accents), pour une ouverture compatible avec 7-Zip.")
        return value
    except (EOFError, KeyboardInterrupt) as exc:
        raise CoffreError("Saisie interrompue.") from exc
    except getpass.GetPassWarning as exc:
        raise CoffreError("Ce terminal ne peut pas masquer la saisie. Ouvrez PowerShell ou un terminal sécurisé.") from exc


def executer_7zip(args, password):
    """Send the secret through stdin, not through command-line arguments or logs."""
    try:
        result = subprocess.run(args, input=(password + "\n") * 2, encoding="utf-8", errors="replace",
                                stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=False)
    except (OSError, UnicodeError) as exc:
        raise CoffreError("Impossible d'exécuter 7-Zip.") from exc
    return result.returncode == 0


def verifier_liens(source):
    # Refuse links: following a link could archive a different location or omit data.
    if source.is_symlink(): raise CoffreError("La source est un lien symbolique : choisissez le dossier réel.")
    if source.is_dir():
        for root, dirs, files in os.walk(source, followlinks=False):
            for name in dirs + files:
                item = Path(root) / name
                if item.is_symlink() or (hasattr(item, "is_junction") and item.is_junction()):
                    raise CoffreError("Un lien symbolique est présent dans la source ; la copie complète ne peut pas être garantie.")


def creer(source, output=None):
    source = Path(source).expanduser()
    verifier_liens(source)
    try: source = source.resolve(strict=True)
    except OSError as exc: raise CoffreError("Le fichier ou dossier source est introuvable.") from exc
    if not source.is_file() and not source.is_dir(): raise CoffreError("Choisissez un fichier ou un dossier ordinaire.")
    if output is None:
        stamp = datetime.now(timezone.utc).strftime("%Y%m%d-%H%M%S")
        output = source.parent / f"{source.name}-chiffre-{stamp}-{secrets.token_hex(4)}.7z"
    target = Path(output).expanduser().resolve()
    if target.suffix.lower() != ".7z": raise CoffreError("Le coffre doit porter l'extension .7z.")
    if source == target or (source.is_dir() and source in target.parents):
        raise CoffreError("Le coffre doit être créé en dehors du dossier source.")
    if target.exists(): raise CoffreError("Le fichier cible existe déjà : aucun fichier n'a été remplacé.")
    if not target.parent.is_dir(): raise CoffreError("Le dossier de destination n'existe pas.")
    tool = trouver_7zip()
    print("Une copie chiffrée sera créée. Les fichiers d'origine restent inchangés.", flush=True)
    password = mot_de_passe(nouveau=True)
    if not executer_7zip([tool, "a", "-t7z", "-mhe=on", "-p", "-sse", "--", str(target), str(source)], password):
        raise CoffreError("Échec de création. Une archive incomplète peut être présente à l'emplacement choisi ; elle n'est pas validée.")
    # For an existing encrypted archive, 7-Zip prompts when -p is omitted;
    # an empty -p is treated as an empty password on some versions.
    if not executer_7zip([tool, "t", "--", str(target)], password):
        raise CoffreError("Le test du coffre a échoué. Les originaux sont conservés ; n'utilisez pas cette archive comme sauvegarde vérifiée.")
    print(f"Coffre chiffré et testé : {target}")
    return target


def restaurer(archive, destination):
    archive = Path(archive).expanduser().resolve(strict=True)
    destination = Path(destination).expanduser().resolve()
    if not archive.is_file(): raise CoffreError("Le coffre est introuvable.")
    if destination.exists(): raise CoffreError("Le dossier de destination existe déjà : aucun fichier n'a été remplacé.")
    if not destination.parent.is_dir(): raise CoffreError("Le dossier parent de destination n'existe pas.")
    tool = trouver_7zip()
    password = mot_de_passe(nouveau=False)
    if not executer_7zip([tool, "t", "--", str(archive)], password):
        raise CoffreError("Mot de passe incorrect ou archive endommagée. Aucun fichier n'a été restauré.")
    # A new output folder ensures the script never overwrites existing files.
    try: destination.mkdir(exist_ok=False)
    except OSError as exc: raise CoffreError("Création du dossier de destination impossible.") from exc
    if not executer_7zip([tool, "x", "-o" + str(destination), "--", str(archive)], password):
        raise CoffreError("Restauration incomplète. Le dossier créé peut contenir des fichiers partiels ; aucun ancien fichier n'a été remplacé.")
    print(f"Copie restaurée dans : {destination}. Les fichiers extraits ne sont plus chiffrés.")
    return destination


def main(argv=None):
    parser = argparse.ArgumentParser(description="Coffre local 7-Zip AES-256 : copie chiffrée sans suppression des originaux.")
    sub = parser.add_subparsers(dest="action", required=True)
    create = sub.add_parser("creer", help="Créer une copie chiffrée d'un fichier ou d'un dossier.")
    create.add_argument("source", help="Fichier ou dossier à copier dans le coffre.")
    create.add_argument("--sortie", help="Chemin du nouveau coffre .7z, en dehors de la source.")
    restore = sub.add_parser("restaurer", help="Restaurer un coffre dans un nouveau dossier.")
    restore.add_argument("archive", help="Coffre .7z à restaurer.")
    restore.add_argument("destination", help="Nouveau dossier, qui ne doit pas déjà exister.")
    args = parser.parse_args(argv)
    try:
        if args.action == "creer": creer(args.source, args.sortie)
        else: restaurer(args.archive, args.destination)
    except (CoffreError, OSError) as exc:
        print(f"Coffre : {exc}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
