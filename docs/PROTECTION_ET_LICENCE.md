# Licence, confidentialité et coffre chiffré

## Ce que la licence autorise

La [licence DeviceAtlas](../LICENSE.md) autorise l'installation et l'utilisation. La modification, la revente, la sous-licence, la redistribution et la publication nécessitent une autorisation écrite préalable du titulaire, sous réserve des droits impératifs prévus par la loi. Les bibliothèques et outils tiers conservent leurs propres licences. Les interfaces rappellent ces conditions ; le texte complet est inclus dans leurs ressources.

Une licence est une condition juridique : elle ne chiffre pas un fichier et n'empêche pas physiquement une personne de copier ou de modifier une application. Pour une distribution commerciale, faites vérifier les conditions et les licences des dépendances par une personne compétente en droit dans les pays concernés.

## Ce qui est protégé sur GitHub

Le dépôt DeviceAtlas est actuellement **privé**. Ne le rendez pas public si vous souhaitez garder les sources confidentielles. Toute personne à laquelle vous donnez accès peut lire les sources ; sur un dépôt personnel privé, GitHub accorde aussi des droits d'écriture aux collaborateurs. Les propriétaires et collaborateurs autorisés peuvent voir les versions enregistrées dans l'historique.

Les fichiers qui se trouvent déjà dans le dépôt et dans son historique **ne sont pas chiffrés par le coffre décrit ci-dessous**. Remplacer un fichier sur la branche actuelle ne supprime pas automatiquement les anciennes versions de l'historique. Réécrire ou effacer cet historique serait une opération distincte et potentiellement destructive ; cet outil ne le fait pas.

Une release GitHub peut aussi proposer des archives du code source. Pour distribuer seulement le programme, ne donnez pas l'accès au dépôt source privé à vos utilisateurs ; choisissez un canal de distribution séparé contenant uniquement les fichiers que vous souhaitez partager. Ne publiez pas de rapports personnels, clés, mots de passe, certificats ou bases de données avec le programme.

## Créer une copie chiffrée complète

L'outil `protection/coffre.py` crée une **copie** chiffrée d'un fichier ou de tous les fichiers du dossier que vous choisissez, y compris les fichiers cachés accessibles. Il conserve les originaux à leur place. Il utilise le format 7z de 7-Zip, le chiffrement AES-256 et le chiffrement des noms de fichiers. L'outil vérifie ensuite que l'archive peut être relue avec le mot de passe. Il refuse les liens symboliques et jonctions pour éviter d'omettre un élément ou d'archiver un autre emplacement sans le signaler.

1. Téléchargez d'abord la version actuelle du dépôt, par **Code → Download ZIP**, et décompressez-la dans un nouveau dossier sans remplacer votre ancienne copie.
2. Installez [7-Zip depuis son site officiel](https://www.7-zip.org/) si ce n'est pas déjà fait. Il doit être dans son emplacement Windows habituel ou dans le `PATH`.
3. Ouvrez PowerShell dans le nouveau dossier DeviceAtlas, celui qui contient `protection` et `DeviceAtlas.py`.
4. Exécutez :

```powershell
py -3 .\protection\coffre.py creer .
```

5. Saisissez puis confirmez une phrase de passe personnelle d'au moins **16 caractères ASCII sans accents**. Ne l'écrivez pas dans la commande et ne la mettez pas sur GitHub ou dans le clavardage. Le programme ne l'affiche pas et la transmet à 7-Zip par l'entrée standard, pas dans les arguments de commande.
6. Attendez le message **Coffre chiffré et testé**. Le fichier `.7z` est créé à côté du dossier source, jamais à l'intérieur. Conservez le mot de passe dans un gestionnaire de mots de passe ou un endroit sûr distinct du coffre.

Le mot de passe ne peut pas être récupéré par DeviceAtlas : sa perte peut rendre le coffre inutilisable. Le coffre ne modifie ni ne supprime les fichiers d'origine. Un dossier contenant un fichier illisible, un lien symbolique ou une jonction peut entraîner un refus ou un échec : lisez le message et ne considérez pas une archive incomplète comme une sauvegarde validée.

### Restaurer dans un nouveau dossier

Depuis le dossier DeviceAtlas contenant l'outil, remplacez les chemins ci-dessous par les vôtres :

```powershell
py -3 .\protection\coffre.py restaurer "C:\chemin\DeviceAtlas-chiffre.7z" "C:\chemin\NouvelleCopie"
```

Le dossier de destination ne doit pas exister. Après vérification du mot de passe et de l'archive, les fichiers sont extraits dans ce nouveau dossier : **une fois extraits, ils sont à nouveau lisibles et modifiables**. Si la restauration échoue pendant l'écriture, le nouveau dossier peut contenir des fichiers partiels ; aucun fichier existant n'est remplacé. N'ouvrez que des archives auxquelles vous faites confiance.

Sur Linux ou macOS, l'outil est également utilisable avec Python et une version compatible de 7-Zip dans le `PATH` : `python3 protection/coffre.py creer .`. Le comportement de cette commande dépend de la version locale de 7-Zip et doit être vérifié sur la machine cible.

## Limites importantes

- Ce coffre protège le **contenu de la copie chiffrée** contre une lecture sans le mot de passe. Il ne chiffre pas automatiquement les copies déjà présentes sur le PC, sur GitHub, dans des sauvegardes ou chez un destinataire.
- Le fichier `.7z` lui-même peut toujours être supprimé, remplacé ou altéré ; un test d'archive ne prouve pas qui en est l'auteur. Une signature numérique avec une clé privée contrôlée par le titulaire est une mesure distincte.
- Pour fonctionner, le programme doit pouvoir être interprété ou exécuté sur l'appareil. Une personne qui détient une version utilisable peut tenter de l'analyser ou de la modifier ; aucune solution ne garantit une impossibilité totale.
- Les exécutables déjà construits et l'ancien APK ne sont pas automatiquement chiffrés ou mis à jour par l'ajout de ces conditions. Recompilez le programme si vous souhaitez inclure les nouvelles mentions dans son interface.

## Références

- [Documentation officielle de GitHub : visibilité des dépôts](https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories).
- [GitHub : permissions des collaborateurs d'un dépôt personnel](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/repository-access-and-collaboration/permission-levels-for-a-personal-account-repository).
- [GitHub : suppression et historique des fichiers](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository).
- [GitHub : archives du code source des releases](https://docs.github.com/en/repositories/working-with-files/using-files/downloading-source-code-archives).
- [7-Zip : format et chiffrement AES-256](https://www.7-zip.org/7z.html).
