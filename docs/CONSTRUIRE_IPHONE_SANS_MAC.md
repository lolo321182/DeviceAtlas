# Compiler DeviceAtlas pour iPhone sans posséder de Mac

Ce projet peut être compilé sur un **Mac hébergé par GitHub Actions** à partir d'un PC Windows. Une compilation de test a réussi. Le résultat est un IPA **non signé**. Il ne s'installe pas directement sur un iPhone : il faut ensuite le signer pour son propre appareil, ou utiliser une méthode de distribution Apple appropriée.

La compilation a été exécutée sur un Mac hébergé, mais l'application n'a pas été validée sur un iPhone ou iPad physique. Une nouvelle exécution peut révéler une erreur à corriger. Aucune donnée de compte Apple ni aucun certificat n'est nécessaire pour la compilation non signée.

## 1. Préparer GitHub

1. Créez ou utilisez votre compte GitHub, puis créez un dépôt de préférence **privé**. Un dépôt public rendrait le code visible à tous.
2. Décompressez cette archive dans un nouveau dossier pour préserver votre ancienne installation. Ouvrez le dossier `DeviceAtlas` extrait.
3. Sur la page du dépôt, choisissez **Add file → Upload files** et déposez **le contenu** du dossier `DeviceAtlas` à la racine du dépôt, y compris les dossiers `mobile` et `.github`. Ne déposez pas le dossier `DeviceAtlas` lui-même comme dossier parent. Vérifiez que `.github` et `mobile` apparaissent à la racine.
4. Validez l'envoi avec **Commit changes**. Ne mettez pas de mots de passe, de certificats ou d'informations personnelles dans le dépôt.

Les machines macOS standard de GitHub Actions sont gratuites pour les dépôts publics. Les dépôts privés disposent d'un quota selon votre compte; consultez votre consommation et les tarifs avant de dépasser ce quota. Le service et ses disponibilités peuvent évoluer.

## 2. Démarrer la compilation

1. Dans le dépôt GitHub, ouvrez l'onglet **Actions**. Si GitHub demande d'activer les workflows, suivez ses indications.
2. Choisissez **Compiler DeviceAtlas pour iPhone et iPad**, puis **Run workflow**. Le workflow doit se trouver sur la branche par défaut du dépôt.
3. Attendez la fin et ouvrez l'exécution pour consulter les étapes. Si elle échoue, conservez le journal de l'étape en erreur pour la corriger.
4. Si elle réussit, téléchargez l'artefact **DeviceAtlas-iPhone-test-non-signe** au bas de l'exécution. Décompressez-le pour récupérer `DeviceAtlas-iPhone-non-signe.ipa` et ses instructions.

La compilation utilise Xcode sur macOS, sans envoyer de compte Apple au service. Le fichier IPA non signé ne doit pas être présenté comme une application déjà installable ou approuvée par Apple.

## 3. Installer pour un essai personnel depuis Windows

Une possibilité est **AltStore Classic / AltServer**, un logiciel tiers qui peut signer et installer un IPA sur un iPhone ou iPad depuis Windows avec un compte Apple. Suivez son [guide officiel Windows](https://faq.altstore.io/altstore-classic/how-to-install-altstore-windows) et ses instructions pour charger l'IPA. Vous devez disposer d'un appareil compatible et le relier au PC. DeviceAtlas exige iOS ou iPadOS 15 minimum.

Avec un compte Apple gratuit, les applications installées de cette façon expirent généralement après sept jours et doivent être renouvelées. D'autres limites sur le nombre d'applications peuvent s'appliquer. La réussite dépend de l'appareil, de la version d'iOS et du logiciel tiers; elle n'a pas encore été vérifiée pour DeviceAtlas. **Ne donnez jamais votre mot de passe Apple à l'assistant et ne l'ajoutez pas au dépôt ou aux journaux.**

Pour diffuser par l'App Store ou TestFlight, suivez les démarches et exigences de signature d'Apple : cette compilation non signée ne suffit pas. L'accès TestFlight nécessite une adhésion Apple Developer Program.

Sources : [machines GitHub Actions et coûts](https://docs.github.com/en/actions/concepts/billing-and-usage), [récupérer les artefacts](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/download-workflow-artifacts), [AltStore Classic](https://faq.altstore.io/altstore-classic/your-altstore), [signature et TestFlight](https://developer.apple.com/help/app-store-connect/get-started/app-store-connect-workflow/).
