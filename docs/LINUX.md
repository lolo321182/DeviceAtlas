# Linux : utiliser DeviceAtlas

La version Linux utilise Python et un navigateur local. Les lectures ont été essayées dans un conteneur Linux ; cela ne garantit pas leur fonctionnement sur chaque distribution ou matériel.

## Lancer les sources

Avec Python 3.10 ou plus récent, depuis la racine du projet :

```bash
python3 DeviceAtlas.py
```

Laissez le terminal ouvert. Pour arrêter, revenez au terminal et utilisez `Ctrl+C`. Si aucun navigateur graphique n'est disponible, l'ouverture automatique peut échouer.

Les lectures utilisent notamment `/proc` et `/sys` lorsque disponibles. La batterie peut ne pas être présente sur un PC fixe ; les capteurs et indicateurs SMART dépendent du matériel, des pilotes, de `smartctl` et des droits. Le programme ne contourne pas les autorisations.

## Debian / Ubuntu : paquet de test

Le dépôt contient `dist/DeviceAtlas_0.6.1_all.deb`, construit avec `dpkg-deb`. Les paquets antérieurs 0.5 et 0.6 restent conservés. Le paquet a été extrait et son serveur local vérifié dans un conteneur ; l'installation complète sur chaque distribution reste à tester. Depuis la racine du projet :

```bash
sudo apt install ./dist/DeviceAtlas_0.6.1_all.deb
```

Il déclare Python 3.10+ comme dépendance et ajoute une entrée DeviceAtlas au menu. La commande `deviceatlas` lance également l'application. L'usage de `sudo` installe le paquet sur le système ; il n'est pas requis pour démarrer les sources dans un dossier accessible.

## Reconstruire le paquet

Sur une distribution avec `dpkg-deb` :

```bash
python3 packaging/linux/build_deb.py
```

Les sources 0.6.2 écrivent `dist/DeviceAtlas_0.6.2_all.deb` et **refusent d'écraser** un fichier déjà présent. Pour reconstruire sans toucher à un ancien paquet, utilisez une nouvelle copie du projet. Le DEB contient les sources Python et les ressources lisibles. Il n'existe pas encore de paquet RPM ou AppImage validé dans ce projet.

Voir aussi [Ajouter mes fichiers](AJOUTER_FICHIERS.md) pour joindre un paquet à une release.
