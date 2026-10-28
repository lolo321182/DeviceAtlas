"""Conservative, explainable battery-capacity extrapolation; never failure prediction."""
from datetime import date, timedelta
from statistics import median
import math
from .model import ratio_percent

THRESHOLD = 80.0
MIN_DAYS = 60
MIN_SAMPLES = 5


def _section(report):
    return next((s for s in report.get("sections", []) if s.get("key") == "battery"), {})


def _metrics(report):
    return {m.get("key"): m for m in _section(report).get("metrics", [])}


def _day(value):
    try: return date.fromisoformat(str(value)[:10])
    except (ValueError, TypeError): return None


def _comparable_values(report):
    m = _metrics(report)
    health, full, design = (m.get(k, {}) for k in ("health_pct", "full_capacity", "design_capacity"))
    unit = full.get("unit")
    if not unit or not full.get("source") or full.get("source") != design.get("source") or health.get("source") != full.get("source"):
        return None
    ratio = ratio_percent(full.get("value"), design.get("value"), unit, design.get("unit"))
    recorded = health.get("value")
    if ratio is None or isinstance(recorded, bool) or not isinstance(recorded, (int, float)) or not math.isfinite(recorded) or abs(ratio - recorded) > 0.2:
        return None
    return {"health": ratio, "unit": unit, "design": design.get("value"), "source": full.get("source")}


def project_battery(report, history, history_enabled):
    result = {
        "status": "indisponible", "threshold_pct": THRESHOLD, "samples": 0, "span_days": 0,
        "projected_date": None, "annual_change_pct": None,
        "message": "Projection indisponible : historique de batterie insuffisant.",
        "confidence": {"level": "unavailable", "label": "Fiabilité indisponible", "reason": "Aucune projection exploitable."},
        "method": "Médiane des pentes entre relevés comparables (Theil–Sen); extrapolation linéaire indicative, sans modèle probabiliste validé.",
        "limitations": "La capacité évolue de façon variable. Une batterie remplacée, recalibrée ou très sollicitée peut rendre la projection invalide; le seuil de 80 % n'est pas une date de panne.",
    }
    now = _comparable_values(report)
    if not now:
        result["message"] = "Projection indisponible : capacités manquantes, incohérentes ou exprimées dans des unités incompatibles."
        return result
    h = now["health"]
    if h <= THRESHOLD:
        result.update({"status": "seuil_atteint", "message": "La capacité déclarée est déjà égale ou inférieure au seuil indicatif de 80 %. Cela ne signifie pas que la batterie est en panne.",
                       "confidence": {"level": "observed", "label": "Seuil observé", "reason": "Il s'agit de la mesure actuelle, sans projection."}})
        return result
    if not history_enabled:
        result["message"] = "Activez l'historique local pour suivre la batterie dans le temps; aucune date ne peut être déduite d'une seule mesure."
        return result
    if report.get("battery_continuity_confirmed") is not True:
        result["message"] = "Projection indisponible : confirmez dans Historique que les relevés concernent la même batterie."
        return result
    period = report.get("battery_tracking_period")
    if not period or _section(report).get("tracking_single_battery") is not True:
        result["message"] = "Projection indisponible : la période suivie ou l'identification d'une seule batterie n'est pas suffisamment claire."
        return result
    current_day = _day(report.get("scanned_at"))
    if not current_day:
        result["message"] = "Projection indisponible : date du relevé actuel inconnue."
        return result
    samples = {}
    for entry in sorted(history, key=lambda item: str(item.get("scanned_at", ""))) + [report]:
        when = _day(entry.get("scanned_at"))
        values = _comparable_values(entry)
        if not when or when > current_day or entry.get("battery_tracking_period") != period or _section(entry).get("tracking_single_battery") is not True or not values:
            continue
        if any(values[k] != now[k] for k in ("source", "unit", "design")):
            continue
        samples[when] = float(values["health"])
    points = sorted(samples.items())
    # A pronounced upward discontinuity can be a replacement or recalibration.
    # Only use the subsequent period, without modifying or deleting history.
    period_start = 0
    for i in range(1, len(points)):
        if points[i][1] > min(v for _, v in points[period_start:i]) + 5:
            period_start = i
    points = points[period_start:]
    result["samples"] = len(points)
    if len(points) > 1: result["span_days"] = (points[-1][0] - points[0][0]).days
    if len(points) < MIN_SAMPLES or result["span_days"] < MIN_DAYS:
        result["message"] = f"Projection indisponible : {len(points)} jour(s) de mesure comparable sur {result['span_days']} jour(s); il faut au moins {MIN_SAMPLES} jours de mesure répartis sur {MIN_DAYS} jours dans la même période de batterie."
        return result
    slopes = [(v2-v1)/(d2-d1).days for i, (d1, v1) in enumerate(points) for d2, v2 in points[i+1:]]
    per_day = median(slopes)
    result["annual_change_pct"] = round(per_day * 365.25, 2)
    if per_day >= -0.5 / 365.25:
        result["message"] = "Projection indisponible : la tendance observée est stable, en hausse ou trop faible pour être extrapolée utilement."
        return result
    start = points[0][0]
    intercept = median(v - per_day * (d-start).days for d, v in points)
    residuals = [abs(v - (intercept + per_day * (d-start).days)) for d, v in points]
    observed_drop = abs(per_day * result["span_days"])
    positive_fraction = sum(s > 0 for s in slopes) / len(slopes)
    if (median(residuals) > max(0.8, observed_drop * 0.25) or
            max(residuals) > max(3.0, observed_drop * 0.8) or positive_fraction > 0.35):
        result["message"] = "Projection indisponible : les mesures sont trop irrégulières ou contradictoires pour une extrapolation compréhensible."
        return result
    days = (h - THRESHOLD) / -per_day
    if not 0 <= days <= 3652:
        result["message"] = "Projection indisponible : l'extrapolation dépasserait dix ans et serait trop incertaine."
        return result
    target = current_day + timedelta(days=round(days))
    # This is a transparent data-quality heuristic, not a validated probability.
    moderate = len(points) >= 12 and result["span_days"] >= 365 and median(residuals) <= 0.5 and days <= 2 * result["span_days"]
    confidence = {
        "level": "moderate" if moderate else "low",
        "label": "Fiabilité des données : modérée" if moderate else "Fiabilité des données : faible",
        "reason": "Indice qualitatif fondé sur la durée, le nombre et la régularité des relevés ainsi que l'horizon extrapolé; ce n'est ni une probabilité, ni une validation du modèle, ni une garantie. La continuité de la batterie dépend aussi de votre déclaration."
    }
    result.update({"status": "projection_indicative", "projected_date": target.isoformat(), "confidence": confidence,
                   "message": f"Si la tendance passée se maintenait, la capacité pourrait atteindre 80 % vers {target.isoformat()}. Ce n'est pas une date de panne."})
    return result
