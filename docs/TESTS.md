# Tests et validation

## Exécuter les tests locaux

Depuis la racine du projet, avec Python 3.10+ :

```bash
python -m unittest discover -s tests -v
```

Sur Windows, `py -3 -m unittest discover -s tests -v` utilise le lanceur Python. Avec Node.js disponible :

```bash
node tests/test_repair_ui.cjs
node tests/test_mobile_ui.cjs
```

Les tests JavaScript utilisent un DOM **simulé** : ils contrôlent la recherche, les filtres, les réponses et les ponts mobiles simulés, pas l'affichage sur chaque navigateur ou appareil.

## Validation observée

- 45 tests Python ont été exécutés dans l'environnement Linux de préparation, avec des sources système et des actions Windows simulées lorsque nécessaire.
- Les interfaces de réparation et mobile ont été exercées en simulation.
- Un APK Android debug a été compilé sur Windows ; son installation et son comportement sur matériel réel n'ont pas été confirmés.
- Un IPA iPhone/iPad non signé a été compilé sur un Mac GitHub Actions ; la signature et les essais physiques ne sont pas confirmés.
- Le paquet Debian a été construit, extrait et son serveur local a répondu dans un conteneur.
- L'EXE Windows, le collecteur macOS et les lecteurs matériels doivent encore être validés sur des machines réelles.

Ces résultats décrivent l'état connu au moment de la préparation du dépôt. Relancez les vérifications après modification. Ils ne constituent pas une certification sécurité ni une garantie de fonctionnement universel.

## Vérifications sur GitHub

Ouvrez l'onglet **Actions** du dépôt et choisissez le workflow voulu : vérification des tests, compilation Windows, Android ou iPhone. Ils sont lancés manuellement. Les artefacts de test restent disponibles sept jours selon la configuration ; téléchargez-les et vérifiez-les avant de les ajouter à une release. La compilation iPhone produit un IPA non signé, Windows un EXE non signé et Android un APK debug. Tout build et tout stockage d'artefact restent soumis aux règles et quotas GitHub du compte. Vérifiez le résultat et l'étape en erreur plutôt que de supposer qu'un fichier a été créé.

## Avant diffusion

Testez les appareils et systèmes concernés, vérifiez les lectures non disponibles, les autorisations, les traductions et les cas dangereux, puis documentez exactement les limites. Pour les antivirus, utilisez uniquement des fichiers de test publiés pour cet usage ; n'installez jamais de malware réel.
