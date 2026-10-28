# iPhone et iPad : compilation et essai

## État actuel

Le projet Swift est dans `mobile/ios` et utilise l'interface et les fiches de `mobile/shared`. Il cible iOS/iPadOS 15 ou plus récent. Une [compilation 0.6.1 sur Mac GitHub Actions](https://github.com/lolo321182/DeviceAtlas/actions/runs/40727726972) a produit un IPA de test **non signé** ; aucune installation sur appareil physique n'a encore été confirmée.

Un fichier non signé ne s'installe pas directement comme un APK. La signature, la disponibilité d'un appareil et la méthode de distribution choisie sont des étapes distinctes. L'IPA non signé n'est pas une version App Store ou TestFlight.

## Compiler avec un Mac

1. Ouvrez `mobile/ios/DeviceAtlas.xcodeproj` dans Xcode sur un Mac.
2. Choisissez un simulateur iPhone/iPad pour un premier essai ou un appareil connecté.
3. Pour un appareil physique, ajoutez votre compte Apple dans Xcode et configurez l'équipe, l'identifiant d'application unique et la signature selon les indications d'Apple.
4. Lancez le projet et consignez les erreurs ou résultats. Un simulateur peut ne pas exposer de charge de batterie.

Le test sur appareil personnel peut être possible avec un compte Apple sans adhésion payante, sous réserve des limites Apple. La distribution via TestFlight/App Store demande les ressources et étapes d'un programme développeur approprié.

## Compiler sans Mac personnel

Un workflow manuel peut construire une version **non signée** sur un Mac hébergé par GitHub Actions. Ouvrez **Actions → Compiler DeviceAtlas pour iPhone et iPad → Run workflow**. Attendez le résultat et récupérez l'artefact `DeviceAtlas-iPhone-test-non-signe` si la tâche réussit. Un dépôt privé dispose d'un quota Actions propre au compte ; consultez-le avant de multiplier les exécutions.

Le guide complet pour préparer un dépôt et lire le résultat est [Construire l'iPhone sans Mac](CONSTRUIRE_IPHONE_SANS_MAC.md). La compilation ne demande ni identifiant Apple ni certificat à GitHub.

## Installer un essai personnel depuis Windows

Après une compilation réussie, une possibilité est [AltStore Classic / AltServer](https://faq.altstore.io/altstore-classic/how-to-install-altstore-windows), un logiciel tiers qui peut signer un IPA pour votre appareil avec votre compte Apple. Suivez son guide officiel, connectez l'appareil et accordez les autorisations demandées uniquement si vous souhaitez procéder. Sur iOS 16+, le mode développeur peut être nécessaire.

Avec un compte Apple gratuit, une application installée de cette façon expire généralement après sept jours et doit être renouvelée. Le nombre d'applications actives peut aussi être limité. DeviceAtlas n'a pas encore été testé avec cette procédure : consultez les messages du logiciel si elle échoue. Ne transmettez jamais votre mot de passe Apple, code de vérification, certificat ou clé privée dans le dépôt ou dans un rapport.

## Données et limites

La version mobile peut lire les informations générales accessibles, le niveau et l'état de charge via les API Apple, la mémoire physique et le volume associé à l'application. Elle n'extrait pas la capacité maximale de batterie, ses cycles ou sa température avec les API utilisées. Elle ne fait pas d'analyse antivirus, ne parcourt pas les fichiers personnels et n'estime pas une date de panne. Le répertoire de réparation fonctionne hors ligne.

Sources : [Apple : compiler et exécuter](https://developer.apple.com/documentation/xcode/running-your-app-on-simulated-or-physical-devices), [Apple : niveau de batterie](https://developer.apple.com/documentation/uikit/uidevice/batterylevel), [GitHub Actions et quotas](https://docs.github.com/en/actions/concepts/billing-and-usage).
