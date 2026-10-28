# Architecture, faisabilité et prochaines étapes

## Identité et périmètre

Nom provisoire : **DeviceAtlas**. Cette version contient la base de bureau, un paquet Debian et les sources de deux clients mobiles. Un APK Android debug et un EXE Windows non signé 0.6.1, ainsi qu'un IPA iOS non signé 0.6, ont été compilés sur GitHub Actions ; leur fonctionnement n'est pas encore validé sur des appareils réels. Le projet n'est pas encore un produit multiplateforme complet prêt à distribuer.

## Organisation

```
DeviceAtlas.py                lancement local et ouverture du navigateur
atlas/model.py                modèle de rapport, limites et règles explicables
atlas/collectors.py           collecteurs Windows, Linux et macOS
atlas/battery_probe.py        sources Windows complémentaires et rapport temporaire
atlas/projection.py           projection indicative et indice qualitatif de batterie
atlas/lifetime.py             observations séparées et limites
atlas/component_sources.json  références locales, sans valeurs inventées
atlas/assistant.py            ancien module conservé mais non chargé ni exposé
catalogue/build_catalog.py    données du répertoire de réparation hors ligne
frontend/repair_catalog.js    catalogue généré, inclus dans l'application
frontend/repair.js            recherche, filtres et fiches interactives
atlas/advanced.py             inventaire Windows détaillé et adaptation du rapport de sécurité
atlas/security.py             état Defender, analyse complète et traitement confirmé
atlas/scan.py                 exécution des étapes, journal et état
atlas/store.py                historique SQLite avec consentement
atlas/server.py               serveur sur 127.0.0.1, API et protections d'origine
frontend/                     interface HTML, CSS et JavaScript
mobile/android/               application Android Kotlin et projet Gradle
mobile/ios/                   application iOS / iPadOS Swift et projet Xcode
mobile/shared/                interface mobile et copie du répertoire hors ligne
packaging/linux/              construction du paquet Debian de bureau
tests/                        tests du modèle, stockage et API
docs/                         architecture et capacités
```

Sur ordinateur, Python standard et SQLite permettent le lancement sans dépendances supplémentaires. L'interface est servie par un serveur local éphémère et ne lit pas directement le matériel. Aucune élévation automatique. Un token par lancement, le contrôle de `Host`, un `Origin` strict sur les actions, une politique CSP et un accès à 127.0.0.1 réduisent la surface d'attaque; cela ne protège pas contre un programme malveillant déjà exécuté avec les droits de l'utilisateur. Les applications mobiles possèdent leurs propres lectures natives et utilisent une interface locale commune; elles ne réutilisent pas le serveur Python et n'ont pas toutes les fonctions du bureau.

## Matrice de capacités de cette version

| Capacité | Windows 10/11 | Linux | macOS | Android | iOS / iPadOS |
|---|---|---|---|---|---|
| Application incluse | EXE 0.6.1 compilé sur GitHub Actions, PC réel non validé | Testé en conteneur; paquet Debian extrait et vérifié | Code partiel, non testé | APK debug 0.6.1 compilé sur GitHub Actions, appareil non validé | IPA 0.6 non signé compilé sur GitHub Actions, appareil non validé |
| Identification système | CIM + Python | sysfs + Python | sysctl + Python | Fabricant, modèle et version via Build | Famille et version via UIDevice, pas le modèle exact |
| CPU : modèle, activité, fréquence | CIM si exposé | `/proc`, activité entre deux relevés | Modèle et cœurs via sysctl; activité non évaluée | Non implémenté | Non implémenté |
| Température CPU | Non implémentée | Certains capteurs hwmon identifiés CPU | Non implémentée | Non implémenté | Non implémenté |
| RAM : capacité et disponible | CIM | `/proc/meminfo` | Capacité sysctl; disponible non évaluée | ActivityManager si exposé | Capacité via ProcessInfo; disponible non évaluée |
| Batterie : charge | Win32_Battery si exposé | power_supply si exposé | pmset si exposé | BatteryManager si exposé | UIDevice si exposé |
| Température batterie | Non implémentée | Non implémentée | Non implémentée | BatteryManager si exposée | Non implémentée |
| Batterie : capacité max/conception | CIM si les deux champs sont exposés | power_supply avec unités identiques | Non implémenté | Non implémenté | Non implémenté |
| GPU | Modèle/pilote CIM | Identifiants PCI sysfs si accessibles | Non implémenté | Non implémenté | Non implémenté |
| Espace disque | Volume système | Volume racine | Volume racine | Volume et espace disponibles à l'application | Volume et espace libre associés à l'application |
| SMART / NVMe | smartctl déjà installé et autorisé | smartctl déjà installé et autorisé | smartctl déjà installé et autorisé | Non implémenté | Non implémenté |
| Durée de vie appareil / score global | Non évalué | Non évalué | Non évalué | Non évalué | Non évalué |
| Projection de batterie | Possible si historique comparable, continuité confirmée et conditions strictes | Idem si les champs requis sont disponibles | Données de capacité non implémentées | Non disponible : capacités nécessaires inaccessibles | Non disponible : capacités nécessaires inaccessibles |
| Historique local facultatif | SQLite, désactivé par défaut | Idem | Idem | Préférences locales, désactivé par défaut | Préférences locales, désactivé par défaut |
| Cycles de batterie | Si exposés par WMI ou powercfg | Si exposés par power_supply | Non implémentés | API 34+ si transmis | Non fournis par les API utilisées |

Une ligne indique uniquement ce que le code essaie de lire, pas une promesse que tout matériel expose ces valeurs. Sur Windows, les champs CIM peuvent être vides. Les sources mobiles respectent les API disponibles sans contournement; aucune lecture native mobile n'a encore été validée sur un appareil réel.

## Calculs et interprétation

- **CPU Linux** : différence de temps CPU actif et total sur environ 250 ms selon `/proc/stat`, sans double compter les temps invités. Les capteurs de température ne sont acceptés que lorsqu'un pilote identifié comme CPU fournit une valeur plausible.
- **RAM** : `(total - disponible) / total × 100` si les valeurs sont valides. Le sens précis de « disponible » dépend du système.
- **Batterie** : `capacité maximale / capacité de conception × 100` seulement si deux valeurs positives et de même type/unité sont disponibles et si le résultat est plausible. Sous 80 %, l'application affiche une recommandation indicative et non une certitude de panne. Cela ne prédit pas l'autonomie restante en heures.
- **Stockage** : une alerte est formulée si SMART signale explicitement un échec, si une alerte critique NVMe est non nulle ou si un attribut ATA est actuellement en échec. Les autres valeurs sont affichées sans interprétation excessive. Les sorties brutes ne sont pas conservées.
- **Durée de vie de l'appareil** : indisponible. Pour des intervalles de probabilité sérieux, il faut une population comparable, des historiques et des données de défaillance, la validation sur des appareils distincts, une évaluation de calibration et la documentation des biais. Aucun de ces éléments n'est fourni ici. Une extrapolation indicative du seuil de capacité de batterie est possible avec suffisamment de relevés; voir `BATTERIE_ET_ASSISTANT_IA.md`.
- **Score global** : non calculé. L'absence de mesure n'est pas un résultat positif.

## Validation et prochaines étapes

1. Tester sur plusieurs PC Windows 10/11, fixes et portables, et corriger les cas où CIM ne fournit pas les champs attendus. Tester la compilation de l'EXE sur Windows.
2. Tester sur des Mac Intel/Apple Silicon et plusieurs distributions Linux hors conteneur. Documenter la portée de chaque capteur et les autorisations minimales.
3. Améliorer les erreurs individuelles, l'accessibilité et l'historique chiffré; enrichir les guides avec des sources et des versions vérifiables.
4. Ajouter des tests facultatifs et annulables uniquement après conception des limites thermiques et validation sur matériel réel. Ajouter des sources fiables pour les mises à jour et la réparabilité.
5. Tester les clients Android et iOS sur simulateurs puis sur plusieurs modèles réels; corriger les différences et préparer leur distribution. Évaluer une interface de bureau native.
6. Enrichir et réviser le répertoire de réparation avec des sources fabricant spécifiques aux modèles; tester les guides et leur accessibilité sur appareils réels.
7. Étudier des modèles statistiques uniquement après collecte et validation de données suffisantes; mesurer la calibration hors échantillon.
8. Produire des installateurs signés, des mises à jour vérifiées, des tests sur matériel réel et une politique de confidentialité avant distribution publique.

## Sources techniques primaires

- Microsoft, Win32_Processor : <https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-processor>
- Microsoft, Win32_OperatingSystem : <https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-operatingsystem>
- Microsoft, Win32_Battery : <https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-battery>
- Linux kernel, power supply class : <https://www.kernel.org/doc/html/latest/power/power_supply_class.html>
- Linux kernel, `/proc` : <https://www.kernel.org/doc/html/latest/filesystems/proc.html>
- Projet smartmontools : <https://www.smartmontools.org/> et <https://www.smartmontools.org/static/doxygen/smartctl_8h_source.html>
- Documentation PyInstaller : <https://pyinstaller.org/en/stable/>
