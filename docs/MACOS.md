# macOS : démarrer DeviceAtlas

La version Mac est la version bureau en Python. Un [exécutable de test Apple Silicon arm64](https://github.com/lolo321182/DeviceAtlas/actions/runs/40780251991) a été compilé et son démarrage vérifié sur un Mac GitHub Actions. Ce n'est pas un installateur `.dmg` ou `.pkg` de distribution et cette compilation ne produit pas de version Intel. Son collecteur est partiel et n'a pas encore été validé sur un Mac personnel.

## Prérequis

- Un Mac Intel ou Apple Silicon avec Python 3.10 ou plus récent.
- Un navigateur pour l'interface locale.
- Éventuellement `smartctl` déjà installé et autorisé si vous souhaitez tenter une lecture SMART ; son absence n'empêche pas l'application de démarrer.

## Démarrage

Décompressez le projet. Dans le dossier extrait, ouvrez `Demarrer_DeviceAtlas_macOS.command` ou, dans Terminal :

```bash
python3 DeviceAtlas.py
```

Si le script n'a pas le droit d'exécution après extraction :

```bash
chmod +x Demarrer_DeviceAtlas_macOS.command
```

Conservez le terminal ouvert. L'interface s'ouvre dans le navigateur ; `Ctrl+C` arrête le serveur. Le lancement d'un script téléchargé peut être soumis aux protections de macOS.

Le système peut fournir l'identifiant du modèle, des informations CPU et mémoire, l'espace du volume et la charge de batterie via `pmset`. La capacité maximale et les cycles de batterie ne sont pas implémentés dans ce collecteur. Aucun résultat absent n'est interprété comme sain.

Pour compiler l'application iPhone, voir [iPhone et iPad](IPHONE_IPAD.md) ; la version Mac de bureau et la version iOS sont deux programmes différents.
