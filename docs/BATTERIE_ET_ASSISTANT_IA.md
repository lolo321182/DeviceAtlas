# Batterie et dates — document conservé

## Recherche de batterie

Sous Windows, DeviceAtlas lit `Win32_Battery`, puis tente `BatteryStaticData`, `BatteryFullChargedCapacity`, `BatteryCycleCount` et `BatteryStatus` dans `root/wmi`. Les capacités WMI ne sont combinées que si les identifiants d'instance correspondent; ces identifiants ne sont pas conservés dans le rapport. Les capacités relatives ne sont pas étiquetées comme mWh. Un compteur de cycles à zéro est traité comme indisponible car Windows peut utiliser zéro lorsque le compteur n'est pas pris en charge. Si les capacités ou les cycles restent indisponibles, DeviceAtlas essaie `powercfg /batteryreport /xml` dans un dossier temporaire et n'en extrait qu'une liste blanche de champs; le fichier temporaire peut contenir des informations de l'appareil, puis il est supprimé avec son dossier. Lorsque le rapport XML ne précise pas le caractère relatif de la capacité, son unité est indiquée comme « unités déclarées » plutôt que supposée être en mWh. Aucun contournement des protections ou pilote tiers n'est utilisé.

`Win32_PortableBattery.ManufactureDate` ou les données WMI peuvent indiquer une date de fabrication de batterie. Une date ambiguë, future ou générique n'est pas utilisée. La date SMBIOS peut dater de la batterie d'origine, même si elle a été remplacée. La date d'installation de Windows et la date de publication du BIOS sont explicitement identifiées comme telles, et non comme la date de fabrication de l'appareil. Si la date réelle n'est pas exposée, elle reste indisponible.

L'autonomie instantanée déclarée par `Win32_Battery` est affichée uniquement en décharge et pour une valeur plausible; elle dépend de la charge actuelle et n'est pas la durée de vie de la batterie.

## Projection indicative

Le moteur compare uniquement des valeurs de capacité provenant de la même source et d'une même capacité de conception, sur des jours distincts. L'utilisateur doit confirmer la continuité d'une seule batterie ; une nouvelle période peut être ouverte sans effacer les anciens rapports. [Méthode complète, seuils de régularité et couleurs](VIEILLISSEMENT_ET_FIABILITE.md). Il faut au minimum cinq dates de mesure sur une période d'au moins 60 jours. La pente est la médiane des pentes entre paires de relevés. Une tendance trop faible, stable ou croissante, une hausse brutale susceptible de signaler un remplacement/recalibrage ou une projection au-delà de dix ans rend l'estimation indisponible. L'extrapolation indique quand la tendance linéaire atteindrait 80 % de capacité déclarée. Elle ne comporte pas de probabilité ni d'intervalle de confiance, n'a pas été validée sur une population de batteries et ne prédit pas la panne de l'appareil. Une batterie remplacée par une autre aux mêmes caractéristiques peut être impossible à distinguer sans identifiant; cette situation peut invalider la tendance.

## Évolution du projet

La section assistant IA a été retirée de l'application au profit d'un répertoire de réparation hors ligne. Le fichier source historique `atlas/assistant.py` reste présent pour préserver les fichiers existants, mais l'application ne l'importe pas et n'expose pas ses routes.

## Sources officielles

- Rapport batterie Windows : <https://learn.microsoft.com/en-us/windows-hardware/design/device-experiences/powercfg-command-line-options>
- Capacités et unités : <https://learn.microsoft.com/en-us/windows/win32/power/battery-information-str>
- Date de batterie SMBIOS : <https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-portablebattery>
