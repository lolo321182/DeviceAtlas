"""The portable data model and conservative interpretation rules."""
from datetime import datetime, timezone
import math
from . import __version__


def metric(key, label, value, unit="", origin="Déclaré", source="Système", note=""):
    return {"key": key, "label": label, "value": value, "unit": unit,
            "origin": origin, "source": source, "note": note,
            "status": "indisponible" if value is None or value == "" else "disponible"}


def section(key, title, description):
    return {"key": key, "title": title, "description": description, "metrics": [],
            "notes": [], "status": "non_evalue"}


def create_report():
    return {
        "schema_version": 1, "app_version": __version__,
        "scanned_at": datetime.now(timezone.utc).isoformat(),
        "environment": {}, "sections": [], "findings": [],
        "lifetime": {
            "status": "indisponible",
            "message": "Estimation de durée de vie indisponible : les données accessibles ne permettent pas de calculer une durée restante fiable.",
            "reason": "Aucun modèle de durée de vie validé sur des données comparables n'est inclus. Une mesure ponctuelle ne prédit pas une date de panne.",
        },
        "limitations": [
            "L'usure interne du processeur et la date de panne ne sont pas directement mesurées.",
            "Un indicateur absent ne signifie pas qu'un composant est en bonne santé.",
            "Le diagnostic n'est pas un test complet de RAM, de disque ou de stabilité.",
            "L'accès aux capteurs dépend du matériel, du système et des autorisations.",
            "Les relevés constituent un instantané et ne garantissent pas l'absence de panne.",
            "Microsoft Defender respecte ses exclusions et ses paramètres; il ne peut garantir que tous les fichiers ou toutes les menaces ont été examinés.",
        ],
    }


def ratio_percent(full, design, full_unit=None, design_unit=None):
    """Same-unit capacity ratio only; reject implausible sensor values."""
    if isinstance(full, bool) or isinstance(design, bool):
        return None
    if not isinstance(full, (float, int)) or not isinstance(design, (float, int)):
        return None
    if not math.isfinite(full) or not math.isfinite(design):
        return None
    if (full_unit is not None or design_unit is not None) and (not full_unit or full_unit != design_unit):
        return None
    if design <= 0 or full <= 0:
        return None
    ratio = 100.0 * full / design
    return round(ratio, 1) if 0 < ratio <= 120 else None


def interpret(report):
    """Rules are observations, not a validated risk or lifetime model."""
    for item in report["sections"]:
        values = {m["key"]: m["value"] for m in item["metrics"]}
        if item["key"] == "battery":
            health = values.get("health_pct")
            if isinstance(health, (int, float)) and health < 80:
                item["status"] = "surveiller"
                report["findings"].append({"severity": "surveiller", "title": "Capacité de batterie à surveiller",
                    "detail": f"La capacité maximale déclarée représente environ {health:g} % de la capacité de conception. Le seuil indicatif de 80 % n'est pas une prédiction de panne; comparez l'autonomie réelle et les recommandations du fabricant."})
        if item["key"] == "storage":
            if any(m["key"].startswith("smart_alert_") and m["value"] is True for m in item["metrics"]):
                item["status"] = "critique"
                report["findings"].append({"severity": "critique", "title": "Alerte SMART ou NVMe signalée",
                    "detail": "Un indicateur de stockage a signalé une anomalie critique. Sauvegardez vos données et faites vérifier le disque. Un état SMART favorable ne garantit jamais l'absence de panne."})
        if item["key"] == "security":
            count = values.get("active_threats")
            if isinstance(count, int) and not isinstance(count, bool) and count > 0:
                item["status"] = "critique"
                report["findings"].append({"severity": "critique", "title": "Menace active signalée par Microsoft Defender",
                    "detail": f"Defender signale {count} menace(s) actives. Consultez la section Sécurité pour vérifier les détails et les options de traitement."})
            if values.get("defender_enabled") is False:
                report["findings"].append({"severity": "surveiller", "title": "Antivirus Microsoft Defender non actif",
                    "detail": "Defender indique que son antivirus n'est pas actif. Un autre antivirus peut assurer la protection; vérifiez dans Sécurité Windows."})
    return report
