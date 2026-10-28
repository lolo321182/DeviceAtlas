# Structure et fonctionnement

| Chemin | Rôle |
|---|---|
| `DeviceAtlas.py` | Démarrage du serveur de bureau et ouverture du navigateur. |
| `atlas/` | Modèle de rapport, collecteurs système, sécurité Windows, historique et serveur local. |
| `frontend/` | Interface bureau et catalogue généré. |
| `catalogue/build_catalog.py` | Source des fiches de réparation et génération du catalogue. |
| `mobile/android/` | Projet Android Kotlin, Gradle et code natif. |
| `mobile/ios/` | Projet Xcode et code Swift pour iPhone/iPad. |
| `mobile/shared/` | Interface mobile, catalogue et scripts partagés. |
| `mobile/sync_shared.py` | Synchronise les fichiers de réparation bureau vers mobile. |
| `packaging/linux/` | Script de construction d'un paquet Debian de test. |
| `protection/coffre.py` | Crée et restaure une copie chiffrée avec 7-Zip. |
| `LICENSE.md` | Licence propriétaire et conditions d'utilisation. |
| `dist/` | Paquet Debian disponible ; les sorties locales Windows peuvent aussi y être créées. |
| `fichiers/` | Indications pour classer les binaires à ajouter ou publier. |
| `tests/` | Tests Python et vérifications d'interface simulée. |
| `docs/` | Guides, limites, sécurité et documentation. |

## Bureau

```mermaid
flowchart TD
    A[Interface locale] --> B[Serveur local]
    B --> C[Collecteurs système]
    B --> D[Historique facultatif]
    C --> E[Rapport et limites]
    F[Catalogue de réparation] --> A
```

Les collecteurs demandent des données accessibles au système, puis le modèle présente valeurs, sources et limites. L'historique n'est enregistré qu'après activation. Le navigateur ne reçoit pas librement un accès direct au matériel.

## Mobile

Les applications Android et iOS ont chacune un adaptateur natif pour les lectures permises par leur système. Une interface locale commune affiche ces données et le même catalogue de réparation. Elles ne démarrent pas le serveur Python de bureau et ne possèdent pas l'ensemble de ses fonctions.

## Régénérer le catalogue

Depuis la racine du projet :

```bash
python catalogue/build_catalog.py
python mobile/sync_shared.py
```

Le premier script valide puis génère `frontend/repair_catalog.js` ; le second recopie le catalogue et adapte les liens pour l'interface mobile. Exécutez ensuite les [tests](TESTS.md) et examinez les fiches modifiées.

## Préservation et limites

Les anciens fichiers du projet sont conservés, notamment l'ancien module IA inutilisé. Aucune suppression ne doit être effectuée sans accord du propriétaire. L'architecture ne peut pas contourner les limites d'accès d'iOS, Android, Windows ou d'un matériel particulier.
