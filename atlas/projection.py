"""Conservative, non-probabilistic battery trend extrapolation."""
from datetime import date, timedelta
from statistics import median

THRESHOLD = 80.0
MIN_DAYS = 60
MIN_SAMPLES = 5


def _metrics(report):
    item = next((s for s in report.get("sections", []) if s.get("key") == "battery"), {})
    return {m.get("key"): m for m in item.get("metrics", [])}


def _day(value):
    try: return date.fromisoformat(str(value)[:10])
    except (ValueError, TypeError): return None


def project_battery(report, history, history_enabled):
    result = {"status": "indisponible", "threshold_pct": THRESHOLD, "samples": 0, "span_days": 0,
              "projected_date": None, "annual_change_pct": None,
              "message": "Projection indisponible : historique de batterie insuffisant.",
              "method": "Médiane des pentes entre relevés comparables, sans modèle probabiliste validé.",
              "limitations": "La capacité évolue de façon variable. Une batterie remplacée, recalibrée ou très sollicitée peut rendre la projection invalide; le seuil de 80 % n'est pas une date de panne."}
    now = _metrics(report)
    h = now.get("health_pct", {}).get("value")
    design = now.get("design_capacity", {})
    if not isinstance(h, (float, int)) or isinstance(h, bool) or not 0 < h <= 120:
        result["message"] = "Projection indisponible : capacité maximale ou capacité de conception non accessible."
        return result
    if h <= THRESHOLD:
        result.update({"status": "seuil_atteint", "message": "La capacité déclarée est déjà égale ou inférieure au seuil indicatif de 80 %. Cela ne signifie pas que la batterie est en panne."})
        return result
    source = now.get("health_pct", {}).get("source")
    design_value, unit = design.get("value"), design.get("unit")
    if not history_enabled:
        result["message"] = "Activez l'historique local pour suivre la batterie dans le temps; aucune date ne peut être déduite d'une seule mesure."
        return result
    if not source or not unit or not isinstance(design_value, (int,float)) or design_value <= 0:
        result["message"] = "Projection indisponible : les mesures ne permettent pas de comparer correctement la batterie dans le temps."
        return result
    samples = {}
    current_day = _day(report.get("scanned_at"))
    for entry in sorted(history, key=lambda item: str(item.get("scanned_at", ""))) + [report]:
        m = _metrics(entry)
        value = m.get("health_pct", {}).get("value")
        dc = m.get("design_capacity", {})
        when = _day(entry.get("scanned_at"))
        if not when or (current_day and when > current_day) or not isinstance(value, (int,float)) or isinstance(value,bool) or not 0 < value <= 120: continue
        if m.get("health_pct", {}).get("source") != source or dc.get("unit") != unit or dc.get("value") != design_value: continue
        # One reading per day, using the current report when there are duplicates.
        samples[when] = float(value)
    points = sorted(samples.items())
    result["samples"] = len(points)
    if len(points) > 1: result["span_days"] = (points[-1][0] - points[0][0]).days
    if len(points) < MIN_SAMPLES or result["span_days"] < MIN_DAYS:
        result["message"] = f"Projection indisponible : {len(points)} jour(s) de mesure comparable sur {result['span_days']} jour(s); il faut au moins {MIN_SAMPLES} jours de mesure répartis sur {MIN_DAYS} jours."
        return result
    if points[-1][1] > min(v for _,v in points[:-1]) + 5:
        result["message"] = "Projection indisponible : une forte hausse de capacité suggère un changement ou un recalibrage; poursuivez le suivi."
        return result
    slopes = [(v2-v1)/(d2-d1).days for i,(d1,v1) in enumerate(points) for d2,v2 in points[i+1:] if d2>d1]
    if not slopes: return result
    per_day = median(slopes)
    result["annual_change_pct"] = round(per_day * 365.25, 2)
    if per_day >= -0.5 / 365.25:
        result["message"] = "Projection indisponible : la tendance observée est stable, en hausse ou trop faible pour être extrapolée utilement."
        return result
    days = (h - THRESHOLD) / -per_day
    if not 0 <= days <= 3652:
        result["message"] = "Projection indisponible : l'extrapolation dépasserait dix ans et serait trop incertaine."
        return result
    if not current_day: return result
    target = current_day + timedelta(days=round(days))
    result.update({"status": "projection_indicative", "projected_date": target.isoformat(),
                   "message": f"Si la tendance passée se maintenait, la capacité pourrait atteindre 80 % vers {target.isoformat()}. Ce n'est pas une date de panne."})
    return result
