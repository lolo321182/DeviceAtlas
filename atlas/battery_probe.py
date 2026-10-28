"""Optional Windows battery sources; no identifiers leave this module."""
from datetime import date
from pathlib import Path
import tempfile
import xml.etree.ElementTree as ET
from .model import ratio_percent
from .collectors import command, cim, Unavailable


def valid_manufacture_date(value):
    if not isinstance(value, str): return None
    text = value.strip()
    # Accept unambiguous ISO dates or a WMI date with an eight-digit date prefix.
    try:
        if len(text) >= 10 and text[4] == "-" and text[7] == "-":
            parsed = date.fromisoformat(text[:10])
        elif len(text) >= 8 and text[:8].isdigit():
            parsed = date(int(text[:4]), int(text[4:6]), int(text[6:8]))
        else: return None
        return parsed.isoformat() if 1990 <= parsed.year <= date.today().year and parsed <= date.today() else None
    except ValueError: return None


def valid_cycle(value):
    # Windows can return zero for a counter that is not supported.
    return value if isinstance(value, int) and not isinstance(value, bool) and 0 < value < 1_000_000 else None


def wmi_battery_data():
    try:
        static = cim("BatteryStaticData", ["InstanceName", "DesignedCapacity", "Capabilities", "ManufactureDate"], namespace="root/wmi")
        try: full = cim("BatteryFullChargedCapacity", ["InstanceName", "FullChargedCapacity"], namespace="root/wmi")
        except Unavailable: full = []
        try: cycles = cim("BatteryCycleCount", ["InstanceName", "CycleCount"], namespace="root/wmi")
        except Unavailable: cycles = []
        try: statuses = cim("BatteryStatus", ["InstanceName", "RemainingCapacity"], namespace="root/wmi")
        except Unavailable: statuses = []
    except Unavailable: return None
    if not static or not isinstance(static[0], dict): return None
    item = static[0]
    ident = item.get("InstanceName")
    if not isinstance(ident, str) or not ident: ident = None
    matched = next((x for x in full if ident and isinstance(x, dict) and x.get("InstanceName") == ident), None)
    d, f = item.get("DesignedCapacity"), matched.get("FullChargedCapacity") if matched else None
    counter = next((x.get("CycleCount") for x in cycles if ident and isinstance(x, dict) and x.get("InstanceName") == ident), None)
    remaining = next((x.get("RemainingCapacity") for x in statuses if ident and isinstance(x, dict) and x.get("InstanceName") == ident), None)
    charge = round(100 * remaining / f, 1) if isinstance(remaining, int) and isinstance(f, int) and f > 0 and 0 <= remaining <= f else None
    flags = item.get("Capabilities")
    unit = "unités relatives" if isinstance(flags, int) and flags & 0x40000000 else ("mWh" if isinstance(flags, int) else "unités déclarées")
    return {"design": d, "full": f, "cycles": valid_cycle(counter), "unit": unit, "charge_pct": charge,
            "manufacture_date": valid_manufacture_date(item.get("ManufactureDate")),
            "source": "Windows WMI BatteryStaticData / BatteryFullChargedCapacity", "count": len(static)}


def parse_battery_xml(data):
    if len(data) > 16 * 1024 * 1024: return None
    try: root = ET.fromstring(data)
    except ET.ParseError: return None
    # Battery report may use XML namespaces; inspect the installed-batteries
    # container only, not unrelated historical entries.
    containers = [e for e in root.iter() if e.tag.rsplit("}", 1)[-1] == "Batteries"]
    batteries = [e for container in containers for e in container if e.tag.rsplit("}", 1)[-1] == "Battery"]
    if not batteries: return None
    def text_value(element, wanted):
        return next(((x.text or "").strip() for x in element if x.tag.rsplit("}", 1)[-1] == wanted), "")
    def num(value):
        try: return int(value)
        except (TypeError, ValueError): return None
    item = batteries[0]
    d, f = num(text_value(item,"DesignCapacity")), num(text_value(item,"FullChargeCapacity"))
    return {"design": d, "full": f, "cycles": valid_cycle(num(text_value(item,"CycleCount"))),
            "unit": "unités déclarées", "manufacture_date": valid_manufacture_date(text_value(item,"ManufactureDate")),
            "source": "Windows powercfg /batteryreport", "count": len(batteries)}


def powercfg_battery_data():
    try:
        # The report can contain private system history. It is held in a unique
        # temporary directory and deleted with that directory after extraction.
        with tempfile.TemporaryDirectory(prefix="deviceatlas-battery-") as folder:
            path = Path(folder) / "report.xml"
            rc, _ = command(["powercfg.exe", "/batteryreport", "/output", str(path), "/xml"], timeout=45)
            if rc or not path.is_file() or path.stat().st_size > 16 * 1024 * 1024: return None
            return parse_battery_xml(path.read_bytes())
    except (Unavailable, OSError): return None


def portable_battery_date():
    try:
        rows = cim("Win32_PortableBattery", ["ManufactureDate"])
        # SMBIOS battery dates can be stale after replacement and may not match
        # when there are multiple entries, so accept a single entry only.
        if len(rows) == 1: return valid_manufacture_date(rows[0].get("ManufactureDate"))
    except Unavailable: pass
    return None
