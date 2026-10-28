# Ajouter mes fichiers au dépôt

Le code et les guides sont déjà organisés. Les fichiers compilés sur votre propre ordinateur — par exemple votre `app-debug.apk` ou votre `DeviceAtlas.exe` — ne sont pas automatiquement récupérés depuis votre PC. Vous pouvez les ajouter quand vous les avez vérifiés.

Les anciens binaires présents à la racine et les artefacts 0.6 ne contiennent pas les nouvelles conditions 0.6.1. Les nouveaux artefacts Android et Windows ci-dessous ont été construits avec ces conditions ; vérifiez-les avant diffusion. Le brouillon de release 0.6.0 est antérieur : créez ou préparez une release distincte pour 0.6.1. Les fonctions de vieillissement et de fiabilité nécessitent une nouvelle compilation depuis les sources actuelles. Conservez les anciens fichiers et donnez aux nouveaux des noms ou versions distincts.

## Quels fichiers utiliser ?

| Plateforme | Fichier attendu | Où le trouver | Précision |
|---|---|---|---|
| Android | `app-debug.apk` | Artefact du [build GitHub 0.6.1](https://github.com/lolo321182/DeviceAtlas/actions/runs/40727727090) ou `mobile/android/app/build/outputs/apk/debug/` après un build local réussi | APK de test ; pas un AAB de publication Play Store. |
| Windows | `DeviceAtlas.exe` | Artefact du [build GitHub 0.6.1](https://github.com/lolo321182/DeviceAtlas/actions/runs/40727726802) ou `dist/` après construction locale réussie | Testez-le ; l'EXE généré par le script n'est pas signé. |
| iPhone/iPad | `DeviceAtlas-iPhone-non-signe.ipa` | Ancien [build GitHub 0.6](https://github.com/lolo321182/DeviceAtlas/actions/runs/40676352765) ; recompilez la source 0.6.1 pour inclure les conditions | Nécessite une signature compatible avant installation. |
| Debian/Ubuntu | `DeviceAtlas_0.6.1_all.deb` | `dist/` dans le projet | Paquet de test ; installation à valider sur la distribution cible. |
| macOS | Aucun installateur fourni | Sources et script `.command` | Ne pas étiqueter un script source comme installateur signé. |

Les dossiers [`fichiers/`](../fichiers/README.md) expliquent chaque emplacement. Pour conserver des fichiers binaires dans Git, les ajouts via navigateur sont limités à 25 MiB par fichier ; une **release** est généralement plus adaptée aux fichiers à télécharger.

## Ajouter les binaires à une release GitHub

1. Sur la page du dépôt, vérifiez sa visibilité. **Private** signifie que seules les personnes autorisées peuvent accéder au dépôt et à ses releases. Ne changez pas la visibilité sans le vouloir.
2. Ouvrez **Releases**, puis **Draft a new release** ou ouvrez le brouillon préparé s'il est présent.
3. Choisissez un nom et un tag de version appropriés. Décrivez clairement le statut de test et les limites de chaque fichier ; ne promettez pas une compatibilité non vérifiée.
4. Dans la zone d'ajout de fichiers, glissez les APK, EXE, IPA ou DEB que vous souhaitez joindre. GitHub affiche leur nom et leur taille.
5. Vérifiez les fichiers et leurs notes. Enregistrez le brouillon si vous souhaitez relire plus tard. Publiez la release seulement lorsque vous êtes prêt à la rendre accessible aux personnes ayant accès au dépôt.

Un fichier de release doit être inférieur à 2 GiB. Les limites et coûts de stockage peuvent évoluer ; consultez les informations GitHub de votre compte si nécessaire.

## Vérification avant partage

- Vérifiez que le fichier est issu de la bonne version et qu'il s'ouvre ou s'installe sur un appareil de test si vous en avez un.
- Indiquez explicitement **debug**, **non signé**, **non testé** ou toute limite pertinente.
- N'ajoutez jamais de bases d'historique, rapports personnels, `local.properties`, mots de passe, clés API, certificats ou fichiers de signature.
- Un fichier IPA non signé ne devient pas installable juste parce qu'il a été ajouté à une release.
- Ne supprimez pas les fichiers existants du projet pour libérer de la place ; conservez une copie ou demandez l'accord du propriétaire avant toute suppression.

Sources : [limites des fichiers du dépôt](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github), [releases GitHub](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases).
