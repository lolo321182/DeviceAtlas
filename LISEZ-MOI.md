# DeviceAtlas 0.5 — diagnostic et répertoire de réparation

> Guide historique conservé. Pour les sources 0.6 et le nouveau paquet Debian, consultez [le guide Linux actuel](docs/LINUX.md).

DeviceAtlas est un projet de départ pour comprendre les informations qu'un appareil accepte de fournir. Le diagnostic et le répertoire de réparation tournent localement et sans compte. La section réparation n'utilise pas d'IA et ne nécessite pas de connexion Internet. Sur ordinateur, l'interface s'ouvre dans un navigateur local. Un APK Android debug et un IPA iPhone/iPad non signé ont été compilés ; leur fonctionnement n'a pas encore été confirmé sur de vrais appareils.

## Démarrer sous Windows

1. Décompressez l'archive dans un dossier de votre choix.
2. Installez Python 3.10 ou plus récent depuis <https://www.python.org/downloads/windows/> si nécessaire. Pendant l'installation, conservez le lanceur Python `py`.
3. Pour le mode normal, double-cliquez sur `Demarrer_DeviceAtlas.bat`. Pour utiliser les fonctions antivirus avec les droits administrateur, faites un clic droit sur `Demarrer_DeviceAtlas_ADMIN.bat`, puis **Exécuter en tant qu'administrateur**, et acceptez la demande de Windows. Gardez la fenêtre noire ouverte pendant l'utilisation.
4. Votre navigateur s'ouvre. Cliquez sur **Analyser mon appareil**. En mode administrateur, la case incluant l'analyse complète Defender est précochée; vous pouvez la décocher. Une confirmation Windows distincte apparaît pour lancer l'analyse complète. Pour arrêter l'interface, fermez la fenêtre noire. Si le navigateur ne s'ouvre pas, relancez l'application : le lien d'accès n'est pas affiché dans la console, car il contient un jeton de session.

L'exécution normale ne demande pas d'installer des dépendances Python, de donner les droits administrateur ou de créer un compte. L'analyse complète nécessite de lancer DeviceAtlas en administrateur. Le traitement des menaces peut être demandé depuis le mode normal : Windows demande alors les droits nécessaires avant de l'exécuter. Les détails accessibles varient selon les ordinateurs.

## Construire un exécutable Windows

Le projet ne contient **pas** d'EXE déjà compilé. Pour en fabriquer un sur votre PC Windows :

1. Installez Python et ouvrez PowerShell dans le dossier extrait.
2. Installez la dépendance de compilation : `py -3 -m pip install -r requirements-build.txt`. Cela télécharge PyInstaller depuis le registre Python configuré sur votre ordinateur.
3. Double-cliquez sur `Creer_EXE_Windows.bat`. Le résultat est `dist\DeviceAtlas.exe`.
4. Lancez l'EXE et laissez sa fenêtre de commande ouverte pendant l'utilisation.

Cette procédure n'a pas été exécutée sur Windows dans l'environnement de création de ce projet. L'EXE produit ne sera pas signé; les alertes de sécurité du système ou du navigateur peuvent donc s'appliquer. Un installateur `.msi`, la signature, les mises à jour automatiques et une publication en ligne restent à réaliser. PyInstaller doit construire chaque version sur la plateforme visée : <https://pyinstaller.org/en/stable/>.

## Démarrer sous Linux ou macOS

Dans un terminal, depuis le dossier extrait : `python3 DeviceAtlas.py`. Sous macOS, `Demarrer_DeviceAtlas_macOS.command` peut aussi être lancé depuis le dossier extrait ; si nécessaire, autorisez son exécution avec `chmod +x Demarrer_DeviceAtlas_macOS.command`. L'interface s'ouvre dans le navigateur. Pour arrêter, revenez au terminal et faites `Ctrl+C`. Python 3.10 ou plus récent est nécessaire.

Sur Debian ou Ubuntu, le paquet `dist/DeviceAtlas_0.5_all.deb` peut être installé avec `sudo apt install ./dist/DeviceAtlas_0.5_all.deb`. Il ajoute DeviceAtlas au menu des applications. Pour le construire à nouveau depuis les sources sur une machine munie de `dpkg-deb`, exécutez `python3 packaging/linux/build_deb.py` : le script refuse d'écraser un paquet existant. Les lectures Linux ont été testées en conteneur, pas sur toutes les distributions. Le collecteur macOS est partiel et n'a pas été testé sur Mac.

## Construire pour Android

Le dossier `mobile/android` contient un projet Android en Kotlin pour téléphone et tablette, Android 8 ou plus récent. **Aucun APK déjà compilé n'est fourni.** Installez Android Studio, le SDK Android 35, un JDK 17 compatible et Python 3.10+. Le wrapper Gradle officiel est inclus et sa somme SHA-256 est vérifiée par le script. S'il est absent, le script le retélécharge depuis le dépôt officiel de Gradle. Ouvrez le dossier `mobile/android` dans Android Studio pour configurer le SDK et le JDK, puis utilisez son bouton Run ou, depuis PowerShell dans ce dossier, exécutez `.\gradlew.bat assembleDebug`. Sur Mac/Linux : `./gradlew assembleDebug`. Le premier build télécharge la distribution Gradle et les dépendances ; l'application obtenue fonctionne hors ligne. Le résultat de compilation se trouve dans `mobile/android/app/build/outputs/apk/debug/`.

## Construire pour iPhone et iPad

Le dossier `mobile/ios` contient un projet Swift/Xcode pour iOS et iPadOS 15 ou plus récents. Un IPA de test non signé est disponible dans `fichiers/iPhone-iPad/` ; il doit être signé avant installation. Sur un Mac avec Xcode, ouvrez `mobile/ios/DeviceAtlas.xcodeproj`, sélectionnez le simulateur ou l'appareil, puis lancez le projet. Pour un appareil physique, configurez la signature et votre équipe Apple dans Xcode, ainsi qu'un identifiant d'application unique si nécessaire. Une distribution TestFlight/App Store demande sa propre signature et ses démarches Apple. Les versions mobiles sont à tester sur les appareils réels avant distribution.

Sans Mac personnel, le projet propose une compilation non signée sur un Mac GitHub Actions, utilisable depuis Windows. Une compilation DeviceAtlas a réussi ; elle nécessite un compte GitHub et l'IPA obtenu nécessite une signature avant installation. Voir `docs/CONSTRUIRE_IPHONE_SANS_MAC.md` pour les étapes, les coûts éventuels et les limites.

## Fonctions disponibles

- Identification du système, CPU, mémoire, GPU et volume système selon les données accessibles.
- Charge de batterie et, si le système fournit deux capacités compatibles, rapport de capacité maximale sur capacité de conception. Ce rapport n'est pas une date de remplacement. Un résultat supérieur à 100 % est possible; les valeurs trop incohérentes ne sont pas utilisées.
- Sous Windows, recherche renforcée via `Win32_Battery`, les classes de batterie WMI appariées par instance, puis si nécessaire `powercfg /batteryreport /xml`. Un fichier XML temporaire est généré puis supprimé après extraction; il n'est pas ajouté au rapport. Les numéros de série et identifiants WMI ne sont pas conservés. Le matériel ou le pilote peut tout de même ne pas exposer certaines données. Sur un appareil avec plusieurs batteries, la première est affichée.
- Date de fabrication de la batterie si elle est exposée et non ambiguë; date d'installation de Windows et date du BIOS séparées. Ni la date de Windows ni celle du BIOS ne prouve la date de fabrication du PC. Une date de batterie SMBIOS peut être périmée après remplacement.
- Projection indicative du moment où la capacité de la batterie pourrait atteindre 80 %, uniquement si l'historique local a été activé, qu'au moins cinq jours de mesure comparables s'étendent sur 60 jours ou plus et qu'une tendance décroissante suffisante est observée. Il s'agit d'une extrapolation non probabiliste et non validée, pas d'une date de panne ni d'une garantie. Un changement de batterie ou un recalibrage peut invalider la projection.
- Lecture SMART / NVMe facultative via `smartctl` lorsqu'il est déjà installé et accessible dans le PATH. Certains périphériques nécessitent des droits supplémentaires; le programme ne demande ni ne contourne ces droits. Les sorties brutes et les numéros de série SMART ne sont pas conservés. La lecture est limitée aux quatre premiers périphériques détectés.
- Journal des étapes effectivement exécutées, alertes fondées sur les données accessibles et détails indiquant les sources.
- Inventaire Windows approfondi : BIOS, carte mère, barrettes mémoire, disques, volumes, adaptateurs réseau et liste limitée des correctifs déclarés, si Windows les fournit. Les numéros de série et les adresses réseau ne sont pas collectés. La liste des correctifs ne prouve pas que toutes les mises à jour de sécurité sont installées.
- Section **Sécurité et virus** : état de Microsoft Defender, signatures, paramètres accessibles, exclusions comptées sans exposer leurs chemins, menaces connues et historique des détections. Les anciennes détections sont distinguées des menaces explicitement actives. Les chemins des fichiers détectés sont masqués dans DeviceAtlas et restent consultables dans Sécurité Windows.
- **Analyse antivirus complète** sous Windows en mode administrateur, via Microsoft Defender déjà installé et disponible. Elle est facultative et demande une confirmation Windows. Elle peut prendre des heures. Defender peut mettre des fichiers en quarantaine ou les traiter automatiquement selon ses propres réglages. La barre de progression du matériel ne représente pas l'avancement antivirus; DeviceAtlas ne dispose pas d'un pourcentage fiable pour ce dernier.
- **Traiter les menaces actives** demande une confirmation, puis si nécessaire une autorisation administrateur Windows, et appelle `Remove-MpThreat`, qui concerne **toutes** les menaces actives connues de Defender au moment de l'action. Des fichiers peuvent être placés en quarantaine ou supprimés. Defender décide des menaces à traiter; un ancien rapport ne bloque plus le bouton. Le rapport est actualisé après l'action : vérifiez chaque résultat dans Sécurité Windows.
- **Langue** : choisissez français ou anglais dans l'interface. Certaines descriptions techniques, les rapports et les fiches du répertoire restent en français.
- Historique SQLite local **désactivé par défaut**, activable dans l'application pour les analyses suivantes, consultable et effaçable. Il conserve au maximum 500 analyses et présente les 100 plus récentes.
- Répertoire de 219 fiches de réparation hors ligne, avec recherche, filtres par appareil et catégorie, étapes et signaux nécessitant un professionnel. Certaines fiches proposent des questions à réponses adaptées. Les fiches couvrent iPhone, Android, tablettes, ordinateurs Windows, Mac et Linux selon le cas.
- Dans les projets mobiles : lecture locale de la charge, de l'état de charge, d'informations système, de mémoire et d'espace accessibles ; Android affiche aussi l'état déclaré de la batterie et sa température si disponibles. L'application ne confond pas niveau de charge et santé de la batterie. Un rapport texte peut être partagé par choix explicite de l'utilisateur. Les données accessibles diffèrent selon les systèmes et modèles.
- Export JSON et rapport imprimable par le navigateur : choisir « Enregistrer au format PDF » dans la boîte d'impression.

## Limites à connaître

- L'application ne lit pas l'usure physique interne du silicium, n'effectue pas de test de charge, ne vérifie pas toutes les cellules RAM et ne prédit pas la date de panne. Un résultat absent ne signifie pas que tout va bien.
- Aucun score global, pourcentage de fiabilité ni date de panne de l'appareil n'est fabriqué. La projection de batterie est une tendance indicative limitée; aucune base de données de pannes validée ni modèle statistique de survie n'est incluse.
- Les guides proposent des hypothèses, pas un diagnostic confirmé ou un tarif. Ils ne contiennent pas de procédure d'ouverture d'une batterie ou d'une alimentation secteur.
- L'interface est en français; le mode clair, une traduction anglaise, les tests de charge, les rapports PDF autonomes et l'évaluation automatique de la réparabilité restent à développer. Les projets mobiles doivent encore être testés sur appareils réels ; ils n'offrent pas toutes les fonctions de la version ordinateur. Les fiches sont des guides généraux et ne remplacent pas une inspection professionnelle.
- Cette version n'inclut pas son propre moteur antivirus et n'analyse pas avec un antivirus tiers. Si Microsoft Defender n'est pas disponible, ne fonctionne pas ou n'est pas autorisé, l'analyse et le traitement ne peuvent pas être garantis. Consultez votre antivirus ou Sécurité Windows.
- « Analyse complète » ne veut pas dire « accès garanti à absolument tous les fichiers ». Defender respecte ses exclusions, ses politiques et les limites d'accès; certaines archives, lecteurs, données chiffrées ou ressources peuvent ne pas être inspectés. Une absence de détection ne garantit pas l'absence de virus. L'analyse ne change pas les exclusions ni les réglages de Defender.
- L'historique Defender et l'état de la dernière analyse sont des relevés Windows. Une lecture de cet historique ne lance pas à elle seule une recherche de virus. Une commande qui revient sans erreur n'est pas une preuve que chaque menace a été supprimée. Utilisez **Actualiser le rapport** puis contrôlez l'historique de protection Windows; l'analyse Defender peut continuer indépendamment de l'interface.
- Un statut SMART favorable ne prouve pas qu'un disque ne tombera pas en panne. En cas d'alerte critique, sauvegardez les données et faites vérifier le disque.
- Un seuil de capacité de batterie inférieur à 80 % est une règle indicative, pas un diagnostic médical, une garantie de panne ou une mesure de risque.

## Confidentialité

Sur ordinateur, les appels de l'interface se font vers `127.0.0.1` et le port est choisi localement au démarrage. L'interface utilise un jeton aléatoire et contrôle l'origine des actions. Une confirmation Windows est demandée avant les opérations Defender. Ces protections ne constituent pas une isolation complète contre un programme malveillant déjà présent sur le compte utilisateur. Le répertoire est inclus dans l'application et ne communique avec aucun service IA; les liens externes vers des sources officielles ne s'ouvrent que si vous cliquez dessus. Microsoft Defender peut utiliser ses propres services cloud selon les paramètres Windows. L'historique du bureau, si activé, est stocké dans le profil utilisateur : `%LOCALAPPDATA%\DeviceAtlas\history.sqlite3` sous Windows; `~/.local/share/DeviceAtlas/history.sqlite3` sous Linux si `XDG_DATA_HOME` n'est pas défini; `~/Library/Application Support/DeviceAtlas/history.sqlite3` sous macOS. La base n'est pas chiffrée par l'application. Les projets mobiles ne disposent pas de cet historique et n'utilisent pas le serveur local; voir `mobile/README.md`.

## Utiliser le répertoire de réparation

Ouvrez **Aide à la réparation**, sélectionnez votre type d'appareil puis une catégorie ou un mot-clé. Choisissez une fiche pour lire ce qui est connu, ce qu'il faut vérifier, les étapes possibles et les cas qui demandent un professionnel. Pour certaines situations, répondez aux questions pour obtenir une explication adaptée. Les conseils ne détectent pas automatiquement la panne : ils dépendent de vos observations et ne couvrent pas tous les modèles.

Par exemple, la fiche « Écran en plusieurs morceaux » indique que l'écran ou son module devra généralement être remplacé; elle ne propose pas de le recoller et ne conclut pas que l'appareil entier est hors service. Les fiches de batterie gonflée, de fumée et de liquide indiquent d'arrêter l'utilisation ou la charge lorsque nécessaire.

La base peut être enrichie dans `catalogue/build_catalog.py`, puis régénérée en exécutant `python catalogue/build_catalog.py`. Le fichier `atlas/assistant.py` de la version antérieure est conservé dans les sources pour ne pas supprimer de fichier existant, mais n'est pas chargé ni accessible par l'application.

## Tests

Depuis le dossier du projet : `python -m unittest discover -s tests -v`. Si Node.js est disponible, `node tests/test_repair_ui.cjs` et `node tests/test_mobile_ui.cjs` vérifient également les interfaces dans un DOM simulé. Voir `docs/ARCHITECTURE_ET_CAPACITES.md` pour la matrice, les sources et le plan.
