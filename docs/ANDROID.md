# Android : construire et essayer l'application

## Prérequis et état

- Téléphone ou tablette Android 8.0 / API 26 au minimum pour l'application.
- Un ordinateur avec Android Studio, le SDK Android comprenant la **plateforme API 35**, un JDK 17 compatible, Python 3.10+ et une connexion pour le premier build.
- Le projet est dans `mobile/android`. L'interface et le répertoire communs se trouvent dans `mobile/shared`.

Un APK debug 0.6.1 incluant les conditions a été compilé sur [GitHub Actions](https://github.com/lolo321182/DeviceAtlas/actions/runs/40727727090) ; un APK antérieur avait aussi été compilé sur Windows avec Gradle. Aucune installation ni validation physique n'est confirmée ici. Le fichier debug est destiné aux essais et n'est pas un paquet de publication Play Store.

La [compilation 0.6.2](https://github.com/lolo321182/DeviceAtlas/actions/runs/40777735730) propose un APK debug et des paquets release R8 **non signés**. Les noms des méthodes de liaison avec l'interface ont été vérifiés dans l'APK ; le fonctionnement doit encore être essayé sur un téléphone.

## Vérifier Java et le SDK

Le projet utilise Gradle 8.9 et le plugin Android 8.7.3. Utilisez JDK 17 ; Java 25, même s'il est plus récent, ne peut pas exécuter Gradle 8.9. Dans un terminal, `JAVA_HOME` sélectionne le JDK utilisé par Gradle. Pour un build dans Android Studio, choisissez le JDK de Gradle dans ses réglages.

Le SDK est souvent dans `%LOCALAPPDATA%\Android\Sdk` sur Windows. Si ce dossier existe, dans **la même** fenêtre PowerShell que la compilation :

```powershell
$env:ANDROID_HOME = Join-Path $env:LOCALAPPDATA "Android\Sdk"
```

Si le SDK est ailleurs, utilisez le chemin affiché dans **SDK Manager → Android SDK Location**. Installez la plateforme **Android API 35** et les outils nécessaires dans SDK Manager, et acceptez les licences proposées par Android Studio.

## Construire l'APK sous Windows

Dans PowerShell, placez-vous dans `mobile\android` :

```powershell
py -3 .\prepare_gradle_wrapper.py
.\gradlew.bat assembleDebug
```

Le wrapper Gradle officiel est fourni dans le projet ; le script vérifie son empreinte SHA-256 et, s'il manque, peut le télécharger depuis le dépôt officiel. Ne lancez pas un fichier dont la vérification échoue. Le premier build peut télécharger Gradle et des dépendances.

Pour un APK release avec obfuscation R8, un AAB, puis leur signature avec votre propre clé, suivez les [commandes détaillées](COMMANDES_TOUS_APPAREILS.md#android--apk-release-et-aab). Les fichiers HTML, JavaScript et fiches inclus restent lisibles. Conservez votre clé de signature hors du dépôt.

Si le résultat est `BUILD SUCCESSFUL`, l'APK est généralement ici :

```text
mobile\android\app\build\outputs\apk\debug\app-debug.apk
```

Sur macOS/Linux, utilisez `python3 prepare_gradle_wrapper.py` puis `./gradlew assembleDebug` depuis le même dossier. Pour Android Studio, ouvrez le dossier `mobile/android` comme projet, configurez SDK et JDK, puis lancez le build debug.

## Installer pour un essai

1. Copiez `app-debug.apk` sur un appareil Android par un moyen que vous choisissez, par exemple USB en mode transfert de fichiers.
2. Ouvrez l'APK dans le gestionnaire de fichiers et confirmez l'installation. Android peut demander l'autorisation pour cette source d'installation.
3. Ouvrez DeviceAtlas, lancez la lecture et essayez le répertoire de réparation. Notez le modèle et la version d'Android lors des tests, sans partager de données personnelles.

## Ce qui est réellement lu

L'application peut afficher le modèle déclaré, la version d'Android, la charge, l'état et la température de batterie si communiqués, les cycles sur Android API 34+ s'ils sont transmis, la mémoire et l'espace associés à l'application. Une charge de 80 % n'est pas une santé de batterie de 80 %. Les valeurs absentes restent indisponibles. La lecture n'est pas un antivirus et ne parcourt pas les fichiers personnels.

Voir [Dépannage](DEPANNAGE.md) pour `java not recognized`, les erreurs SDK, un ancien lien Gradle 404 et les différences entre JRE et JDK.

Sources : [Android SDK](https://developer.android.com/about/versions/15/setup-sdk), [Java pour Gradle Android](https://developer.android.com/build/jdks), [BatteryManager](https://developer.android.com/reference/android/os/BatteryManager).
