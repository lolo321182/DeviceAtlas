# Construire DeviceAtlas pour chaque appareil

Ce guide concerne les **sources 0.6.2**. Téléchargez la dernière version du dépôt privé et décompressez-la. La « racine du projet » est le dossier qui contient `DeviceAtlas.py`, `LICENSE.md`, `frontend` et `mobile`. Les versions existantes ne sont pas automatiquement mises à jour : reconstruisez-les.

| Cible | Fichier produit | État du projet | Machine nécessaire |
|---|---|---|---|
| Windows 10/11 | `.exe` non signé | Application de bureau ; compilation et test réels à faire | Windows + Python |
| Android 8+ | `.apk` / `.aab` non signés, puis signés par vous | Application Android ; tester sur le téléphone | Windows, Linux ou Mac + JDK 17 et SDK Android |
| iPhone / iPad | `.ipa` non signé pour essai ou archive Xcode | Projet iOS ; signature et essai nécessaires | Mac avec Xcode ou compilation non signée par GitHub Actions |
| Linux Debian / Ubuntu | `.deb` | Application Python ; le paquet contient des sources lisibles | Linux + `dpkg-deb` |
| macOS | exécutable Mach-O non signé | Version bureau ; essai sur Mac nécessaire | Mac + Python et PyInstaller |
| Xbox | `.msix` non signé pour un prototype UWP x64 | Prototype limité ; mode développeur, signature et essais nécessaires | Windows + Visual Studio UWP et accès approprié à Xbox |
| Nintendo Switch / Switch 2 | Aucun fichier DeviceAtlas disponible | Accès développeur et adaptation à créer | Voir Nintendo ci-dessous |
| PlayStation | Aucun fichier DeviceAtlas disponible | Accès développeur et adaptation à créer | Voir PlayStation ci-dessous |

Aucun de ces fichiers n'est garanti illisible ou impossible à modifier. Les outils de compilation de chaque plateforme ne peuvent pas créer un programme conçu pour une autre plateforme par simple changement d'extension. [Protection et distribution](DISTRIBUTION_ET_PROTECTION.md).

Les derniers résultats compilés sur GitHub Actions, y compris les artefacts Android, Windows, iOS, Linux et le prototype Xbox, sont liés depuis le [README](../README.md). Ils sont conservés temporairement et peuvent être non signés.

## Windows : créer un EXE dans un nouveau dossier

Installez Python 3.10 ou plus récent. Ouvrez PowerShell **à la racine du projet** :

```powershell
py -3 --version
py -3 -m pip install -r requirements-build.txt
$parent = Join-Path $env:USERPROFILE 'DeviceAtlas-builds'
New-Item -ItemType Directory -Path $parent -Force | Out-Null
$buildRoot = Join-Path $parent ('Windows-' + (Get-Date -Format 'yyyyMMdd-HHmmss'))
New-Item -ItemType Directory -Path $buildRoot -ErrorAction Stop | Out-Null
py -3 -m PyInstaller --onefile --console --name DeviceAtlas --distpath "$buildRoot\dist" --workpath "$buildRoot\work" --specpath "$buildRoot" --add-data 'frontend:frontend' --add-data 'atlas/component_sources.json:atlas' DeviceAtlas.py
if ($LASTEXITCODE -ne 0) { throw 'Compilation Windows échouée.' }
Get-Item "$buildRoot\dist\DeviceAtlas.exe"
```

Testez l'EXE sur votre PC. Il n'est pas signé ; PyInstaller peut être décompressé et embarque des fichiers lisibles. Une signature de code peut permettre de vérifier l'éditeur et l'intégrité d'un fichier signé ; elle ne cache pas son contenu. La clé de signature doit rester secrète.

### Autre EXE : compilation des modules Python avec Nuitka

Cette méthode produit un code Python compilé en code natif, généralement moins simple à récupérer que le bundle PyInstaller. Elle ne chiffre pas les fiches, l'interface HTML/JavaScript ni les autres données, et ne rend pas l'EXE impossible à modifier. Installez Python 3.13 officiel 64 bits ainsi que Visual Studio avec les outils C++ MSVC. Depuis PowerShell à la racine :

```powershell
py -3.13 --version
py -3.13 -m pip install -r requirements-nuitka.txt
$parent = Join-Path $env:USERPROFILE 'DeviceAtlas-builds'
New-Item -ItemType Directory -Path $parent -Force | Out-Null
$buildRoot = Join-Path $parent ('Windows-Natif-' + (Get-Date -Format 'yyyyMMdd-HHmmss'))
New-Item -ItemType Directory -Path $buildRoot -ErrorAction Stop | Out-Null
py -3.13 -m nuitka --mode=onefile --msvc=latest --assume-yes-for-downloads --jobs=4 "--output-dir=$buildRoot" --output-filename=DeviceAtlas-natif.exe --include-package=atlas --include-data-dir=frontend=frontend --include-data-files=atlas/component_sources.json=atlas/component_sources.json DeviceAtlas.py
if ($LASTEXITCODE -ne 0) { throw 'Compilation native échouée.' }
Get-Item "$buildRoot\DeviceAtlas-natif.exe"
```

La première compilation peut être longue et télécharger des composants. Testez le fichier sur vos ordinateurs ; il n'est pas signé. Une [compilation GitHub 0.6.2](https://github.com/lolo321182/DeviceAtlas/actions/runs/40778994395) a réussi : son démarrage et son interface locale ont été vérifiés sur la machine de compilation. Le workflow manuel **Construire DeviceAtlas Windows en code natif** permet de la refaire sans téléverser votre clé.

## Android : APK release et AAB

Il faut Android Studio avec le SDK Android et sa plateforme **API 35**, les build-tools et un **JDK 17**. Le JRE 8 ne suffit pas et Java 25 n'exécute pas Gradle 8.9. `JAVA_HOME` doit désigner votre JDK 17 : remplacez le chemin d'exemple ci-dessous par son emplacement réel. Si vous utilisez le SDK du dossier habituel, les commandes suivantes le choisissent pour ce terminal.

Ouvrez PowerShell à la racine du projet. Ces commandes copient d'abord le projet dans un nouveau dossier : Gradle pourra y remplacer ses propres fichiers de compilation sans toucher aux anciens fichiers du projet d'origine.

```powershell
$env:JAVA_HOME = 'C:\CHEMIN\VERS\JDK-17'
$env:PATH = "$env:JAVA_HOME\bin;$env:PATH"
$env:ANDROID_HOME = Join-Path $env:LOCALAPPDATA 'Android\Sdk'
java -version
if (-not (Test-Path "$env:ANDROID_HOME\platforms\android-35\android.jar")) { throw 'SDK Android API 35 introuvable : utilisez SDK Manager.' }
$parent = Join-Path $env:USERPROFILE 'DeviceAtlas-builds'
New-Item -ItemType Directory -Path $parent -Force | Out-Null
$buildRoot = Join-Path $parent ('Android-' + (Get-Date -Format 'yyyyMMdd-HHmmss'))
New-Item -ItemType Directory -Path $buildRoot -ErrorAction Stop | Out-Null
Copy-Item -Path (Get-Location).Path -Destination "$buildRoot\source" -Recurse
Set-Location "$buildRoot\source\mobile\android"
py -3 .\prepare_gradle_wrapper.py
if ($LASTEXITCODE -ne 0) { throw 'Vérification du wrapper échouée.' }
.\gradlew.bat --version
.\gradlew.bat assembleDebug assembleRelease bundleRelease
if ($LASTEXITCODE -ne 0) { throw 'Compilation Android échouée.' }
Get-Item .\app\build\outputs\apk\debug\app-debug.apk
Get-Item .\app\build\outputs\apk\release\app-release-unsigned.apk
Get-Item .\app\build\outputs\bundle\release\app-release.aab
```

Le premier téléchargement peut prendre du temps. Le `debug` sert aux essais. Le `release` utilise R8 pour raccourcir et optimiser une partie du code natif : il ne chiffre pas les ressources ni le contenu Web. L'APK et l'AAB release sont **non signés** ; un AAB n'est pas un APK installable directement.

### Créer votre clé une seule fois

Dans la même fenêtre PowerShell, si vous n'avez pas déjà une clé à conserver :

```powershell
$keyDir = Join-Path $env:USERPROFILE 'DeviceAtlas-cles'
New-Item -ItemType Directory -Path $keyDir -Force | Out-Null
$key = Join-Path $keyDir 'deviceatlas-release.jks'
if (Test-Path $key) { throw 'La clé existe déjà. Conservez-la et réutilisez-la ; ne la remplacez pas.' }
& "$env:JAVA_HOME\bin\keytool.exe" -genkeypair -v -keystore $key -alias deviceatlas -keyalg RSA -keysize 3072 -validity 10000
if ($LASTEXITCODE -ne 0) { throw 'Création de la clé échouée.' }
```

Répondez aux questions dans le terminal. Sauvegardez la clé et ses mots de passe dans un endroit sûr, hors GitHub ; ne les envoyez pas. **Pour une mise à jour Android, la continuité de signature est essentielle.** Si vous avez déjà une clé, définissez `$key` vers celle-ci et utilisez son alias réel à la place de `deviceatlas`.

### Signer l'APK

Toujours dans la même fenêtre, après le build. Cette commande choisit les build-tools installés les plus récents avec une version numérique :

```powershell
$key = Join-Path $env:USERPROFILE 'DeviceAtlas-cles\deviceatlas-release.jks'
$tools = Get-ChildItem "$env:ANDROID_HOME\build-tools" -Directory | Where-Object { $_.Name -match '^\d+(\.\d+)+$' } | Sort-Object { [version]$_.Name } -Descending | Select-Object -First 1
if (-not $tools) { throw 'Build-tools Android introuvables : installez-les dans SDK Manager.' }
$unsigned = "$buildRoot\source\mobile\android\app\build\outputs\apk\release\app-release-unsigned.apk"
$aligned = "$buildRoot\DeviceAtlas-aligne.apk"
$signed = "$buildRoot\DeviceAtlas-release-signe.apk"
if ((Test-Path $aligned) -or (Test-Path $signed)) { throw 'Un fichier de sortie existe déjà ; choisissez un nouveau dossier de build.' }
& "$($tools.FullName)\zipalign.exe" -v -p 4 $unsigned $aligned
if ($LASTEXITCODE -ne 0) { throw 'Alignement échoué.' }
& "$($tools.FullName)\apksigner.bat" sign --ks $key --ks-key-alias deviceatlas --out $signed $aligned
if ($LASTEXITCODE -ne 0) { throw 'Signature échouée.' }
& "$($tools.FullName)\apksigner.bat" verify --verbose $signed
if ($LASTEXITCODE -ne 0) { throw 'Vérification de signature échouée.' }
Get-Item $signed
```

Le mot de passe est demandé localement. Ne mettez pas `pass:motdepasse` dans la commande. Une version debug déjà installée avec une autre clé peut refuser la mise à jour : ne la désinstallez pas sans avoir sauvegardé ses données ; utilisez un autre appareil de test ou vérifiez la méthode de migration.

### Signer l'AAB pour une éventuelle distribution

```powershell
$aab = "$buildRoot\source\mobile\android\app\build\outputs\bundle\release\app-release.aab"
$signedAab = "$buildRoot\DeviceAtlas-release-signe.aab"
if (Test-Path $signedAab) { throw 'Le fichier existe déjà.' }
& "$env:JAVA_HOME\bin\jarsigner.exe" -keystore $key -signedjar $signedAab $aab deviceatlas
if ($LASTEXITCODE -ne 0) { throw 'Signature AAB échouée.' }
& "$env:JAVA_HOME\bin\jarsigner.exe" -verify $signedAab
if ($LASTEXITCODE -ne 0) { throw 'Vérification AAB échouée.' }
Get-Item $signedAab
```

L'inscription et la publication sur Google Play ont leurs propres conditions ; vérifiez notamment les règles de clé de signature et de clé d'envoi.

## iPhone / iPad

Vous n'avez pas besoin d'iPhone pour préparer une compilation. Sur GitHub : **Actions → Compiler DeviceAtlas pour iPhone et iPad → Run workflow**, puis téléchargez l'artefact si le workflow réussit. Il s'agit d'un IPA **non signé**, pas installable tel quel. Pour une publication ou une installation, une signature Apple adaptée et des étapes supplémentaires sont nécessaires.

Sur un Mac avec Xcode, depuis la racine :

```bash
xcodebuild -list -project mobile/ios/DeviceAtlas.xcodeproj
BUILD_ROOT="$HOME/DeviceAtlas-builds/iOS-$(date +%Y%m%d-%H%M%S)"
mkdir -p "$HOME/DeviceAtlas-builds"
mkdir "$BUILD_ROOT"
xcodebuild -project mobile/ios/DeviceAtlas.xcodeproj -scheme DeviceAtlas -configuration Release -sdk iphoneos -destination 'generic/platform=iOS' -derivedDataPath "$BUILD_ROOT" CODE_SIGNING_ALLOWED=NO CODE_SIGNING_REQUIRED=NO build
```

Le résultat est `$BUILD_ROOT/Build/Products/Release-iphoneos/DeviceAtlas.app`. Pour signer, créer une archive et distribuer, configurez l'équipe et la signature dans Xcode, puis utilisez **Product → Archive** et **Distribute App**. Les droits de lecture sont limités par iOS. [Détails iPhone et iPad](IPHONE_IPAD.md).

## Linux : paquet Debian

Depuis la racine sur Debian/Ubuntu avec `python3` et `dpkg-deb` :

```bash
python3 packaging/linux/build_deb.py
ls -l dist/DeviceAtlas_0.6.2_all.deb
```

Le script refuse de remplacer un fichier du même nom. Le paquet contient les scripts Python et les ressources en clair : il ne répond pas à un objectif de code secret. Aucun paquet RPM ou AppImage n'est encore implémenté et validé.

## macOS : exécutable de bureau

Sur le Mac cible, depuis la racine. Cela crée un exécutable de test non signé, pas un installateur `.dmg` :

```bash
python3 -m pip install -r requirements-build.txt
mkdir -p "$HOME/DeviceAtlas-builds"
BUILD_ROOT="$HOME/DeviceAtlas-builds/Mac-$(date +%Y%m%d-%H%M%S)"
mkdir "$BUILD_ROOT"
python3 -m PyInstaller --onefile --console --name DeviceAtlas --distpath "$BUILD_ROOT/dist" --workpath "$BUILD_ROOT/work" --specpath "$BUILD_ROOT" --add-data 'frontend:frontend' --add-data 'atlas/component_sources.json:atlas' DeviceAtlas.py
ls -l "$BUILD_ROOT/dist/DeviceAtlas"
```

La signature Apple et la notarisation sont distinctes. Compilez et testez sur l'architecture Mac souhaitée ; les assets restent accessibles dans le paquet.

## Xbox : prototype UWP, accès officiel

Ce prototype n'est pas la version PC complète : il affiche la famille système et la charge si l'API l'expose, ainsi que la licence. Il ne lit pas les fichiers de la console, ne fait pas d'analyse antivirus et ne prédit pas l'usure. Il n'inclut pas encore le répertoire complet de réparation. La compilation UWP a réussi sur GitHub ; son installation et son fonctionnement réel sur Xbox ne sont pas encore vérifiés.

Installez Visual Studio avec la charge de travail UWP et le SDK Windows 10.0.26100.0. Ouvrez **Developer PowerShell for Visual Studio** à la racine du projet :

```powershell
$parent = Join-Path $env:USERPROFILE 'DeviceAtlas-builds'
New-Item -ItemType Directory -Path $parent -Force | Out-Null
$buildRoot = Join-Path $parent ('Xbox-' + (Get-Date -Format 'yyyyMMdd-HHmmss'))
New-Item -ItemType Directory -Path $buildRoot -ErrorAction Stop | Out-Null
Copy-Item -Path (Get-Location).Path -Destination "$buildRoot\source" -Recurse
Set-Location "$buildRoot\source"
msbuild .\consoles\xbox\DeviceAtlasXbox.csproj /restore /p:Configuration=Debug /p:Platform=x64 /p:GenerateAppxPackageOnBuild=true /p:AppxBundle=Never /p:AppxPackageSigningEnabled=false /p:UapAppxPackageBuildMode=SideloadOnly "/p:AppxPackageDir=$buildRoot\paquets\"
if ($LASTEXITCODE -ne 0) { throw 'Compilation UWP Xbox échouée.' }
Get-ChildItem "$buildRoot\paquets" -Recurse -Filter 'DeviceAtlasXbox_*.msix'
```

Le `.msix` ainsi créé est **non signé** et ne s'installe pas directement. Le déploiement sur une Xbox compatible passe par le mode développeur et les outils officiels Microsoft, une configuration de compte et de signature appropriée, et peut demander de revenir en mode normal pour jouer. Ne modifiez pas les protections de la console pour installer ce prototype. Les règles d'acceptation et de publication sont distinctes. Suivez les indications actuelles de [Microsoft sur le développement UWP Xbox](https://learn.microsoft.com/en-us/windows/uwp/xbox-apps/getting-started) et consultez la [FAQ](https://learn.microsoft.com/en-us/windows/uwp/xbox-apps/frequently-asked-questions).

## Nintendo Switch et Switch 2

Il n'existe **pas encore de code ni de fichier DeviceAtlas compilable** pour ces consoles dans ce dépôt. Inscrivez-vous sur le [portail développeur Nintendo](https://developer.nintendo.com/register), puis demandez l'accès spécifique aux ressources Switch. Après acceptation, consultez les outils, contrats et consignes officiels, adaptez DeviceAtlas aux API autorisées, compilez avec le SDK obtenu et faites les essais requis. Les droits d'un SDK et le mode de distribution dépendent de Nintendo. Les commandes exactes et les données accessibles ne sont pas disponibles avant cet accès ; nous ne les inventons pas.

## PlayStation

Il n'existe **pas encore de code ni de fichier DeviceAtlas compilable** pour PlayStation dans ce dépôt. Commencez par [PlayStation Partners](https://partners.playstation.net/), demandez les accès applicables puis suivez les conditions et outils officiels si votre projet est accepté. Une adaptation et des essais distincts sont nécessaires ; aucun paquet ni capacité de diagnostic interne n'est garanti.

## Autres appareils

Téléviseurs, montres, Steam Deck, ChromeOS et autres ne disposent pas automatiquement d'un binaire compatible. Steam Deck peut éventuellement utiliser la version Linux en mode bureau selon sa configuration ; ce n'est pas un support testé. ChromeOS peut selon l'appareil installer un APK Android ou utiliser son environnement Linux, avec les limites de ces environnements. Une version native supplémentaire exige un SDK, une interface et des essais propres.

Sources : [Android build et signature](https://developer.android.com/build/building-cmdline), [R8](https://developer.android.com/topic/performance/app-optimization/enable-app-optimization), [Apple distribution](https://developer.apple.com/documentation/xcode/distributing-your-app-for-beta-testing-and-releases), [Microsoft UWP Xbox](https://learn.microsoft.com/en-us/windows/uwp/xbox-apps/frequently-asked-questions), [Nintendo](https://developer.nintendo.com/the-process).
