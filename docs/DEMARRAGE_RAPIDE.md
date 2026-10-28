# Démarrage rapide

Choisissez le guide qui correspond à l'appareil sur lequel vous voulez utiliser ou compiler DeviceAtlas.

| Appareil | Départ | Résultat attendu |
|---|---|---|
| PC Windows | [Guide Windows](WINDOWS.md) | Application locale dans le navigateur, ou EXE à construire. |
| Téléphone/tablette Android | [Guide Android](ANDROID.md) | APK debug à construire puis à installer pour un essai. |
| iPhone/iPad | [Guide iPhone et iPad](IPHONE_IPAD.md) | IPA non signé à compiler puis signer avant un essai. |
| Mac | [Guide macOS](MACOS.md) | Application Python locale dans le navigateur. |
| Debian/Ubuntu ou autre Linux | [Guide Linux](LINUX.md) | Paquet Debian de test ou application Python locale. |

## Pour l'utilisation sur ordinateur

1. Téléchargez ou clonez le projet et conservez la structure des dossiers.
2. Utilisez Python 3.10 ou plus récent si vous lancez les sources. Aucune bibliothèque Python externe n'est nécessaire pour l'exécution normale.
3. Lancez le script de votre plateforme. L'application ouvre un navigateur et un serveur local ; gardez la fenêtre de commande ouverte pendant son utilisation.
4. Lancez **Analyser mon appareil**, puis ouvrez les composants et le répertoire de réparation. Les valeurs absentes sont affichées comme indisponibles.
5. Pour arrêter le programme, fermez sa fenêtre de commande ou utilisez `Ctrl+C` depuis le terminal.

Les droits administrateur ne sont pas requis pour consulter le répertoire. Les actions Defender de la version Windows ont leurs propres prérequis et confirmations.

## Pour déposer un fichier compilé

Utilisez [Ajouter mes fichiers](AJOUTER_FICHIERS.md). Les dossiers `fichiers/` contiennent des indications par plateforme ; ils ne transforment pas automatiquement une archive source en application installable. Ne partagez pas de rapport personnel ni de clé privée avec les binaires.
