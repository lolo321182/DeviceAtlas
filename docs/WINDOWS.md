# Windows : démarrer, analyser et construire l'EXE

## Prérequis

- Windows 10 ou 11 pour la cible principale du projet.
- Python 3.10 ou plus récent pour les sources et la compilation. L'exécutable construit par PyInstaller embarque Python.
- Un navigateur local. Aucun compte n'est nécessaire pour le diagnostic.
- Pour les actions antivirus, Microsoft Defender doit être disponible et les autorisations demandées par l'application doivent être accordées.

La version bureau a des tests automatisés sous Linux et des tests Windows simulés. Un EXE 0.6.1 non signé incluant les conditions a été compilé sur [GitHub Actions](https://github.com/lolo321182/DeviceAtlas/actions/runs/40727726802). Son démarrage et son comportement doivent encore être vérifiés sur des PC Windows réels.

Un [EXE 0.6.2 non signé](https://github.com/lolo321182/DeviceAtlas/actions/runs/40777735577) a aussi été compilé avec le diagnostic approfondi ; son comportement reste à vérifier sur un PC réel.

## Lancer les sources

1. Installez [Python pour Windows](https://www.python.org/downloads/windows/) en conservant le lanceur `py`.
2. Décompressez ou clonez le projet, puis ouvrez le dossier contenant `DeviceAtlas.py`.
3. Double-cliquez sur `Demarrer_DeviceAtlas.bat`. Laissez la fenêtre noire ouverte et utilisez l'interface qui s'ouvre dans le navigateur.
4. Fermez la fenêtre de commande pour arrêter DeviceAtlas.

Depuis PowerShell, dans ce dossier :

```powershell
py -3 DeviceAtlas.py
```

Le projet ouvre un serveur sur `127.0.0.1` avec un port et un jeton de session. Le lien complet ne doit pas être partagé.

## Mode administrateur et antivirus

Pour l'analyse complète Defender, faites un clic droit sur `Demarrer_DeviceAtlas_ADMIN.bat`, puis **Exécuter en tant qu'administrateur**. Sur la page principale, l'option d'analyse complète peut être décochée et une confirmation distincte est demandée avant le lancement. Pour traiter les menaces, il est aussi possible de démarrer normalement : après confirmation, Windows demande une autorisation administrateur pour cette action.

L'option **diagnostic matériel approfondi Windows** est distincte de Defender et décochée par défaut. Après confirmation, elle ajoute les codes d'erreur de périphériques et les états de disques déclarés. Les droits déjà accordés à DeviceAtlas sont utilisés, sans élévation automatique ni contournement. Certains éléments peuvent être absents. Les noms des périphériques peuvent apparaître dans le rapport : relisez-le avant partage.

Pour compiler dans un nouveau dossier sans écraser un ancien EXE, suivez les [commandes complètes](COMMANDES_TOUS_APPAREILS.md). Le script historique ci-dessous peut utiliser le même chemin `dist/DeviceAtlas.exe` à chaque exécution.

La section Sécurité distingue les **menaces actives** des **anciennes détections**. Le bouton de traitement demande une confirmation et appelle Microsoft Defender pour **toutes** les menaces actives qu'il connaît ; Defender peut mettre en quarantaine ou supprimer des fichiers selon son comportement. Actualisez ensuite le rapport et vérifiez l'historique dans Sécurité Windows. Le programme n'est pas son propre antivirus et n'analyse pas avec des antivirus tiers.

L'analyse complète n'assure pas l'accès à chaque fichier : exclusions, archives, droits, données chiffrées et politiques du système peuvent limiter l'analyse. Une absence de détection ne garantit pas l'absence de menace. Voir [Sécurité Windows](SECURITE_WINDOWS.md).

## Construire l'EXE localement

Dans PowerShell, placez-vous **à la racine du projet**, c'est-à-dire le dossier contenant `requirements-build.txt`, puis :

```powershell
py -3 -m pip install -r requirements-build.txt
.\Creer_EXE_Windows.bat
```

Attendez le message de réussite et, si demandé, appuyez sur une touche. Le résultat attendu est `dist\DeviceAtlas.exe`. La compilation télécharge PyInstaller et ses dépendances ; l'application ne nécessite pas Internet pour son répertoire.

Un avertissement disant que `pyinstaller.exe` n'est pas dans `PATH` n'empêche pas le script de fonctionner : il lance PyInstaller avec `py -3 -m PyInstaller`. Si la compilation échoue, conservez l'erreur complète ; ne considérez pas un ancien EXE comme une nouvelle compilation réussie.

L'EXE produit est une version de test non signée. Testez son démarrage et ses fonctions sur le PC cible avant de le distribuer. Pour l'ajouter à GitHub, voir [Ajouter mes fichiers](AJOUTER_FICHIERS.md).

## Résultats et limites

- Une capacité de batterie ou un compteur absent ne peut pas être forcé si le système ne le communique pas.
- La date d'installation de Windows et la date du BIOS ne sont pas la date de fabrication du PC.
- Une projection de batterie nécessite l'historique volontaire et suffisamment de mesures comparables. Elle ne prédit pas le jour où l'appareil tombera en panne.
- Les boutons d'export sauvegardent les rapports demandés ; relisez-les avant de les partager.
- L'application ne cherche pas des menaces dans absolument tous les espaces accessibles à Windows et ne peut pas garantir l'absence de malware.
