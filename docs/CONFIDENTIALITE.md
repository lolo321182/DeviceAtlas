# Confidentialité et données

## Ordinateur

L'application démarre un serveur sur `127.0.0.1` avec un port et un jeton générés localement. Le navigateur s'y connecte pour lancer les lectures et afficher les résultats. Le contrôle d'origine et le jeton réduisent les accès non prévus mais ne constituent pas une protection complète contre un programme malveillant déjà exécuté avec les droits de l'utilisateur. Ne partagez pas le lien complet de session.

Le diagnostic peut contenir le modèle, la version du système, les composants, les capacités accessibles et les résultats déclarés par Defender ou `smartctl`. Le code sélectionne les données qu'il conserve et ne cherche pas à exporter les numéros de série ou les chemins des détections Defender. Cela ne rend pas automatiquement chaque rapport anonyme : relisez-le avant de l'envoyer.

L'historique SQLite est **désactivé par défaut** et activable dans l'interface. S'il est activé, la base reste dans le profil local et n'est pas chiffrée par l'application. Elle peut être consultée ou effacée depuis l'interface. Les exports JSON et les PDF imprimés sont enregistrés à l'endroit choisi par l'utilisateur.

Sur Windows, Microsoft Defender peut utiliser ses propres fonctions cloud et traitements automatiques selon sa configuration. DeviceAtlas ne modifie pas les exclusions Defender. L'action de traitement peut mettre des fichiers en quarantaine ou les supprimer selon le comportement de Defender et concerne toutes les menaces actives au moment de l'action.

## Téléphone et tablette

Les projets mobiles chargent leurs fichiers d'interface localement. La lecture est déclenchée par l'utilisateur et utilise les API accessibles du système. Les applications ne parcourent pas les fichiers personnels et n'effectuent pas d'analyse antivirus. Un historique mobile distinct est facultatif, désactivé par défaut et stocké dans les préférences de l'application ; il n'est pas chiffré par DeviceAtlas. Les sauvegardes du système peuvent le conserver selon vos réglages. Sur toutes les plateformes, les anciens relevés ne sont pas supprimés automatiquement. La période de batterie sur bureau utilise un identifiant local aléatoire, pas un numéro de série.

Le partage d'un rapport ouvre le menu du système à la demande : une transmission peut avoir lieu si l'utilisateur choisit ensuite un destinataire ou une application. Les liens de fabricant s'ouvrent à la demande dans un navigateur externe.

## Répertoire et anciens fichiers

Le répertoire de réparation est inclus dans le projet et fonctionne sans service IA. `atlas/assistant.py` est un ancien fichier conservé pour préserver les sources ; il n'est pas importé par l'application ni exposé comme API dans cette version. Ne considérez pas les anciens tests directs de ce module comme une fonction IA active.

## Ne pas publier

Ne placez pas dans le dépôt ou les discussions : mots de passe, codes de connexion, jetons, certificats, clés privées, données de compte, rapports personnels, bases SQLite d'historique ou chemins de fichiers confidentiels. `mobile/android/local.properties` est propre à la machine et ne doit pas être partagé.
