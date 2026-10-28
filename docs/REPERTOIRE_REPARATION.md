# Répertoire de réparation hors ligne

Le répertoire comprend **219 situations distinctes** couvrant les écrans, batteries, connecteurs, démarrage, liquides, chaleur, données, réseaux, périphériques, son, caméras, commandes, performances et sécurité. Les fiches sont filtrées selon dix catégories d'appareils : iPhone, téléphone Android, iPad, tablette Android, portable ou PC fixe Windows, MacBook ou Mac fixe, portable ou PC fixe Linux.

Chaque fiche contient une interprétation prudente, des vérifications, des solutions ou prochaines étapes et des situations où demander l'aide d'un professionnel. Certaines fiches incluent une question à choix, avec une réponse propre à chaque situation. Les fiches ne remplacent pas un examen de l'appareil et ne garantissent ni un diagnostic, ni la disponibilité d'une pièce, ni un prix. Les menus exacts et les procédures dépendent du modèle et de la version du système.

## Exemples

- Un écran en morceaux nécessite généralement le remplacement du module d'écran; ce constat ne prouve pas que le reste de l'appareil est mort. Le collage de la dalle n'est pas proposé.
- Une batterie gonflée, un boîtier déformé, de la fumée ou une odeur suspecte entraînent des consignes d'arrêt adaptées et une recommandation professionnelle.
- Un appareil mouillé ne doit pas être remis en charge avant séchage approprié et éventuelle inspection.
- Une détection de virus historique est distinguée d'une menace active. La section Defender existante conserve ses propres confirmations et ses limites.

## Fonctionnement et maintenance

Le fichier `catalogue/build_catalog.py` contient les fiches et les groupes d'appareils. Exécuter `python catalogue/build_catalog.py` vérifie l'unicité des identifiants et les champs requis, puis régénère `frontend/repair_catalog.js`. L'interface `frontend/repair.js` recherche localement dans les titres et les textes, tolère les accents et permet de filtrer les fiches et répondre aux questions présentes. Aucun modèle IA ni service distant n'est utilisé pour le répertoire. Les liens vers des sources externes ne sont ouverts que sur clic.

## Sources officielles pour les fiches correspondantes

- Apple, réparation d'écran iPhone : <https://support.apple.com/fr-ca/iphone/repair/screen-replacement>
- Google, écran Pixel : <https://support.google.com/pixelphone/answer/16250690?hl=fr>
- Apple, détection de liquide : <https://support.apple.com/fr-ca/102643>
- Microsoft, entretien et gonflement de batterie : <https://support.microsoft.com/en-us/windows/experience/power-battery/caring-for-your-battery-in-windows>
- Microsoft, traitement des menaces Defender : <https://learn.microsoft.com/en-us/powershell/module/defender/remove-mpthreat>

Ces sources ne valident pas chaque fiche ni chaque modèle; il faut consulter le manuel du fabricant et faire valider les cas spécifiques avant une distribution publique.
