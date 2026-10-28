# Dépannage

Conservez le message complet et la commande utilisée. Avant de partager une sortie, retirez les chemins personnels, jetons, adresses, mots de passe et autres données privées.

## PowerShell : un dossier n'est pas une commande

Pour entrer dans un dossier, utilisez `cd`, par exemple :

```powershell
cd "C:\Chemin\Vers\DeviceAtlas\mobile\android"
```

Remplacez le chemin par votre dossier réel. Entrez ensuite la commande du guide ; n'écrivez pas les caractères de l'invite `PS ...>`.

## Python ou PyInstaller introuvable

- Vérifiez Python avec `py -3 --version`.
- Depuis la racine du projet, installez les dépendances de **compilation** avec `py -3 -m pip install -r requirements-build.txt`.
- L'avertissement disant que le dossier `Scripts` n'est pas dans `PATH` n'empêche pas nécessairement `py -3 -m PyInstaller` de fonctionner.
- Si plusieurs versions de Python sont installées, vérifiez que l'installation et la compilation utilisent le même lanceur.

## Android : `java` introuvable ou mauvaise version

- `java -version` indique la version trouvée dans le `PATH`, pas forcément tous les JDK installés.
- Le projet utilise Gradle 8.9 et Android Gradle Plugin 8.7.3. Choisissez un **JDK 17** compatible. Le JRE 8 ne suffit pas et Java 25 est trop récent pour exécuter cette version de Gradle.
- Android Studio inclut un JDK, mais sa version peut être différente. Dans un terminal, `JAVA_HOME` détermine le JDK utilisé si la variable est définie. Voir [Guide Android](ANDROID.md).

## Android : SDK location not found

1. Ouvrez **SDK Manager** dans Android Studio et repérez **Android SDK Location**.
2. Installez **Android API 35** et les outils requis, puis acceptez les licences proposées.
3. Dans PowerShell, définissez la variable dans la fenêtre actuelle avec votre chemin :

```powershell
$env:ANDROID_HOME = "C:\Chemin\Vers\Android\Sdk"
```

Le chemin par défaut est généralement `Join-Path $env:LOCALAPPDATA "Android\Sdk"`. Relancez ensuite `.\gradlew.bat assembleDebug` depuis `mobile\android`. La variable définie ainsi ne reste pas automatiquement dans une nouvelle fenêtre.

## Android : ancien téléchargement Gradle en erreur 404

Une ancienne version du projet pointait vers une mauvaise adresse pour le petit fichier `gradle-wrapper.jar`. La version actuelle inclut le fichier officiel et son script vérifie sa somme SHA-256. Exécutez `py -3 .\prepare_gradle_wrapper.py` dans `mobile\android`. S'il indique un fichier non conforme, ne l'exécutez pas et conservez-le en attendant d'identifier la cause.

## Android : installation de l'APK refusée

- Vérifiez que le fichier vient d'une compilation ayant affiché `BUILD SUCCESSFUL`, qu'il s'agit de `app-debug.apk` et que l'appareil est sous Android 8 ou plus récent.
- Suivez les demandes d'Android pour autoriser l'installation depuis la source choisie. Une incompatibilité de signature ou une version déjà installée peut demander une analyse supplémentaire : ne supprimez pas de données d'application sans en avoir compris l'effet.
- L'APK debug est une version de test, pas une garantie de prise en charge de tous les appareils.

## iPhone : IPA non signé ou échec de compilation

L'IPA du workflow doit être signé avant installation. Une tentative personnelle depuis Windows peut utiliser AltStore Classic/AltServer ; voir [iPhone et iPad](IPHONE_IPAD.md). Le fichier n'est pas un binaire App Store. Les projets n'ont pas encore été validés sur un iPhone physique.

Sur GitHub, ouvrez **Actions**, sélectionnez l'exécution, puis l'étape en erreur. Partagez les lignes utiles après suppression des données privées. Un dépôt privé peut être soumis à des limites de minutes et de stockage.

## Navigateur ne s'ouvre pas

Sur ordinateur, laissez la fenêtre de commande ouverte et vérifiez qu'un navigateur graphique est disponible. Le lien local contient un jeton de session : ne le publiez pas. Dans un serveur ou conteneur sans bureau graphique, l'ouverture du navigateur peut être impossible.

## Batterie, SMART ou sécurité indisponible

Une lecture manquante peut provenir du matériel, du pilote, du système ou des autorisations. Un PC fixe peut ne pas avoir de batterie. `smartctl` est facultatif et peut nécessiter des droits. Microsoft Defender n'est pas forcément disponible ou actif ; une lecture indisponible n'est pas un résultat sain. L'analyse complète n'élimine pas les exclusions de Defender.
