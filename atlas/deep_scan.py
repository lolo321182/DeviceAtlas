"""Optional read-only Windows inventory using only the current user's rights."""
import json
import platform

from .collectors import Unavailable, cim, command
from .model import metric, section


# Fixed command: no paths, scripts, or arguments are accepted from the client.
DISK_QUERY = r"""$ErrorActionPreference='Stop'; [Console]::OutputEncoding=[System.Text.UTF8Encoding]::new();
try { $r = @(Get-PhysicalDisk | Select-Object FriendlyName,@{Name='MediaType';Expression={[string]$_.MediaType}},@{Name='HealthStatus';Expression={[string]$_.HealthStatus}},@{Name='OperationalStatus';Expression={($_.OperationalStatus | ForEach-Object { [string]$_ }) -join ', '}},Size);
  ConvertTo-Json -InputObject $r -Depth 5 -Compress } catch { exit 1 }"""


def physical_disks():
    code, output = command(["powershell.exe", "-NoProfile", "-NonInteractive", "-Command", DISK_QUERY], timeout=20)
    if code:
        raise Unavailable("État des disques non accessible")
    try:
        rows = json.loads(output)
    except (TypeError, ValueError):
        raise Unavailable("Réponse disque illisible")
    if not isinstance(rows, list):
        raise Unavailable("Réponse disque inattendue")
    return rows


def collect_deep_windows(report):
    s = section("deep_windows", "Diagnostic matériel approfondi Windows", "Lecture facultative des erreurs de périphériques et de l'état des disques déclarés. Les noms de périphériques peuvent identifier le matériel.")
    s["notes"].append("Lecture seule avec les droits actuels. Aucun contournement, aucune modification des protections et aucune garantie de détection des pannes ou logiciels malveillants.")
    if platform.system() != "Windows":
        s["notes"].append("Ce module complémentaire n'est actuellement disponible que sur Windows.")
        report["sections"].append(s)
        return
    try:
        rows = cim("Win32_PnPEntity", ["Name", "Status", "ConfigManagerErrorCode"])
        errors = [row for row in rows if isinstance(row, dict) and isinstance(row.get("ConfigManagerErrorCode"), int)
                  and not isinstance(row.get("ConfigManagerErrorCode"), bool) and row["ConfigManagerErrorCode"] != 0]
        s["metrics"].append(metric("pnp_error_count", "Périphériques signalant un code d'erreur", len(errors), source="Windows CIM · Win32_PnPEntity"))
        for i, row in enumerate(errors[:100], 1):
            # Select only explicit fields; no PnP instance IDs or serial numbers.
            s["metrics"].append(metric(f"pnp_{i}_name", f"Périphérique en erreur {i} · nom", row.get("Name"), source="Windows CIM"))
            s["metrics"].append(metric(f"pnp_{i}_code", f"Périphérique en erreur {i} · code Windows", row.get("ConfigManagerErrorCode"), source="Windows CIM"))
            s["metrics"].append(metric(f"pnp_{i}_status", f"Périphérique en erreur {i} · état déclaré", row.get("Status"), source="Windows CIM"))
        if len(errors) > 100:
            s["notes"].append("Seuls les 100 premiers périphériques en erreur sont détaillés.")
    except Unavailable:
        s["metrics"].append(metric("pnp_error_count", "Périphériques signalant un code d'erreur", None, source="Windows CIM · Win32_PnPEntity"))
        s["notes"].append("Lecture des périphériques indisponible avec ces droits ou sur ce système.")
    try:
        disks = physical_disks()
        s["metrics"].append(metric("physical_disk_count", "Disques visibles par Windows", len(disks), source="Get-PhysicalDisk"))
        for i, row in enumerate(disks[:32], 1):
            if not isinstance(row, dict):
                continue
            for key, label in (("FriendlyName", "Nom"), ("MediaType", "Type déclaré"), ("HealthStatus", "État de santé déclaré"), ("OperationalStatus", "État opérationnel"), ("Size", "Capacité")):
                value = row.get(key)
                if isinstance(value, list): value = ", ".join(str(x) for x in value)
                if isinstance(value, dict): value = None
                s["metrics"].append(metric(f"disk_{i}_{key}", f"Disque {i} · {label}", value, "bytes" if key == "Size" else "", source="Get-PhysicalDisk"))
        if len(disks) > 32:
            s["notes"].append("Seuls les 32 premiers disques sont détaillés.")
        s["notes"].append("L'état déclaré peut être incomplet ; un état favorable ne garantit pas qu'un disque est sain.")
    except Unavailable:
        s["metrics"].append(metric("physical_disk_count", "Disques visibles par Windows", None, source="Get-PhysicalDisk"))
        s["notes"].append("État des disques indisponible avec ces droits ou ce pilote.")
    report["sections"].append(s)
