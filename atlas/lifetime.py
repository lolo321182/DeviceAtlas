"""Plain, source-backed observations; no global device-health score."""
import json
from datetime import date
from pathlib import Path

WARNING = "Aucune date de panne ne peut être garantie. Les résultats dépendent des données accessibles et des limites de chaque appareil."


def _metric(report, section, key):
    s = next((x for x in report.get("sections", []) if x.get("key") == section), {})
    m = next((x for x in s.get("metrics", []) if x.get("key") == key), None)
    if not m:
        return {"value": None, "unit": "", "source": "Non accessible", "status": "indisponible", "captured_at": report.get("scanned_at")}
    return {"value": m.get("value"), "unit": m.get("unit", ""), "source": m.get("source", "Système"),
            "status": "indisponible" if m.get("value") is None else "disponible", "captured_at": report.get("scanned_at"), "note": m.get("note", "")}


def component_reference(component_type, model, manufacturer=None, operating_system=None):
    """Exact, documented matches only; an empty catalogue means unknown."""
    try:
        database = json.loads(Path(__file__).with_name("component_sources.json").read_text(encoding="utf-8"))
        if not component_type or not model: return None
        return next((entry for entry in database.get("components", []) if entry.get("type") == component_type and entry.get("model") == model and str(entry.get("source", "")).startswith("https://") and entry.get("verified_at") and (manufacturer is None or entry.get("manufacturer") == manufacturer) and (operating_system is None or entry.get("operating_system") == operating_system)), None)
    except (OSError, ValueError, TypeError): return None


def summarize_lifetime(report):
    sections = report.get("sections", [])
    storage = next((s for s in sections if s.get("key") == "storage"), {})
    smart = [{"label": m.get("label"), "value": m.get("value"), "unit": m.get("unit", ""), "source": m.get("source"), "captured_at": report.get("scanned_at"), "status": "disponible" if m.get("value") is not None else "indisponible"}
             for m in storage.get("metrics", []) if str(m.get("key", "")).startswith(("smart_alert_", "smart_passed_", "smart_used_", "smart_hours_"))]
    health = _metric(report, "battery", "health_pct")
    manufacturer = _metric(report, "system", "manufacturer")["value"]
    model = _metric(report, "system", "model")["value"]
    operating_system = _metric(report, "system", "os")["value"]
    reference = component_reference("device", model, manufacturer, operating_system) if manufacturer and operating_system else None
    support_end = None
    if reference and manufacturer and operating_system and reference.get("manufacturer") == manufacturer and reference.get("operating_system") == operating_system:
        try:
            support_end = date.fromisoformat(reference.get("support_end_date", "")).isoformat()
            date.fromisoformat(reference["verified_at"])
        except (ValueError, TypeError, KeyError): support_end = None
    return {
        "warning": WARNING,
        "captured_at": report.get("scanned_at"),
        "hardware": {"status": "indisponible", "message": report.get("lifetime", {}).get("message"), "limit": "L'usure microscopique du processeur et une date de panne ne sont pas mesurées."},
        "battery": {"charge": _metric(report, "battery", "charge_pct"), "maximum_capacity": health,
                    "cycles": _metric(report, "battery", "cycles"), "projection": report.get("battery_projection"),
                    "note": "La charge actuelle n'est pas la capacité maximale. Une batterie peut être remplaçable."},
        "storage": {"indicators": smart, "status": "disponible" if any(x["value"] is not None for x in smart) else "indisponible",
                    "note": "Une endurance NVMe consommée ou un état SMART ne donne pas de date de panne."},
        "software": {"status": "disponible" if support_end else "indisponible", "support_end_date": support_end,
                     "source": reference["source"] if support_end else "Aucune référence officielle applicable à ce modèle et cette version dans la base locale.",
                     "verified_at": reference["verified_at"] if support_end else None,
                     "note": "La fin du support logiciel ne signifie pas la fin du fonctionnement matériel."},
        "age": {"status": "indisponible", "value": None, "source": "Date de fabrication ou d'achat non communiquée", "note": "La date du BIOS ou d'installation du système n'est pas l'âge de l'appareil."},
        "cpu": {"usage": _metric(report, "cpu", "usage_pct"), "temperature": _metric(report, "cpu", "temperature_c"),
                "note": "Ces valeurs ponctuelles ne prouvent pas une usure ni une durée de vie restante. Aucune tendance thermique n'est calculée ici."},
        "economics": {"status": "indisponible", "note": "Les prix, la valeur et la disponibilité des pièces ne sont pas devinés."},
        "repair": ("Comparez l'autonomie réelle et consultez le fabricant ou un réparateur pour le remplacement de la batterie." if isinstance(health.get("value"), (int, float)) and health["value"] <= 80 else "Consultez le répertoire de réparation selon le symptôme; aucune réparation n'est déduite d'une donnée manquante."),
    }
