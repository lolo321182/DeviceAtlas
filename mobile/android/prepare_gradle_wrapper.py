"""Fetch the official Gradle wrapper once, and verify its published SHA-256."""
from hashlib import sha256
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parent
TARGET = ROOT / "gradle" / "wrapper" / "gradle-wrapper.jar"
URL = "https://raw.githubusercontent.com/gradle/gradle/v8.9.0/gradle/wrapper/gradle-wrapper.jar"
EXPECTED = "498495120a03b9a6ab5d155f5de3c8f0d986a449153702fb80fc80e134484f17"

def main():
    if TARGET.exists():
        if sha256(TARGET.read_bytes()).hexdigest() != EXPECTED:
            raise SystemExit("Le wrapper existant ne correspond pas à Gradle 8.9; il n'a pas été remplacé.")
        print("Wrapper Gradle 8.9 déjà présent et vérifié.")
        return
    print("Téléchargement du wrapper Gradle officiel; sa somme SHA-256 sera vérifiée.")
    try:
        with urlopen(URL, timeout=45) as response:
            data = response.read(1024 * 1024 + 1)
    except (HTTPError, URLError, OSError) as error:
        raise SystemExit(f"Téléchargement impossible : {error}. Vérifiez la connexion et réessayez.") from None
    if len(data) > 1024 * 1024 or sha256(data).hexdigest() != EXPECTED:
        raise SystemExit("Échec de la vérification du wrapper; aucun fichier écrit.")
    TARGET.parent.mkdir(parents=True, exist_ok=True)
    with TARGET.open("xb") as output:
        output.write(data)
    print("Wrapper Gradle 8.9 prêt.")

if __name__ == "__main__":
    main()
