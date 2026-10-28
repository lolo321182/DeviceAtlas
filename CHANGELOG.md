# Historique

Les versions ci-dessous décrivent le développement observé, pas des versions commerciales validées.

## 0.6.2 — protection et autres plateformes
- Option Windows facultative, avec confirmation, pour lire les erreurs de périphériques et l'état des disques accessibles. Ne contourne pas les protections et n'est pas un antivirus.
- Android release : réduction et obfuscation du code natif avec R8 ; l'interface et les fiches incluses restent lisibles. Paquets à signer avant installation ou publication.
- Option de compilation Windows avec Nuitka pour traduire les modules Python en code natif, sans promettre de protection absolue.
- Préparation d'un ZIP de distribution contenant un fichier choisi, la licence et une empreinte, sans suppression ni écrasement.
- Prototype UWP Xbox en lecture limitée, compilé non signé sur GitHub, à signer et tester ; aucun accès garanti au matériel interne de la console.
- Instructions détaillées de compilation, limites Switch et PlayStation et distinction entre dépôt privé et distribution.

## 0.6.1 — licence et coffre local

- Licence propriétaire : utilisation autorisée, modification, redistribution et revente interdites sans autorisation écrite, sous réserve des droits légaux et licences tierces.
- Rappel des conditions intégré aux interfaces et texte complet inclus dans les ressources.
- Outil facultatif de copie chiffrée au format 7z : mot de passe choisi localement, noms des fichiers chiffrés et aucune suppression des originaux.
- Le coffre protège une copie, pas les fichiers en clair déjà présents dans le dépôt ou son historique. Aucune protection ne rend un programme exécuté impossible à modifier.

## 0.6 — vieillissement et fiabilité

- Observations séparées pour batterie, stockage, matériel et logiciel ; aucune durée globale de panne inventée.
- Projection de capacité à 80 % conditionnée à des relevés comparables et à la continuité déclarée de la batterie, avec indice qualitatif coloré et méthode documentée.
- Historique facultatif sur mobile ; période de batterie sur ordinateur sans suppression automatique des anciens rapports.
- Dates et scénarios économiques ou théoriques saisis par l'utilisateur, séparés des mesures réelles.
- Anciennes applications et anciens paquets conservés ; une nouvelle compilation est nécessaire pour inclure ces changements.

## 0.5.2 — préparation multiplateforme

- Ajout de la compilation iPhone/iPad non signée sur Mac hébergé et d'un guide depuis Windows.
- Le wrapper Gradle Android officiel est inclus et vérifié par empreinte SHA-256.
- Un APK Android debug a été compilé sur Windows ; il reste à confirmer sur un appareil physique.
- Un IPA non signé a été compilé sur un Mac GitHub Actions ; sa signature et son installation sur un iPhone restent à tester.
- Documentation du dépôt, guides par plateforme et dossiers pour les fichiers de test.

## 0.5 — projets mobiles

- Projets Android Kotlin et iOS/iPadOS Swift, interface mobile locale, lectures natives limitées et partage texte.
- Lanceur macOS et paquet Debian de test ; les versions bureau restent en Python.

## 0.4 — répertoire de réparation

- Répertoire hors ligne de 219 fiches, recherche, filtres et questions pour certains cas.
- Retrait de l'interface et des routes IA ; le module historique reste dans les sources sans être chargé.

## 0.3 — batterie

- Lectures Windows supplémentaires, recherche de date de batterie déclarée et projection indicative soumise à des conditions strictes.

## 0.2 — sécurité Windows

- Intégration facultative de Microsoft Defender : informations accessibles, analyse complète et traitement de menaces actives après confirmation.

## 0.1 — base

- Serveur local, diagnostic, interface en français, rapports et historique facultatif.
