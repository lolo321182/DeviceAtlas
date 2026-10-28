"""Detailed but bounded Windows inventory and Defender report adapter."""
import platform
from .collectors import cim, Unavailable
from .model import metric, section
from .security import security_snapshot


def collect_windows_details(report):
    if platform.system() != "Windows": return
    s = section("inventory", "Inventaire Windows détaillé", "Informations déclarées par Windows. Les numéros de série, comptes et adresses réseau ne sont pas collectés.")
    queries = [
        ("Win32_BIOS", ["Manufacturer", "SMBIOSBIOSVersion", "ReleaseDate"], "BIOS", [("Manufacturer", "Fabricant"), ("SMBIOSBIOSVersion", "Version"), ("ReleaseDate", "Date de publication du BIOS")]),
        ("Win32_BaseBoard", ["Manufacturer", "Product", "Version"], "Carte mère", [("Manufacturer", "Fabricant"), ("Product", "Modèle"), ("Version", "Version")]),
        ("Win32_PhysicalMemory", ["Capacity", "Speed", "Manufacturer"], "Barrette mémoire", [("Capacity", "Capacité"), ("Speed", "Vitesse"), ("Manufacturer", "Fabricant")]),
        ("Win32_DiskDrive", ["Model", "Size", "MediaType", "InterfaceType"], "Disque physique", [("Model", "Modèle"), ("Size", "Capacité"), ("MediaType", "Type"), ("InterfaceType", "Interface")]),
        ("Win32_LogicalDisk", ["DeviceID", "DriveType", "Size", "FreeSpace"], "Volume", [("DeviceID", "Lecteur"), ("DriveType", "Code de type Windows"), ("Size", "Capacité"), ("FreeSpace", "Libre")]),
        ("Win32_NetworkAdapter", ["Name", "AdapterType", "PhysicalAdapter", "NetEnabled"], "Adaptateur réseau", [("Name", "Nom"), ("AdapterType", "Type"), ("PhysicalAdapter", "Physique"), ("NetEnabled", "Activé")]),
        ("Win32_QuickFixEngineering", ["HotFixID", "InstalledOn"], "Mise à jour Windows", [("HotFixID", "Référence"), ("InstalledOn", "Installation déclarée")]),
    ]
    for cls, fields, label, selected in queries:
        try:
            rows = cim(cls, fields)
            limit = 200 if cls == "Win32_QuickFixEngineering" else 32
            for i, row in enumerate(rows[:limit], 1):
                if not isinstance(row, dict): continue
                for key, friendly in selected:
                    value = row.get(key)
                    if key in ("Size", "FreeSpace", "Capacity") and value is not None:
                        try: value = int(value)
                        except (ValueError, TypeError): value = None
                    s["metrics"].append(metric(f"{cls}_{i}_{key}", f"{label} {i} · {friendly}", value,
                                               "bytes" if key in ("Size", "FreeSpace", "Capacity") else ("MHz" if key == "Speed" else ""),
                                               "Déclaré", "Windows CIM · " + cls))
            if len(rows) > limit: s["notes"].append(f"{label} : {limit} entrées affichées au maximum.")
            if not rows: s["notes"].append(f"{label} : aucune entrée déclarée.")
        except Unavailable:
            s["notes"].append(f"{label} : lecture indisponible via Windows CIM.")
    s["notes"].append("La date du BIOS est celle du micrologiciel déclaré, pas la date de fabrication de l'appareil.")
    s["notes"].append("La liste des correctifs déclarés ne prouve pas que toutes les mises à jour de sécurité sont installées.")
    report["sections"].append(s)


def collect_security(report):
    data = security_snapshot()
    report["security"] = data
    s = section("security", "Sécurité antivirus", "État et historique déclarés par Microsoft Defender; une recherche complète reste une action distincte.")
    protection = data["protection"]
    active = sum(t["active"] is True for t in data["threats"]) if data["threats_available"] else None
    s["metrics"] += [metric("admin", "Mode administrateur", data["administrator"], source="Windows / système"),
        metric("defender_enabled", "Antivirus Defender activé", protection.get("antivirus_enabled"), source="Get-MpComputerStatus"),
        metric("realtime", "Protection Defender en temps réel", protection.get("realtime_enabled"), source="Get-MpComputerStatus"),
        metric("engine_mode", "Mode Defender", protection.get("mode"), source="Get-MpComputerStatus"),
        metric("definitions", "Version des signatures", protection.get("signature_version"), source="Get-MpComputerStatus"),
        metric("definition_time", "Dernière mise à jour des signatures", protection.get("signature_updated"), source="Get-MpComputerStatus"),
        metric("fullscan_start", "Début de la dernière analyse complète", protection.get("full_scan_start"), source="Get-MpComputerStatus"),
        metric("fullscan_end", "Fin de la dernière analyse complète", protection.get("full_scan_end"), source="Get-MpComputerStatus"),
        metric("active_threats", "Menaces explicitement actives", active, source="Get-MpThreat"),
        metric("detection_count", "Détections récentes ou historiques", len(data["detections"]) if data["detections_available"] else None, source="Get-MpThreatDetection"),
        metric("excluded_paths", "Exclusions de chemins déclarées", data["policy"].get("excluded_paths_count"), source="Get-MpPreference"),
        metric("excluded_extensions", "Exclusions d'extensions déclarées", data["policy"].get("excluded_extensions_count"), source="Get-MpPreference"),
        metric("archive_disabled", "Analyse des archives désactivée", data["policy"].get("archive_scanning_disabled"), source="Get-MpPreference"),
        metric("removable_disabled", "Analyse des supports amovibles désactivée", data["policy"].get("removable_scanning_disabled"), source="Get-MpPreference"),
        metric("network_disabled", "Analyse des fichiers réseau désactivée", data["policy"].get("network_scanning_disabled"), source="Get-MpPreference"),
        metric("mapped_disabled", "Analyse des lecteurs réseau connectés désactivée", data["policy"].get("mapped_drive_scanning_disabled"), source="Get-MpPreference")]
    s["notes"].extend(data["notes"])
    report["sections"].append(s)
