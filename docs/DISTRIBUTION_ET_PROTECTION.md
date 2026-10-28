# Distribuer DeviceAtlas tout en protégeant les sources

## Ce qui peut être protégé

- Gardez le dépôt de sources **privé** et limitez ses accès. Ne donnez pas accès au dépôt principal aux personnes qui doivent seulement utiliser le programme.
- Pour un stockage privé chiffré de vos sources, utilisez le [coffre 7-Zip](PROTECTION_ET_LICENCE.md). Son archive et les noms qu'elle contient sont chiffrés avec votre mot de passe. Les originaux et l'historique Git restent en clair : le coffre ne les modifie pas.
- Construisez l'application et distribuez uniquement le fichier choisi et la licence. Cela évite d'ajouter volontairement tout le dossier source au paquet de distribution. Un dépôt séparé ne doit jamais recevoir les sources, clés, rapports, historique ou fichiers de build intermédiaires.
- La licence limite contractuellement l'usage. Android release utilise R8 pour rendre une partie du code natif moins lisible. La signature peut aider à détecter une modification du paquet signé et identifier le signataire selon le système : elle ne chiffre pas le programme.
- Une compilation Windows facultative avec Nuitka traduit les modules Python en code natif pour rendre leur récupération moins directe. Les fichiers de données restent accessibles et le résultat reste analysable. Les deux façons de compiler sont dans le [guide des commandes](COMMANDES_TOUS_APPAREILS.md#autre-exe--compilation-des-modules-python-avec-nuitka).

**Limites réelles :** un programme doit pouvoir être exécuté sur l'appareil du destinataire. Un APK, EXE, IPA ou paquet peut être analysé, décompressé ou modifié ; l'interface, les fiches HTML/JS et certaines ressources restent lisibles. PyInstaller ne chiffre pas le code Python. Le paquet Debian actuel contient les fichiers Python en clair. Les ZIP de distribution ci-dessous ne sont pas chiffrés. Aucun mécanisme ici ne rend les fichiers distribués impossibles à lire ou à modifier.

Un utilisateur qui modifie un APK signé ne conserve pas une signature valide de l'auteur sans sa clé privée ; il peut toutefois reconditionner et signer une autre copie avec une autre clé. Ne publiez jamais de clé privée ni de fichier R8 `mapping.txt`. Protégez leur sauvegarde et les mots de passe.

## Préparer un ZIP sans y joindre le dossier de sources

Avec Python 3.10+ et depuis la racine du projet, choisissez **un fichier effectivement compilé et vérifié**, puis une sortie `.zip` nouvelle située hors du projet. L'outil refuse les extensions inadaptées, les liens symboliques et l'écrasement. Il crée un ZIP avec exactement : le fichier choisi, `LICENSE.md` et un petit mode d'emploi incluant le SHA-256.

Exemple Windows : remplacez le chemin par celui de votre vrai EXE :

```powershell
py -3 .\distribution\preparer.py --plateforme windows --fichier 'C:\CHEMIN\VERS\DeviceAtlas.exe' --sortie "$env:USERPROFILE\Desktop\DeviceAtlas-Windows.zip"
```

Exemple Android :

```powershell
py -3 .\distribution\preparer.py --plateforme android --fichier 'C:\CHEMIN\VERS\DeviceAtlas-release-signe.apk' --sortie "$env:USERPROFILE\Desktop\DeviceAtlas-Android.zip"
```

Plateformes reconnues : `windows`, `android`, `ios`, `linux`, `macos`, `xbox`. Les extensions acceptées sont vérifiées, mais l'outil ne certifie ni la provenance, ni la signature, ni le contenu interne du fichier choisi. Un `.deb` ou une application contenant du code lisible restera lisible. Vérifiez le paquet avant toute diffusion.

L'empreinte SHA-256 permet de comparer les octets avec une valeur de confiance obtenue séparément. Un attaquant qui peut remplacer à la fois le ZIP et l'empreinte jointe peut remplacer les deux ; ce fichier n'est pas une signature.

## Séparer distribution et sources sur GitHub

Conservez `lolo321182/DeviceAtlas` privé. Pour distribuer publiquement sans exposer le dépôt source : créez éventuellement un **nouveau dépôt distinct**, vérifiez qu'il est vide avant d'y déposer uniquement les ZIP destinés au public et la licence, puis contrôlez le contenu de ses releases et de son historique. GitHub ajoute des archives de contenu du dépôt aux releases : même un dépôt de distribution ne doit donc jamais contenir vos sources. Ne changez pas la visibilité du dépôt source pour cette opération.

Les anciens binaires peuvent ne pas inclure la licence récente ou les nouvelles fonctions ; utilisez une compilation vérifiée de la bonne version. Ne supprimez pas les anciens fichiers ou l'historique pour essayer de cacher des sources déjà visibles : un historique ou des copies peuvent subsister. [Construire les fichiers par plateforme](COMMANDES_TOUS_APPAREILS.md).
