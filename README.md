# DeviceAtlas

**Comprendre les données que son appareil fournit, identifier leurs limites et trouver des pistes de réparation.** DeviceAtlas réunit un diagnostic local pour ordinateur, des projets mobiles et un répertoire de réparation consultable hors ligne.

> **Licence propriétaire : utilisation autorisée ; modification, revente et redistribution interdites sans autorisation écrite.** Consultez la [licence complète](LICENSE.md).

> **État : version de développement et de test.** Les informations affichées dépendent des appareils et des systèmes. Une donnée absente ne prouve pas qu'un composant est sain. L'application ne connaît pas la date de panne d'un appareil et ne remplace ni un diagnostic professionnel ni une sauvegarde.

**Sources actuelles : 0.6.2.** Les fichiers 0.6.1 publiés auparavant restent conservés : ils ne contiennent pas nécessairement les nouveautés ci-dessous.

## Commencer

| Ce que vous voulez faire | Instructions |
|---|---|
| Démarrer rapidement et choisir sa plateforme | [Démarrage rapide](docs/DEMARRAGE_RAPIDE.md) |
| Utiliser ou construire la version Windows | [Guide Windows](docs/WINDOWS.md) |
| Utiliser ou construire l'application Android | [Guide Android](docs/ANDROID.md) |
| Compiler ou installer un essai iPhone/iPad | [Guide iPhone et iPad](docs/IPHONE_IPAD.md) |
| Démarrer sur Mac | [Guide macOS](docs/MACOS.md) |
| Installer ou démarrer sur Linux | [Guide Linux](docs/LINUX.md) |
| Ajouter les fichiers APK, EXE ou autres | [Ajouter mes fichiers](docs/AJOUTER_FICHIERS.md) |
| Protéger et chiffrer une copie du projet | [Protection et licence](docs/PROTECTION_ET_LICENCE.md) |
| Construire chaque version possible | [Commandes de construction par appareil](docs/COMMANDES_TOUS_APPAREILS.md) |
| Préparer un paquet de distribution séparé | [Distribution et protection du code](docs/DISTRIBUTION_ET_PROTECTION.md) |
| Résoudre une erreur | [Dépannage](docs/DEPANNAGE.md) |
| Comprendre les données et la confidentialité | [Confidentialité](docs/CONFIDENTIALITE.md) · [Capacités détaillées](docs/ARCHITECTURE_ET_CAPACITES.md) · [Vieillissement et fiabilité](docs/VIEILLISSEMENT_ET_FIABILITE.md) |
| Comprendre le code et le tester | [Structure du projet](docs/STRUCTURE.md) · [Tests](docs/TESTS.md) |

## État par plateforme

| Plateforme | Ce qui existe | Ce qui reste à vérifier |
|---|---|---|
| Windows 10/11 | Application Python locale ; EXE 0.6.2 de test non signé compilé sur GitHub Actions ; intégration Defender si disponible | Démarrage et comportement sur des PC Windows réels à vérifier. |
| Android 8+ | Projet natif Kotlin et répertoire hors ligne ; APK debug 0.6.2 et paquets release R8 non signés compilés sur GitHub Actions. | Signature du release, installation et fonctionnement sur des téléphones et tablettes réels. |
| iPhone et iPad, iOS/iPadOS 15+ | Projet Swift ; IPA 0.6.2 de test **non signé** compilé sur GitHub Actions. | Signature, installation et essais sur un appareil physique. L'IPA non signé n'est pas une version App Store. |
| Linux | Application Python ; paquet Debian 0.6.2 construit sur GitHub et contenant les sources lisibles. Les anciens paquets restent conservés. | Comportement sur les distributions et matériels réels. |
| macOS | Application Python et exécutable de test Apple Silicon arm64 compilé et démarré sur GitHub. | Essais sur de vrais Mac ; aucun installateur de distribution n'est fourni. |
| Xbox | Prototype UWP x64 non signé compilé sur GitHub : lecture limitée de la famille système et, si exposée, de la charge. | Signature, mode développeur Xbox et essai réel à vérifier. Ce n'est pas la version bureau complète. |
| Nintendo Switch, PlayStation | Démarches officielles et limites documentées. | Pas de projet natif, SDK, paquet ni commande de compilation DeviceAtlas disponibles ici. |

Les projets mobiles ne contiennent pas toutes les fonctions de la version ordinateur. Les captures de charge, mémoire ou stockage ne testent pas l'intégrité physique de ces composants.

## Ce que l'application fait

- **Diagnostic de bureau** : lit les informations système accessibles ; affiche leurs sources et les données indisponibles. Certains disques exposent des indicateurs SMART si `smartctl` est déjà installé et autorisé.
- **Batterie** : distingue la charge actuelle de la capacité maximale. Sous Windows, plusieurs sources peuvent être interrogées ; les données restent absentes si le matériel ou le système ne les fournit pas. Une tendance de capacité peut être calculée seulement avec un historique local suffisant et comparable ; ce n'est pas une date de panne garantie.
- **Sécurité Windows** : présente les informations accessibles de Microsoft Defender, en distinguant les détections historiques des menaces signalées actives. L'analyse complète et le traitement demandent les droits nécessaires et une confirmation. Le traitement concerne toutes les menaces actives connues de Defender au moment de l'action.
- **Diagnostic approfondi Windows** : option décochée par défaut, avec avertissement et confirmation. Relevé en lecture seule des codes d'erreur de périphériques et de l'état des disques communiqués par Windows. Ne contourne pas et ne désactive pas les protections ; ce n'est pas une analyse antivirus complète.
- **Réparation** : 219 fiches de situations avec recherche, catégories, filtres par type d'appareil, vérifications et pistes d'action. Elles ne couvrent pas chaque marque ou modèle. Exemple : un écran en plusieurs morceaux nécessite généralement le remplacement du module ; le guide ne recommande pas de le recoller.
- **Fiabilité et vieillissement** : estimation de durée de vie globale indisponible si elle ne peut pas être justifiée ; projection de capacité à 80 % possible sur ordinateur sous conditions strictes, accompagnée d'un indicateur qualitatif coloré. Des scénarios facultatifs sont clairement séparés des mesures. [Méthode et limites](docs/VIEILLISSEMENT_ET_FIABILITE.md).
- **Rapports** : export JSON et impression/PDF via navigateur sur ordinateur ; partage texte explicite sur mobile. L'historique est facultatif et désactivé au départ sur les plateformes.

Le répertoire fonctionne sans IA et sans connexion. Certaines sources de fabricant s'ouvrent sur demande dans un navigateur. Microsoft Defender peut utiliser ses propres services selon les réglages Windows.

## Démarrage Windows en quelques étapes

1. Installez Python 3.10 ou plus récent si nécessaire.
2. Téléchargez et décompressez le projet.
3. Dans le dossier, double-cliquez sur `Demarrer_DeviceAtlas.bat` et laissez la fenêtre de commande ouverte.
4. L'interface s'ouvre dans le navigateur. Pour construire l'EXE, suivez le [guide Windows](docs/WINDOWS.md).

Pour la version Android, ouvrez plutôt le [guide Android](docs/ANDROID.md). Un APK ne s'exécute pas comme une application Windows.

## Ajouter les fichiers que vous avez compilés

**Attention :** les anciens APK et EXE présents à la racine, l'IPA conservé dans `fichiers/` et les anciens artefacts 0.6 sont antérieurs à la licence intégrée dans les sources 0.6.1. Les APK, EXE et IPA 0.6.1 ci-dessous et le DEB 0.6.1 dans `dist/` incluent les conditions, mais n'incluent pas les nouveautés 0.6.2. Vérifiez chaque fichier avant diffusion.

Ne rendez pas public ce dépôt de sources si vous souhaitez garder le code privé. Les exécutables peuvent eux aussi contenir des parties lisibles : le paquet de distribution ne garantit ni secret ni impossibilité de modification. [Protection du code et des archives](docs/DISTRIBUTION_ET_PROTECTION.md).

Les dossiers de [`fichiers/`](fichiers/README.md) expliquent où retrouver chaque type de fichier. Pour rendre des binaires téléchargeables, la méthode recommandée est de les ajouter à une **release GitHub** après vérification. Le [guide pas à pas](docs/AJOUTER_FICHIERS.md) explique quoi ajouter et comment conserver la visibilité privée du dépôt.

### Récupérer les compilations de test

Ouvrez l'exécution GitHub correspondante, puis téléchargez l'artefact en bas de la page. Décompressez le ZIP pour récupérer l'application. Les artefacts sont temporaires : GitHub les conserve sept jours pour ces workflows.

**Compilations 0.6.2 :**

- [Android debug et release non signé (APK et AAB)](https://github.com/lolo321182/DeviceAtlas/actions/runs/40777735730) : le release doit être signé avant installation ou publication.
- [Windows EXE de test non signé](https://github.com/lolo321182/DeviceAtlas/actions/runs/40777735577)
- [Windows EXE natif Nuitka non signé](https://github.com/lolo321182/DeviceAtlas/actions/runs/40778994395) : modules Python compilés ; démarrage et interface locale vérifiés sur le serveur de compilation.
- [iPhone/iPad IPA non signé](https://github.com/lolo321182/DeviceAtlas/actions/runs/40777735664)
- [Linux DEB de test](https://github.com/lolo321182/DeviceAtlas/actions/runs/40778683147) : il contient les sources Python en clair.
- [macOS Apple Silicon : exécutable de test](https://github.com/lolo321182/DeviceAtlas/actions/runs/40780251991) : aucune version Intel n'est fournie par cette compilation.
- [Prototype Xbox UWP non signé](https://github.com/lolo321182/DeviceAtlas/actions/runs/40778921840) : fichier MSIX et dépendances x64 ; signature et mode développeur nécessaires avant un essai.

**Compilations antérieures 0.6.1 :**

- [APK Android debug 0.6.1](https://github.com/lolo321182/DeviceAtlas/actions/runs/40727727090)
- [EXE Windows non signé 0.6.1](https://github.com/lolo321182/DeviceAtlas/actions/runs/40727726802)
- [IPA iPhone/iPad non signé 0.6.1](https://github.com/lolo321182/DeviceAtlas/actions/runs/40727726972) : une signature reste nécessaire avant installation.

Les fichiers propres au PC de développement, les rapports, bases locales, clés et mots de passe ne doivent pas être ajoutés au dépôt. La compilation iPhone non signée ne demande pas de compte Apple à GitHub.

## Vérifier le projet

À la racine, avec Python et Node.js disponibles :

```bash
python -m unittest discover -s tests -v
node tests/test_repair_ui.cjs
node tests/test_mobile_ui.cjs
node tests/test_lifetime_ui.cjs
node tests/test_desktop_lifetime_ui.cjs
node tests/test_deep_scan_ui.cjs
```

Les tests d'interface utilisent un DOM simulé. Ils ne remplacent pas une installation sur appareil réel. Les compilations manuelles sur GitHub sont décrites dans le [guide des tests](docs/TESTS.md) et peuvent consommer le quota Actions d'un dépôt privé.

## Autres informations

- [Historique des versions](CHANGELOG.md)
- [Contribution et préservation des fichiers](CONTRIBUTING.md)
- [Signaler un problème de sécurité](SECURITY.md)
- [Répertoire de réparation : sources et entretien](docs/REPERTOIRE_REPARATION.md)
- [Ancien guide de démarrage conservé](LISEZ-MOI.md)

DeviceAtlas est fourni selon sa [licence d'utilisation propriétaire](LICENSE.md). Les dépendances et outils tiers conservent leurs propres licences.
