# Vieillissement, estimations et indicateur de fiabilité

> **Aucune date de panne ne peut être garantie. Les résultats dépendent des données accessibles et des limites de chaque appareil.**

Cette fonction utilise des règles locales explicables, sans IA, sans réseau et sans score global d'état de l'appareil. La charge, la capacité de la batterie, l'endurance du stockage, le support logiciel et les coûts sont des sujets différents.

## Ce qui existait et où se trouve l'ajout

Le projet possédait déjà des collecteurs Python et des rapports pour ordinateur, un historique SQLite facultatif, une projection de batterie et des clients natifs Android/iOS. Les fiches de réparation et les autres fonctions restent en place.

- `atlas/collectors.py`, `atlas/battery_probe.py` et `atlas/model.py` : lectures, unités et limites.
- `atlas/projection.py` : conditions, tendance, indicateur qualitatif et raisons de refus.
- `atlas/lifetime.py` et `atlas/component_sources.json` : observations et références locales ; la liste des modèles est initialement vide, sans chiffres inventés.
- `atlas/store.py` : historique local de bureau et périodes de suivi, avec consentement ; aucune suppression automatique des anciens rapports.
- `frontend/lifetime.js` et `mobile/shared/lifetime.js` : scénarios facultatifs, exécutés localement.
- `mobile/android/…/MainActivity.kt` et `mobile/ios/DeviceAtlas/DeviceAtlasApp.swift` : lectures et historiques mobiles locaux.

## Données réellement accessibles selon la plateforme

| Donnée | Windows | Linux | macOS | Android | iPhone / iPad |
|---|---|---|---|---|---|
| Charge actuelle | Sources Windows disponibles | `power_supply` si exposé | `pmset` si exposé | `BatteryManager` si exposé | `UIDevice` si exposé |
| Capacité maximale/conception | WMI ou rapport `powercfg` si valeurs compatibles | `energy_full`/`energy_full_design` ou `charge_full`/`charge_full_design` si exposés | Non implémentée | Non fournie par les API utilisées | Non fournie par les API utilisées |
| Cycles | WMI ou `powercfg` si exposés | `cycle_count` si exposé | Non implémentés | API 34+ uniquement si le système transmet `EXTRA_CYCLE_COUNT` | Non fournis par les API utilisées |
| Température CPU / activité | Activité si exposée ; température CPU non implémentée | Activité et certains capteurs CPU | Pas de mesure CPU implémentée | Pas de mesure CPU implémentée | Pas de mesure CPU implémentée |
| Température batterie | Non implémentée | Non implémentée | Non implémentée | Ponctuelle, si exposée | Non implémentée |
| SMART / NVMe | `smartctl` déjà installé et autorisé | Idem | Idem | Non implémenté | Non implémenté |
| Fin de support du modèle | Inconnue tant qu'aucune source précise n'est disponible dans la base | Idem | Idem | Idem | Idem |

La disponibilité réelle dépend du matériel, de la version du système et des autorisations. Les informations visibles dans les réglages système ne sont pas automatiquement accessibles à une application tierce. Sur les iPhone concernés, consultez **Réglages → Batterie → État de la batterie** selon le modèle et la version. `UIDevice.batteryLevel` indique la charge, pas la capacité maximale.

La date d'installation du système, la version du BIOS et la date de sortie d'un modèle ne sont jamais converties en date de fabrication ou d'achat. Vous pouvez saisir vous-même une date de fabrication, d'achat, d'activation ou de première utilisation : elle est clairement attribuée à l'utilisateur et son âge calculé reste approximatif.

## Charge et capacité de batterie

La charge indique l'énergie disponible à l'instant présent. La capacité maximale compare la capacité à pleine charge à celle de conception :

```
capacité maximale (%) = capacité à pleine charge / capacité de conception × 100
```

Le calcul exige deux valeurs positives, finies et de même unité. Les valeurs incohérentes sont laissées indisponibles. Une valeur entre 100 et 120 % peut être fournie par certains systèmes ; elle reste visible et est accompagnée d'une explication, sans correction silencieuse. Le seuil indicatif de 80 % aide à envisager un contrôle ou un remplacement ; il n'annonce pas une panne et n'indique pas la fin de vie de l'appareil. Une batterie peut être remplaçable.

## Activer la projection de batterie sur ordinateur

1. Lancez l'application et allez dans **Historique**.
2. Activez l'enregistrement local pour les prochains relevés.
3. Confirmez que les relevés de la période concernent la **même batterie**. Cette déclaration ne permet pas à l'application de vérifier physiquement son identité.
4. Répétez les analyses à des dates différentes. La projection demande au moins **5 jours de mesure** répartis sur **60 jours**, une seule batterie détectée, les mêmes source, unité et capacité de conception et des capacités cohérentes.
5. En cas de remplacement, choisissez **J’ai remplacé ma batterie** : une nouvelle période commence sans supprimer l'ancienne. Confirmez ensuite la continuité de cette nouvelle batterie. Les anciennes données sans période identifiable restent conservées, mais ne sont pas utilisées pour la projection.

Le système ne peut pas reconnaître tous les changements de batterie : si vous ne déclarez pas un remplacement, la tendance peut être erronée. Les appareils ayant plusieurs batteries simultanées ne reçoivent pas de projection par ce mécanisme. Les 500 derniers rapports sont au maximum examinés pour le calcul, mais les rapports plus anciens ne sont pas effacés automatiquement.

La base locale de composants est vide au départ. Sur ordinateur, une date de fin de support n'est affichée que pour une entrée documentée dont le fabricant, le modèle et le nom/version du système correspondent exactement aux données relevées. Une entrée doit contenir `type`, `manufacturer`, `model`, `operating_system`, `support_end_date`, une URL HTTPS `source` et une date `verified_at`. Il appartient au mainteneur de vérifier la source officielle, ses conditions et les mises à jour avant de l'ajouter ; le programme ne vérifie pas en ligne si la source reste valide. Sur mobile, cette recherche dans la base de bureau n'est pas implémentée.

Sur Android et iOS/iPadOS, l'historique local est facultatif, désactivé au départ et consultable/effaçable par l'utilisateur. Les API utilisées ne fournissent pas les deux capacités nécessaires : **aucune projection de capacité n'est produite sur mobile**, même avec plusieurs relevés de charge.

## Méthode et limites de l'indicateur coloré

La méthode calcule la médiane des pentes entre toutes les paires de jours retenus, puis extrapole cette tendance linéaire au seuil de 80 %. Une hausse de plus de 5 points par rapport au minimum précédent commence une nouvelle période de calcul : elle peut traduire un remplacement ou un recalibrage, mais ne le prouve pas. Les rapports ne sont pas supprimés.

Pour refuser une courbe instable, le code compare les écarts à une droite de pente médiane : refus si la médiane des écarts absolus dépasse le maximum de 0,8 point et 25 % de la baisse estimée sur la période, si l'écart maximal dépasse le maximum de 3 points et 80 % de cette baisse, ou si plus de 35 % des pentes entre paires sont positives. Une baisse inférieure à 0,5 point par an, une tendance en hausse et un horizon de plus de dix ans sont également refusés. **Ces seuils sont des règles prudentes de produit, pas des résultats validés par une étude clinique ou par le fabricant.**

| Couleur et libellé | Sens exact |
|---|---|
| Gris — **Fiabilité indisponible** | Pas assez de données ou tendance inexploitable ; aucune date n'est donnée. |
| Gris — **Seuil observé** | La capacité actuelle est déjà à 80 % ou moins ; ce n'est pas une prévision. |
| Ambre — **Fiabilité des données : faible** | Conditions minimales satisfaites mais historique limité ou horizon important. |
| Vert-bleu — **Fiabilité des données : modérée** | Au moins 12 relevés sur 365 jours, écart médian au plus 0,5 point et horizon extrapolé au plus deux fois la période observée. |

Cet indicateur concerne **uniquement la quantité et la cohérence des données utilisées**, pas la santé globale, une probabilité ou la validation scientifique du modèle. Il ne garantit pas l'identité de la batterie ni la persistance de la tendance. Le texte accompagne toujours la couleur ; aucune catégorie « fiable à 100 % » ou « certitude » n'est utilisée.

### Exemple fictif de calcul, non injecté dans l'application

Avec une capacité actuelle hypothétique de 85 %, une baisse régulière hypothétique de 0,25 point par mois et un objectif de 80 %, l'écart est de 5 points : 5 / 0,25 = **20 mois** si, et seulement si, cette tendance restait identique. Ce n'est ni une probabilité ni une date de panne et les conditions réelles de collecte doivent aussi être satisfaites.

## Scénario et comparaison économique facultatifs

L'interface n'inscrit aucune durée ni aucun prix par défaut. Si l'utilisateur saisit une durée hypothétique de 6 à 8 ans et un âge de 3 ans, elle affiche une soustraction de 3 à 5 ans **fondée sur ces hypothèses**. Ce n'est pas une durée de vie mesurée. Une comparaison de coûts demande deux montants saisis dans la même devise et ne devine ni la disponibilité des pièces, ni leur valeur, ni les coûts indirects.

Les dates, hypothèses et montants saisis sont conservés dans la session et ajoutés au rapport exporté après calcul ; ils ne sont pas automatiquement ajoutés aux anciens relevés. Une température CPU ponctuelle, même élevée, ne permet pas de calculer une usure ou une durée restante. Un indicateur SMART favorable ne garantit pas qu'un disque ne tombera pas en panne. La fin du support logiciel ne signifie pas la fin physique de l'appareil.

## Sources officielles consultées le 28 octobre 2026

- [Android : BatteryManager et `EXTRA_CYCLE_COUNT`](https://developer.android.com/reference/android/os/BatteryManager) ; cycles à partir de l'API 34 si fournis.
- [Apple : UIDevice et charge actuelle](https://developer.apple.com/documentation/uikit/uidevice/batterylevel) ; [état de la batterie dans les réglages](https://support.apple.com/fr-ca/101575).
- [Microsoft : rapports de batterie](https://learn.microsoft.com/en-us/windows/apps/develop/devices-sensors/get-battery-info) ; [commandes powercfg](https://learn.microsoft.com/en-us/windows-hardware/design/device-experiences/powercfg-command-line-options).
- [Linux : classe power supply](https://www.kernel.org/doc/html/latest/power/power_supply_class.html).
