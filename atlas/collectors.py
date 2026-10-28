"""Read-only collectors. Unavailable values stay unavailable, never simulated."""
from __future__ import annotations
import json
import os
from pathlib import Path
import platform
import re
import shutil
import subprocess
import time
from .model import metric, section, ratio_percent


class Unavailable(Exception):
    pass


def command(args, timeout=8):
    try:
        # No shell, no downloaded code, no elevation; raw output is never logged.
        opts = {"creationflags": getattr(subprocess, "CREATE_NO_WINDOW", 0)} if os.name == "nt" else {}
        p = subprocess.run(args, capture_output=True, timeout=timeout, **opts)
        raw = p.stdout.decode("utf-8-sig", errors="replace").strip()
        return p.returncode, raw
    except (OSError, subprocess.TimeoutExpired):
        raise Unavailable("Commande indisponible ou délai dépassé")


def cim(cls, properties, namespace=None):
    # Class and property names are constants controlled by the application.
    if namespace not in (None, "root/wmi"): raise ValueError("Unsupported WMI namespace")
    ns = f"-Namespace {namespace} " if namespace else ""
    ps = ("$ErrorActionPreference='Stop'; [Console]::OutputEncoding=[System.Text.UTF8Encoding]::new(); "
          f"try {{ $r = @(Get-CimInstance {ns}-ClassName {cls} | Select-Object {','.join(properties)}); "
          "ConvertTo-Json -InputObject $r -Depth 5 -Compress } catch { exit 1 }")
    rc, out = command(["powershell.exe", "-NoProfile", "-NonInteractive", "-Command", ps], timeout=15)
    if rc:
        raise Unavailable("Lecture Windows CIM inaccessible")
    try:
        data = json.loads(out)
        return data if isinstance(data, list) else [data]
    except (ValueError, TypeError):
        raise Unavailable("Réponse Windows CIM illisible")


def read_text(path):
    try:
        return Path(path).read_text(encoding="utf-8").strip()
    except (OSError, UnicodeError):
        return None


def read_number(path):
    s = read_text(path)
    try:
        return int(s) if s is not None else None
    except ValueError:
        return None


def valid_pct(value):
    return value if isinstance(value, (int, float)) and not isinstance(value, bool) and 0 <= value <= 100 else None


def sysctl(name):
    rc, out = command(["sysctl", "-n", name])
    return out if rc == 0 and out else None


def collect_system(report):
    s = section("system", "Système", "Identité générale communiquée par le système.")
    system = platform.system()
    version = platform.platform()
    report["environment"] = {"platform": system, "architecture": platform.machine(), "os_version": version}
    if system == "Linux" and Path("/.dockerenv").exists():
        s["notes"].append("Application exécutée dans un conteneur : certains chiffres peuvent décrire l'hôte ou être limités par le conteneur.")
    s["metrics"] += [metric("os", "Système d'exploitation", version, source="Python / système"),
                      metric("arch", "Architecture", platform.machine() or None, source="Python / système")]
    if system == "Windows":
        try:
            rows = cim("Win32_ComputerSystem", ["Manufacturer", "Model"])
            row = rows[0] if rows else {}
            s["metrics"] += [metric("manufacturer", "Fabricant", row.get("Manufacturer"), source="Windows CIM"),
                             metric("model", "Modèle", row.get("Model"), source="Windows CIM")]
        except Unavailable:
            s["notes"].append("Le modèle de l'appareil n'est pas accessible avec les autorisations actuelles.")
        try:
            rows = cim("Win32_OperatingSystem", ["InstallDate"])
            s["metrics"].append(metric("os_install_date", "Date d'installation de Windows", rows[0].get("InstallDate") if rows else None, source="Windows CIM · Win32_OperatingSystem", note="Cette date peut correspondre à une réinstallation ou une mise à niveau; ce n'est pas la date de fabrication du PC."))
        except Unavailable:
            s["metrics"].append(metric("os_install_date", "Date d'installation de Windows", None, source="Windows CIM · Win32_OperatingSystem"))
        s["metrics"].append(metric("device_manufacture_date", "Date de fabrication de l'appareil", None, source="Non fournie", note="La date du BIOS et la date d'installation Windows ne prouvent pas la date de fabrication de l'appareil."))
    elif system == "Linux":
        s["metrics"] += [metric("manufacturer", "Fabricant", read_text("/sys/class/dmi/id/sys_vendor"), source="Linux sysfs"),
                         metric("model", "Modèle", read_text("/sys/class/dmi/id/product_name"), source="Linux sysfs")]
    elif system == "Darwin":
        s["metrics"].append(metric("model", "Identifiant du modèle", sysctl("hw.model"), source="macOS sysctl"))
    report["sections"].append(s)


def linux_cpu_usage():
    def sample():
        raw = read_text("/proc/stat")
        line = next((x for x in (raw or "").splitlines() if x.startswith("cpu ")), None)
        if not line:
            return None
        try:
            # guest/guest_nice are already included in user/nice; don't double count.
            nums = [int(x) for x in line.split()[1:9]]
            return sum(nums), nums[3] + (nums[4] if len(nums) > 4 else 0)
        except (ValueError, IndexError):
            return None
    a = sample()
    time.sleep(0.25)
    b = sample()
    if not a or not b or b[0] <= a[0]:
        return None
    return round(100 * (1 - (b[1] - a[1]) / (b[0] - a[0])), 1)


def collect_cpu_memory(report):
    cpu = section("cpu", "Processeur", "Identification et activité ponctuelle; l'usure physique interne reste inaccessible.")
    mem = section("memory", "Mémoire", "Capacité et mémoire disponible, sans test approfondi des barrettes.")
    system = platform.system()
    cpu_name = platform.processor() or None
    logical = os.cpu_count()
    cores = frequency = usage = temperature = total = available = None
    cpu_source = mem_source = "Système"
    if system == "Windows":
        cpu_source = mem_source = "Windows CIM"
        try:
            rows = cim("Win32_Processor", ["Name", "NumberOfCores", "NumberOfLogicalProcessors", "CurrentClockSpeed", "LoadPercentage"])
            row = rows[0] if rows else {}
            cpu_name = row.get("Name") or cpu_name
            cores = sum(r.get("NumberOfCores") or 0 for r in rows) or None
            logical = sum(r.get("NumberOfLogicalProcessors") or 0 for r in rows) or logical
            frequency, usage = row.get("CurrentClockSpeed"), valid_pct(row.get("LoadPercentage"))
            if len(rows) > 1:
                cpu["notes"].append("Fréquence et activité du premier processeur physique; les nombres de cœurs sont additionnés.")
        except Unavailable:
            cpu["notes"].append("Détails du processeur non accessibles via Windows CIM.")
        try:
            rows = cim("Win32_OperatingSystem", ["TotalVisibleMemorySize", "FreePhysicalMemory"])
            row = rows[0] if rows else {}
            if row.get("TotalVisibleMemorySize") is not None: total = int(row["TotalVisibleMemorySize"]) * 1024
            if row.get("FreePhysicalMemory") is not None: available = int(row["FreePhysicalMemory"]) * 1024
        except (Unavailable, ValueError, TypeError):
            mem["notes"].append("Mémoire disponible non accessible via Windows CIM.")
    elif system == "Linux":
        cpu_source = "/proc/cpuinfo et /proc/stat"
        mem_source = "/proc/meminfo"
        raw = read_text("/proc/cpuinfo") or ""
        d = {}
        for line in raw.splitlines():
            if ":" in line:
                key, val = line.split(":", 1)
                d.setdefault(key.strip(), val.strip())
        cpu_name = d.get("model name") or d.get("Hardware") or cpu_name
        try: frequency = round(float(d["cpu MHz"]))
        except (KeyError, ValueError): pass
        usage = linux_cpu_usage()
        memraw = read_text("/proc/meminfo") or ""
        for line in memraw.splitlines():
            parts = line.split()
            if len(parts) >= 2 and parts[1].isdigit():
                if parts[0] == "MemTotal:": total = int(parts[1]) * 1024
                if parts[0] == "MemAvailable:": available = int(parts[1]) * 1024
        # Only use sensors explicitly identifying themselves as CPU-related.
        for sensor in sorted(Path("/sys/class/hwmon").glob("hwmon*")):
            if (read_text(sensor / "name") or "").lower() in {"coretemp", "k10temp", "cpu_thermal"}:
                v = read_number(sensor / "temp1_input")
                if v is not None and -20000 <= v <= 150000:
                    temperature = round(v / 1000, 1)
                    break
    elif system == "Darwin":
        cpu_source = "macOS sysctl"
        try:
            cpu_name = sysctl("machdep.cpu.brand_string") or sysctl("hw.model") or cpu_name
            cores = int(sysctl("hw.physicalcpu") or 0) or None
            logical = int(sysctl("hw.logicalcpu") or 0) or logical
            total = int(sysctl("hw.memsize") or 0) or None
        except (Unavailable, ValueError): pass
        mem_source = "macOS sysctl"
    cpu["metrics"] += [metric("model", "Modèle", cpu_name, source=cpu_source),
                       metric("cores", "Cœurs physiques", cores, source=cpu_source),
                       metric("threads", "Processeurs logiques", logical, source=cpu_source),
                       metric("frequency_mhz", "Fréquence relevée", frequency, "MHz", "Mesuré", cpu_source, "Valeur ponctuelle et dépendante du système."),
                       metric("usage_pct", "Activité CPU", usage, "%", "Mesuré", cpu_source, "Instantané, ne mesure pas l'usure."),
                       metric("temperature_c", "Température CPU", temperature, "°C", "Mesuré", "Capteur matériel accessible")]
    mem["metrics"] += [metric("total_bytes", "Mémoire visible", total, "bytes", "Déclaré", mem_source),
                       metric("available_bytes", "Mémoire disponible", available, "bytes", "Déclaré", mem_source),
                       metric("used_pct", "Mémoire utilisée", round((total - available) / total * 100, 1) if total and available is not None and 0 <= available <= total else None, "%", "Calculé", mem_source)]
    report["sections"] += [cpu, mem]


def collect_battery(report):
    b = section("battery", "Batterie", "La charge actuelle et la capacité maximale sont deux indicateurs différents.")
    system = platform.system()
    charge = full = design = cycles = health = runtime_minutes = None
    source = "Système"
    charge_source = "Système"
    manufacture_date = None
    manufacture_source = "Système"
    charge_origin = "Déclaré"
    cycles_source = None
    status = "inconnu"
    status_label = "Non déterminé"
    cap_unit = ""
    single_battery = False
    if system == "Windows":
        from .battery_probe import wmi_battery_data, powercfg_battery_data, portable_battery_date
        source = "Windows CIM Win32_Battery"
        charge_source = source
        try:
            rows = cim("Win32_Battery", ["EstimatedChargeRemaining", "EstimatedRunTime", "DesignCapacity", "FullChargeCapacity", "BatteryStatus"])
            if rows:
                row = rows[0]
                single_battery = len(rows) == 1
                status, status_label = "present", "Batterie détectée"
                charge = valid_pct(row.get("EstimatedChargeRemaining"))
                runtime = row.get("EstimatedRunTime")
                if row.get("BatteryStatus") == 1 and isinstance(runtime, int) and 0 < runtime <= 2880:
                    runtime_minutes = runtime
                full, design = row.get("FullChargeCapacity"), row.get("DesignCapacity")
                cap_unit = "mWh"
                if len(rows) > 1: b["notes"].append("Seule la première batterie est affichée.")
            else: status, status_label = "absent", "Aucune batterie détectée"
        except Unavailable:
            b["notes"].append("Windows n'a pas autorisé ou fourni la lecture de batterie.")
        # Try additional legitimate native sources, matching WMI instances before
        # computing a ratio. Never mix capacities from different batteries.
        data = wmi_battery_data()
        if not data or ratio_percent(data.get("full"), data.get("design")) is None or data.get("cycles") is None:
            alternative = powercfg_battery_data()
            if alternative:
                if not data or (ratio_percent(data.get("full"), data.get("design")) is None and ratio_percent(alternative.get("full"), alternative.get("design")) is not None):
                    data = alternative
                elif (data.get("count") == 1 and alternative.get("count") == 1 and data.get("design") == alternative.get("design") and data.get("full") == alternative.get("full") and data.get("cycles") is None and alternative.get("cycles") is not None):
                    data["cycles"] = alternative["cycles"]
                    cycles_source = alternative["source"]
        if data:
            single_battery = data.get("count") == 1
            if ratio_percent(data.get("full"), data.get("design")) is not None or ratio_percent(full, design) is None:
                full, design, cap_unit, source = data["full"], data["design"], data["unit"], data["source"]
            cycles = data["cycles"]
            if cycles is not None and cycles_source is None: cycles_source = data["source"]
            if charge is None and data.get("charge_pct") is not None:
                charge, charge_source, charge_origin = data["charge_pct"], "Windows WMI BatteryStatus / capacité maximale", "Calculé"
            manufacture_date = data.get("manufacture_date")
            if manufacture_date: manufacture_source = data["source"]
            status, status_label = "present", "Batterie détectée"
            if data.get("count", 0) > 1: b["notes"].append("Plusieurs batteries détectées : les capacités affichées correspondent à la première batterie uniquement.")
        if not manufacture_date:
            manufacture_date = portable_battery_date()
            if manufacture_date:
                manufacture_source = "Windows CIM Win32_PortableBattery / SMBIOS"
                b["notes"].append("La date SMBIOS est déclarée par le fabricant et peut être ancienne si la batterie a été remplacée.")
        if ratio_percent(full, design) is None: b["notes"].append("Capacités indisponibles après les lectures Windows accessibles. Un pilote, l'appareil ou les autorisations peuvent limiter les données.")
        if status == "absent" and data is None: status_label = "Aucune batterie détectée par les sources accessibles"
    elif system == "Linux":
        source = "Linux power_supply (sysfs)"
        charge_source = source
        root = Path("/sys/class/power_supply")
        if root.is_dir():
            batteries = [p for p in sorted(root.iterdir()) if read_text(p / "type") == "Battery"]
            if batteries:
                p = batteries[0]
                single_battery = len(batteries) == 1
                raw_status = read_text(p / "status")
                status_labels = {"Charging": "En charge", "Discharging": "En décharge", "Full": "Chargée", "Not charging": "Pas en charge", "Unknown": "État inconnu"}
                status, status_label = "present", status_labels.get(raw_status, "Batterie détectée")
                charge = valid_pct(read_number(p / "capacity"))
                for prefix, unit in (("energy", "µWh"), ("charge", "µAh")):
                    full, design = read_number(p / f"{prefix}_full"), read_number(p / f"{prefix}_full_design")
                    if full is not None and design is not None:
                        cap_unit = unit
                        break
                cycles = read_number(p / "cycle_count")
                if len(batteries) > 1: b["notes"].append("Seule la première batterie est affichée.")
            else: status, status_label = "absent", "Aucune batterie détectée"
    elif system == "Darwin":
        source = "macOS pmset"
        charge_source = source
        try:
            rc, out = command(["pmset", "-g", "batt"])
            match = re.search(r"(\d{1,3})%", out) if rc == 0 else None
            if match:
                status, status_label, charge = "present", "Batterie détectée", valid_pct(int(match.group(1)))
            else:
                b["notes"].append("Aucune charge de batterie exploitable n'a été fournie par pmset.")
        except Unavailable: pass
    if full is not None and design is not None:
        health = ratio_percent(full, design)
        if health is None: b["notes"].append("Capacités incohérentes ou non exploitables : aucun pourcentage de capacité calculé.")
        elif health > 100: b["notes"].append("La capacité maximale déclarée dépasse la capacité de conception : cette valeur inhabituelle peut dépendre de la calibration ou des données du fabricant; elle n'est pas corrigée silencieusement.")
    b["status"] = "non_evalue"
    b["tracking_single_battery"] = single_battery
    b["metrics"] += [metric("presence", "Présence / état", status_label, source=source),
                     metric("charge_pct", "Charge actuelle", charge, "%", charge_origin, charge_source),
                     metric("runtime_minutes", "Autonomie restante estimée", runtime_minutes, "min", "Déclaré", "Windows CIM Win32_Battery" if system == "Windows" else source, "Estimation ponctuelle pour la charge actuelle, affichée uniquement lorsqu'elle est exploitable; ce n'est pas la durée de vie de la batterie."),
                     metric("health_pct", "Capacité maximale / conception", health, "%", "Calculé", source,
                            "Capacité maximale divisée par capacité de conception; ce n'est ni une date de panne ni l'autonomie restante."),
                     metric("full_capacity", "Capacité maximale déclarée", full, cap_unit, "Déclaré", source),
                     metric("design_capacity", "Capacité de conception", design, cap_unit, "Déclaré", source),
                     metric("cycles", "Cycles", cycles, "", "Déclaré", cycles_source or source),
                     metric("manufacture_date", "Date de fabrication de la batterie", manufacture_date, "", "Déclaré", manufacture_source, "Date déclarée; elle ne prouve pas l'âge de l'appareil.")]
    if status == "absent": b["notes"].append("Sur un ordinateur sans batterie, cette section n'est pas applicable.")
    report["sections"].append(b)


def smart_extract(data, index):
    """Extract a whitelist. Never retain serial numbers or raw SMART output."""
    smart = data.get("smart_status") or {}
    nvme = data.get("nvme_smart_health_information_log") or {}
    passed = smart.get("passed") if isinstance(smart.get("passed"), bool) else None
    warning = nvme.get("critical_warning")
    failed_attr = any(str(x.get("when_failed", "")).lower() == "now" for x in (data.get("ata_smart_attributes") or {}).get("table", []) if isinstance(x, dict))
    alert = (passed is False or (isinstance(warning, int) and warning != 0) or failed_attr)
    known = passed is not None or isinstance(warning, int) or failed_attr
    name = data.get("model_name") or data.get("model_family") or f"Disque {index}"
    result = [metric(f"smart_model_{index}", f"Disque {index}", name, source="smartctl"),
              metric(f"smart_alert_{index}", f"Alerte critique disque {index}", alert if known else None, source="smartctl / SMART / NVMe"),
              metric(f"smart_passed_{index}", f"État SMART déclaré disque {index}", passed, source="smartctl / SMART"),
              metric(f"smart_used_{index}", f"Endurance NVMe consommée disque {index}", nvme.get("percentage_used"), "%", "Déclaré", "smartctl / NVMe"),
              metric(f"smart_hours_{index}", f"Heures de fonctionnement disque {index}", (data.get("power_on_time") or {}).get("hours"), "h", "Déclaré", "smartctl"),
              metric(f"smart_temp_{index}", f"Température disque {index}", (data.get("temperature") or {}).get("current"), "°C", "Mesuré", "smartctl")]
    return result


def collect_storage(report):
    s = section("storage", "Stockage", "Espace du volume système et indicateurs SMART si accessibles.")
    try:
        root = os.environ.get("SystemDrive", "C:") + "\\" if platform.system() == "Windows" else "/"
        space = shutil.disk_usage(root)
        s["metrics"] += [metric("capacity_bytes", "Capacité du volume système", space.total, "bytes", "Mesuré", "Système de fichiers"),
                         metric("free_bytes", "Espace disponible", space.free, "bytes", "Mesuré", "Système de fichiers"),
                         metric("used_pct", "Espace utilisé", round(100 * (space.total - space.free) / space.total, 1) if space.total else None, "%", "Calculé", "Système de fichiers")]
    except OSError:
        s["notes"].append("Espace du volume système non accessible.")
    executable = shutil.which("smartctl")
    if not executable:
        s["notes"].append("SMART / NVMe : non disponible. smartctl n'est pas installé ou accessible dans le PATH; certaines lectures nécessitent des autorisations supplémentaires.")
    else:
        try:
            _, raw = command([executable, "--scan-open", "-j"], timeout=8)
            discovered = json.loads(raw).get("devices", [])
            processed = 0
            for dev in discovered[:4]:
                name, dtype = dev.get("name", ""), dev.get("type", "")
                # Paths come from smartctl, not user input; limit flags and avoid arbitrary paths.
                if not (name.startswith("/dev/") or re.fullmatch(r"\\\\\.\\PhysicalDrive\d+", name, re.IGNORECASE)):
                    continue
                if dtype and not re.fullmatch(r"[A-Za-z0-9_,+.-]+", dtype):
                    continue
                args = [executable, "-a", "-j"] + (["-d", dtype] if dtype else []) + [name]
                try:
                    _, out = command(args, timeout=8)
                    data = json.loads(out)
                    if not any(k in data for k in ("smart_status", "nvme_smart_health_information_log", "ata_smart_attributes")):
                        continue
                    processed += 1
                    s["metrics"] += smart_extract(data, processed)
                except (Unavailable, ValueError, TypeError):
                    continue
            if not processed:
                s["notes"].append("Aucun indicateur SMART exploitable : périphérique non compatible ou lecture non autorisée.")
            if len(discovered) > 4: s["notes"].append("Lecture limitée aux quatre premiers disques détectés.")
        except (Unavailable, ValueError, TypeError):
            s["notes"].append("Lecture SMART indisponible ou délai dépassé; aucune élévation automatique n'a été effectuée.")
    s["notes"].append("L'espace libre n'est pas un indicateur de santé physique. Un SMART normal ne garantit pas l'absence de panne.")
    report["sections"].append(s)


def collect_gpu(report):
    g = section("gpu", "Carte graphique", "Identification si le système expose les informations.")
    system = platform.system()
    if system == "Windows":
        try:
            rows = cim("Win32_VideoController", ["Name", "DriverVersion"])
            for i, row in enumerate(rows, 1):
                g["metrics"] += [metric(f"model_{i}", f"Carte {i}", row.get("Name"), source="Windows CIM"),
                                  metric(f"driver_{i}", f"Pilote carte {i}", row.get("DriverVersion"), source="Windows CIM")]
        except Unavailable: g["notes"].append("Carte graphique non accessible via Windows CIM.")
    elif system == "Linux":
        cards = [p for p in sorted(Path("/sys/class/drm").glob("card*")) if re.fullmatch(r"card\d+", p.name)]
        for i, path in enumerate(cards, 1):
            vendor, device = read_text(path / "device/vendor"), read_text(path / "device/device")
            if vendor or device:
                g["metrics"].append(metric(f"pci_{i}", f"Identifiants PCI carte {i}", f"{vendor or '?'} / {device or '?'}", source="Linux sysfs"))
    if not g["metrics"]: g["notes"].append("Identification GPU indisponible dans cet environnement.")
    g["notes"].append("Température, charge, stabilité et usure du GPU : non évaluées.")
    report["sections"].append(g)
