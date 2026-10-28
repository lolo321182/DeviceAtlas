# DeviceAtlas mobile — version source 0.6.2

Deux applications natives distinctes utilisent une interface et un répertoire communs :

- `android/` : Kotlin, Android 8+ (API 26), Android Studio et SDK 35, Java 17.
- `ios/` : Swift et Xcode, iOS/iPadOS 15+, iPhone et iPad.
- `shared/` : interface locale et mêmes fiches de réparation que la version ordinateur.

Un [APK Android debug 0.6.1](https://github.com/lolo321182/DeviceAtlas/actions/runs/40727727090) et un [IPA iOS non signé 0.6.1](https://github.com/lolo321182/DeviceAtlas/actions/runs/40727726972) ont été compilés sur GitHub Actions ; leur installation et leur fonctionnement sur appareils réels ne sont pas encore confirmés. Les artefacts sont conservés sept jours. L’APK et l’IPA 0.6.1 contiennent les nouvelles conditions ; l’ancien IPA 0.6 ne les contient pas. Le fichier IPA dans `fichiers/iPhone-iPad/` est une version antérieure conservée. Le fichier officiel `gradle-wrapper.jar` est inclus et vérifié; la première compilation téléchargera néanmoins Gradle et les dépendances. Les instructions détaillées se trouvent dans le `LISEZ-MOI.md` à la racine.

Pour reproduire la compilation iOS depuis Windows à l'aide d'un Mac GitHub Actions, voir `docs/CONSTRUIRE_IPHONE_SANS_MAC.md` à la racine. Le résultat est un IPA non signé nécessitant une étape distincte avant installation.

## Lectures et limites

Les lectures commencent seulement quand l'utilisateur appuie sur « Analyser mon appareil ». Les deux plateformes présentent les informations système de base, le niveau et l'état de charge lorsqu'ils sont communiqués, la mémoire physique et le volume associé à l'application. La quantité de mémoire ne teste pas la RAM; le volume ne correspond pas nécessairement à la capacité commerciale. L'espace libre varie et peut différer des réglages du système.

Android lit aussi l'état qualitatif, la température et, sur API 34+, les cycles de batterie via `BatteryManager` si ces données sont présentes. Un état « bon » est une déclaration du système, pas un pourcentage d'usure. iOS expose ici le niveau et l'état de charge via `UIDevice`; le projet n'a pas accès à la température ni à la capacité maximale de batterie par les API utilisées. L'indisponibilité, la date de fabrication, la santé physique et la date de panne sont indiquées sans invention.

La lecture n'est pas un antivirus, ne parcourt pas les fichiers personnels et ne vérifie pas l'écran, les capteurs ou l'intégrité du matériel. L'application dispose d'un historique local facultatif désactivé par défaut, mais ne possède ni analyse Defender ni les rapports complets de la version PC. Les API utilisées ne donnent pas de capacité maximale exploitable pour calculer une tendance de batterie. Le partage de rapport ouvre le menu du système uniquement sur demande; le contenu reste sous le contrôle de l'utilisateur.

Le répertoire est inclus dans l'application. Les liens officiels s'ouvrent dans le navigateur externe seulement sur clic. Android utilise `WebViewAssetLoader` pour le contenu local, refuse les autres requêtes de la WebView, n'accorde aucun accès aux fichiers locaux ou au réseau et ne déclare aucune permission Internet. iOS charge seulement le dossier de ressources de l'application; la navigation vers les sites officiels autorisés est confiée au navigateur système.

## Maintenance et tests

Les fiches appartiennent à `catalogue/build_catalog.py`. Après une modification :

```sh
python catalogue/build_catalog.py
python mobile/sync_shared.py
python -m unittest discover -s tests -v
node tests/test_mobile_ui.cjs
```

Les tests en simulation ne remplacent pas un build Android Studio/Xcode, un simulateur et des essais physiques de plusieurs modèles. Sur iOS, certains simulateurs peuvent ne pas exposer une charge de batterie.

Références : [BatteryManager Android](https://developer.android.com/reference/android/os/BatteryManager), [WebViewAssetLoader](https://developer.android.com/develop/ui/views/layout/webapps/load-local-content), [surveillance de batterie UIDevice](https://developer.apple.com/documentation/uikit/uidevice/isbatterymonitoringenabled), [WKWebView et fichiers locaux](https://developer.apple.com/documentation/webkit/wkwebview/loadfileurl(_:allowingreadaccessto:)).
