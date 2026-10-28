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
node tests/test_lifetime_ui.cjs
node tests/test_desktop_lifetime_ui.cjs
```

Les tests JavaScript utilisent un DOM **simulé** : ils contrôlent la recherche, les filtres, les réponses et les ponts mobiles simulés, pas l'affichage sur chaque navigateur ou appareil.

## Validation observée

- 63 tests Python ont été exécutés dans l’environnement Linux de préparation, dont un test 7-Zip ignoré localement faute de l'outil. Ils couvrent les unités, valeurs absentes, périodes de batterie, seuils, cohérence des tendances et limites ; les collecteurs et actions Windows sont simulés lorsque nécessaire.
- Les interfaces de réparation, mobile et des scénarios ont été exercées en simulation, y compris l'historique mobile facultatif. Le [workflow 0.6.1](https://github.com/lolo321182/DeviceAtlas/actions/runs/40728104550) a aussi exécuté les tests du coffre avec 7-Zip sur Windows : création, noms chiffrés, mauvais mot de passe et restauration.
- Le commit `d8cbac9` a réussi [les tests sur GitHub Actions](https://github.com/lolo321182/DeviceAtlas/actions/runs/40676244744), puis les compilations [Android debug](https://github.com/lolo321182/DeviceAtlas/actions/runs/40676305158), [Windows non signée](https://github.com/lolo321182/DeviceAtlas/actions/runs/40676403040) et [iPhone/iPad non signée](https://github.com/lolo321182/DeviceAtlas/actions/runs/40676352765). Les archives ont été téléchargées et leurs empreintes vérifiées ; la présence de la nouvelle interface dans l'APK et l'IPA a été contrôlée.
- L'installation, la signature de l'IPA et les essais physiques n'ont pas été confirmés.
- Les paquets Debian 0.5, 0.6 et 0.6.1 ont été construits et extraits dans un conteneur. Le serveur local du code 0.6 a répondu à une analyse réelle dans ce conteneur.
- Le démarrage de l'EXE Windows, le collecteur macOS et les lecteurs matériels doivent encore être validés sur des machines réelles.

Ces résultats décrivent l'état connu au moment de la préparation du dépôt. Relancez les vérifications après modification. Ils ne constituent pas une certification sécurité ni une garantie de fonctionnement universel.

## Vérifications sur GitHub

Ouvrez l'onglet **Actions** du dépôt et choisissez le workflow voulu : vérification des tests, compilation Windows, Android ou iPhone. Ils sont lancés manuellement. Les artefacts de test restent disponibles sept jours selon la configuration ; téléchargez-les et vérifiez-les avant de les ajouter à une release. La compilation iPhone produit un IPA non signé, Windows un EXE non signé et Android un APK debug. Tout build et tout stockage d'artefact restent soumis aux règles et quotas GitHub du compte. Vérifiez le résultat et l'étape en erreur plutôt que de supposer qu'un fichier a été créé.

## Avant diffusion

Testez les appareils et systèmes concernés, vérifiez les lectures non disponibles, les autorisations, les traductions et les cas dangereux, puis documentez exactement les limites. Pour les antivirus, utilisez uniquement des fichiers de test publiés pour cet usage ; n'installez jamais de malware réel.

Les compilations de test [Android 0.6.1](https://github.com/lolo321182/DeviceAtlas/actions/runs/40727727090), [Windows 0.6.1](https://github.com/lolo321182/DeviceAtlas/actions/runs/40727726802) et [iPhone/iPad 0.6.1](https://github.com/lolo321182/DeviceAtlas/actions/runs/40727726972) ont réussi. Les archives ont été vérifiées et les conditions de licence sont présentes dans l'APK, l'EXE et l'IPA non signé. Le lancement sur matériel réel n'est pas confirmé.
