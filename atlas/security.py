"""Microsoft Defender integration; fixed commands, local consent, no hand-written malware engine."""
from __future__ import annotations
import copy
import ctypes
from datetime import datetime, timezone
import json
import platform
import subprocess
import threading
from .collectors import command, Unavailable


def is_windows():
    return platform.system() == "Windows"


def elevated():
    if not is_windows(): return False
    try: return bool(ctypes.windll.shell32.IsUserAnAdmin())
    except (AttributeError, OSError): return False


def native_confirmation(title, message):
    """Require an actual Windows dialog in addition to the authenticated local API."""
    if not is_windows(): return False
    try:
        # YES/NO, warning icon, default NO, bring to foreground.
        flags = 0x00000004 | 0x00000030 | 0x00000100 | 0x00010000 | 0x00040000
        return ctypes.windll.user32.MessageBoxW(None, message, title, flags) == 6
    except (AttributeError, OSError): return False


def powershell_json(expression, timeout=20):
    # Expressions are constants in this module and never contain user input.
    script = ("$ErrorActionPreference='Stop';[Console]::OutputEncoding=[System.Text.UTF8Encoding]::new();"
              "try { $result = " + expression + "; ConvertTo-Json -InputObject $result -Depth 6 -Compress } catch { exit 1 }")
    rc, raw = command(["powershell.exe", "-NoProfile", "-NonInteractive", "-Command", script], timeout=timeout)
    if rc != 0: raise Unavailable("Microsoft Defender ne répond pas")
    try: return json.loads(raw)
    except (TypeError, ValueError): raise Unavailable("Réponse Microsoft Defender indisponible")


STATUS_NAMES = {0: "Inconnu", 1: "Détectée", 2: "Nettoyée", 3: "En quarantaine", 4: "Supprimée",
                5: "Autorisée", 6: "Bloquée", 101: "Échec du nettoyage", 102: "Échec de la quarantaine",
                103: "Échec de la suppression", 104: "Échec de l'autorisation", 105: "Abandonnée", 107: "Échec du blocage"}
SEVERITY_NAMES = {0: "Inconnue", 1: "Faible", 2: "Modérée", 3: "Élevée", 4: "Grave", 5: "Inconnue"}


def listify(value):
    return value if isinstance(value, list) else ([] if value is None else [value])


def flag(value):
    return value if isinstance(value, bool) else None


def utc_now():
    return datetime.now(timezone.utc).isoformat()


def security_snapshot():
    """Collect only a safe whitelist; affected file paths and user names are excluded."""
    snapshot = {"platform": platform.system(), "administrator": elevated(), "collected_at": utc_now(),
                "defender_available": False, "protection": {}, "policy": {},
                "threats_available": False, "detections_available": False,
                "threats": [], "detections": [], "notes": []}
    if not is_windows():
        snapshot["notes"].append("L'intégration antivirus Microsoft Defender est disponible uniquement sous Windows dans cette version.")
        return snapshot
    try:
        status = powershell_json("(Get-MpComputerStatus | Select-Object AntivirusEnabled,RealTimeProtectionEnabled,AMServiceEnabled,AMRunningMode,AntivirusSignatureVersion,AntivirusSignatureLastUpdated,FullScanStartTime,FullScanEndTime)")
        if not isinstance(status, dict): raise Unavailable("État absent")
        snapshot["defender_available"] = True
        snapshot["protection"] = {"antivirus_enabled": flag(status.get("AntivirusEnabled")),
            "realtime_enabled": flag(status.get("RealTimeProtectionEnabled")),
            "service_enabled": flag(status.get("AMServiceEnabled")),
            "mode": status.get("AMRunningMode"), "signature_version": status.get("AntivirusSignatureVersion"),
            "signature_updated": status.get("AntivirusSignatureLastUpdated"),
            "full_scan_start": status.get("FullScanStartTime"), "full_scan_end": status.get("FullScanEndTime")}
    except Unavailable:
        snapshot["notes"].append("État de Microsoft Defender non accessible. Un autre antivirus peut être utilisé; l'absence de lecture n'indique pas que l'ordinateur est protégé.")
    try:
        items = listify(powershell_json("@(Get-MpThreat | Select-Object -First 1000 ThreatID,ThreatName,IsActive,SeverityID,Resources)"))
        snapshot["threats_available"] = True
        for item in items:
            if not isinstance(item, dict): continue
            sev = item.get("SeverityID")
            snapshot["threats"].append({"threat_id": item.get("ThreatID"), "name": item.get("ThreatName") or "Nom non communiqué",
                "active": flag(item.get("IsActive")), "severity": SEVERITY_NAMES.get(sev, "Inconnue"),
                "resource_count": len(listify(item["Resources"])) if item.get("Resources") is not None else None})
        if len(items) == 1000: snapshot["notes"].append("La liste des menaces est limitée aux 1000 premières entrées.")
    except Unavailable:
        snapshot["notes"].append("La liste des menaces connues n'a pas pu être lue. Vérifiez les autorisations et l'état de Defender.")
    try:
        items = listify(powershell_json("@(Get-MpThreatDetection | Select-Object -First 1000 ThreatID,ThreatStatusID,ActionSuccess,InitialDetectionTime,LastThreatStatusChangeTime,Resources)"))
        snapshot["detections_available"] = True
        for item in items:
            if not isinstance(item, dict): continue
            code = item.get("ThreatStatusID")
            snapshot["detections"].append({"threat_id": item.get("ThreatID"), "status_code": code,
                "status": STATUS_NAMES.get(code, "Non communiqué"), "action_success": flag(item.get("ActionSuccess")),
                "detected_at": item.get("InitialDetectionTime"), "changed_at": item.get("LastThreatStatusChangeTime"),
                "resource_count": len(listify(item["Resources"])) if item.get("Resources") is not None else None})
        if len(items) == 1000: snapshot["notes"].append("L'historique des détections est limité aux 1000 premières entrées.")
    except Unavailable:
        snapshot["notes"].append("L'historique des détections Defender n'a pas pu être lu.")
    try:
        preferences = powershell_json("(Get-MpPreference | Select-Object DisableArchiveScanning,DisableRemovableDriveScanning,DisableScanningNetworkFiles,DisableScanningMappedNetworkDrivesForFullScan,ExclusionPath,ExclusionExtension)")
        if isinstance(preferences, dict):
            snapshot["policy"] = {"archive_scanning_disabled": flag(preferences.get("DisableArchiveScanning")),
                "removable_scanning_disabled": flag(preferences.get("DisableRemovableDriveScanning")),
                "network_scanning_disabled": flag(preferences.get("DisableScanningNetworkFiles")),
                "mapped_drive_scanning_disabled": flag(preferences.get("DisableScanningMappedNetworkDrivesForFullScan")),
                "excluded_paths_count": len(listify(preferences.get("ExclusionPath"))) if "ExclusionPath" in preferences else None,
                "excluded_extensions_count": len(listify(preferences.get("ExclusionExtension"))) if "ExclusionExtension" in preferences else None}
    except Unavailable:
        snapshot["notes"].append("Paramètres et exclusions Defender non accessibles.")
    snapshot["notes"].append("Une analyse complète suit les exclusions et paramètres de Defender : elle ne garantit pas l'inspection de chaque fichier ni la détection de toutes les menaces.")
    snapshot["notes"].append("Les chemins des ressources affectées ne sont pas enregistrés dans le rapport; consultez Sécurité Windows pour leurs détails.")
    return snapshot


class SecurityManager:
    """Full scan and all-threat remediation with isolated consent and no forged success."""
    def __init__(self):
        self.lock = threading.RLock()
        self.state = {"platform": platform.system(), "administrator": elevated(), "job": "idle", "kind": None,
                      "message": "Aucune action antivirus demandée.", "last_result": None, "finished_at": None}

    def snapshot(self):
        with self.lock: return copy.deepcopy(self.state)

    def start(self, kind):
        if kind not in ("fullscan", "remediate"): return False, "Action inconnue."
        if not is_windows(): return False, "Cette action nécessite Windows et Microsoft Defender."
        if not elevated(): return False, "Relancez DeviceAtlas en tant qu'administrateur pour cette action."
        with self.lock:
            if self.state["job"] in ("confirming", "running"): return False, "Une action antivirus est déjà en cours."
            self.state.update({"job": "confirming", "kind": kind, "message": "En attente de confirmation dans la fenêtre Windows.", "last_result": None, "finished_at": None})
        threading.Thread(target=self._run, args=(kind,), daemon=True).start()
        return True, "Une confirmation Windows est demandée."

    def _run(self, kind):
        try:
            if kind == "fullscan":
                title = "DeviceAtlas — Analyse complète Defender"
                message = ("Démarrer une analyse complète avec Microsoft Defender ?\n\n"
                    "Elle peut durer plusieurs heures. Les exclusions et paramètres Defender restent applicables. "
                    "Defender peut mettre en quarantaine ou traiter automatiquement des fichiers selon ses réglages.\n\n"
                    "Voulez-vous continuer ?")
            else:
                title = "DeviceAtlas — Traitement des menaces actives"
                message = ("Demander à Microsoft Defender de traiter TOUTES les menaces actives qu'il connaît ?\n\n"
                    "Des fichiers ou programmes peuvent être mis en quarantaine ou supprimés. "
                    "Cette action concerne toutes les menaces actives, pas uniquement celle sélectionnée.\n\n"
                    "Voulez-vous continuer ?")
            if not native_confirmation(title, message):
                self._finish("cancelled", "Action annulée par l'utilisateur.")
                return
            if kind == "remediate":
                info = security_snapshot()
                if not info["threats_available"]:
                    self._finish("error", "Menaces actives impossibles à vérifier; aucune commande de traitement n'a été lancée.")
                    return
                if not any(t["active"] is True for t in info["threats"]):
                    self._finish("error", "Aucune menace explicitement active n'a été signalée par Defender; aucune commande de traitement n'a été lancée.")
                    return
            with self.lock: self.state.update({"job": "running", "message": "Commande Defender en cours; aucun pourcentage fiable n'est disponible."})
            ps = ("$ErrorActionPreference='Stop';try { " +
                  ("Start-MpScan -ScanType FullScan" if kind == "fullscan" else "Remove-MpThreat") +
                  " -ErrorAction Stop; exit 0 } catch { exit 1 }")
            flags = getattr(subprocess, "CREATE_NO_WINDOW", 0) if is_windows() else 0
            proc = subprocess.Popen(["powershell.exe", "-NoProfile", "-NonInteractive", "-Command", ps],
                                    stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, creationflags=flags)
            rc = proc.wait()  # Can take hours. Never claim cancellation by killing the UI.
            if rc:
                self._finish("error", "La commande Defender a échoué ou a été interrompue. Consultez Sécurité Windows pour les détails.")
            elif kind == "fullscan":
                self._finish("complete", "La commande d'analyse complète est revenue sans erreur. Actualisez le rapport et vérifiez la fin de l'analyse dans Sécurité Windows.")
            else:
                self._finish("complete", "La commande de traitement est revenue sans erreur. Actualisez le rapport et vérifiez le résultat de chaque menace dans Sécurité Windows.")
        except Exception:
            self._finish("error", "Action Defender indisponible ou interrompue; consultez Sécurité Windows.")

    def _finish(self, status, message):
        with self.lock:
            self.state.update({"job": status, "last_result": status, "message": message, "finished_at": utc_now()})
