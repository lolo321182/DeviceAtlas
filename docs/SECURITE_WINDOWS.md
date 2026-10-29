# Analyse de sécurité Windows

## Ce qui est effectivement exécuté

La lecture de l'appareil appelle, si accessibles, `Get-MpComputerStatus`, `Get-MpPreference`, `Get-MpThreat` et `Get-MpThreatDetection`. Les résultats sont sélectionnés par liste blanche; les noms d'utilisateur, chemins des ressources et exclusions complètes ne sont pas conservés. Les listes de menaces et de détections sont chacune limitées à 1000 entrées. Une exception ou une absence d'accès produit une valeur indisponible, et non un résultat favorable.

L'état `IsActive` du rapport `Get-MpThreat` est distinct de l'historique de `Get-MpThreatDetection`. Les statuts historiques proviennent du champ `ThreatStatusID` documenté par Microsoft. Une détection en quarantaine n'est pas présentée automatiquement comme une infection active. Les alertes concernent seulement les menaces explicitement actives et les états de protection effectivement déclarés.

En mode administrateur Windows, la case permettant de lancer une analyse complète est proposée et précochée sur l'accueil. Après un clic et une confirmation native, l'application exécute `Start-MpScan -ScanType FullScan` dans un processus PowerShell séparé, avec une commande constante et sans argument libre. L'interface ne présente pas de pourcentage inventé. Le retour sans erreur de la commande est signalé comme tel; l'utilisateur doit actualiser le rapport et vérifier la fin de l'analyse dans Sécurité Windows. La fermeture de l'interface ne garantit pas l'annulation de l'analyse.

Le rapport Defender est actualisé à l'ouverture de l'onglet de sécurité ou avec « Actualiser le rapport », sans lancer une nouvelle analyse du matériel. Une ancienne détection, une menace déjà en quarantaine et une menace active sont distinctes.

Le bouton de traitement fonctionne également lorsque DeviceAtlas n'est pas lancé en administrateur. Après confirmation native, Windows demande alors l'autorisation administrateur (UAC). Si elle est accordée, le processus élevé exécute la commande fixe `Remove-MpThreat`; si elle est refusée, aucun traitement n'est lancé. Si DeviceAtlas est déjà élevé, la même commande est exécutée directement. L'accès au bouton ne dépend pas d'un ancien rapport ou de la lecture de la liste des menaces : Defender détermine lui-même les menaces actives à traiter. La commande s'applique à **toutes les menaces actives** connues de Defender, peut modifier des fichiers et n'est pas une action ciblée sur un seul programme. Son retour sans erreur ne garantit pas qu'un fichier particulier a été supprimé ni que chaque détection a été résolue. Le rapport est actualisé après l'action; vérifiez également l'historique de protection de Sécurité Windows.

## Limites de couverture

L'application ne fait pas son propre balayage de chaque fichier et ne contourne aucun mécanisme Windows. Le moteur Defender applique ses politiques, exclusions et limites : chemins exclus, supports amovibles ou réseaux selon les paramètres, archives selon la configuration, fichiers protégés ou chiffrés, etc. Il ne peut garantir l'absence de tout logiciel malveillant. La version actuelle ne modifie pas ces paramètres, ne les désactive pas et ne met pas les signatures à jour automatiquement. Elle ne prend pas en charge les antivirus tiers ni les plateformes mobiles.

Une analyse complète peut durer plusieurs heures, voire davantage selon la quantité de données. Selon la configuration Defender, des éléments détectés peuvent être traités automatiquement pendant l'analyse, même sans utiliser le bouton de traitement.

## Validation nécessaire sur matériel réel

L'absence de chemins dans le rapport, les confirmations, le refus UAC et les résultats de commande sont testés avec des réponses simulées. Cette modification n'a pas été exécutée sur Windows; tester sur un PC Windows 10/11 de test, puis avec plusieurs configurations Defender et un logiciel antivirus tiers. Une confirmation ne doit pas être interprétée comme un résultat de scan réussi. Pour valider les détections en toute sécurité, utiliser uniquement des fichiers de test antivirus fournis et documentés par l'éditeur de l'antivirus; ne jamais installer un vrai malware.

## Références officielles

- État du moteur : <https://learn.microsoft.com/en-us/powershell/module/defender/get-mpcomputerstatus>
- Analyse complète : <https://learn.microsoft.com/en-us/powershell/module/defender/start-mpscan>
- Menaces et détections : <https://learn.microsoft.com/en-us/powershell/module/defender/get-mpthreat> ; <https://learn.microsoft.com/en-us/powershell/module/defender/get-mpthreatdetection>
- Statuts des détections : <https://learn.microsoft.com/en-us/previous-versions/windows/desktop/defender/msft-mpthreatdetection>
- Traitement de toutes les menaces actives : <https://learn.microsoft.com/en-us/powershell/module/defender/remove-mpthreat>
- Portée et exclusions : <https://learn.microsoft.com/en-us/defender-endpoint/mdav-scan-best-practices>
