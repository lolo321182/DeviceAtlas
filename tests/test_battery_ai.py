import json
import unittest
import tempfile
import threading
from datetime import date, timedelta
from pathlib import Path
from unittest.mock import patch
from urllib.error import HTTPError
from urllib.request import Request, urlopen
from atlas import assistant
from atlas.battery_probe import parse_battery_xml, valid_manufacture_date, wmi_battery_data
from atlas.collectors import collect_battery, Unavailable
from atlas.model import create_report, metric, section
from atlas.projection import project_battery
from atlas.server import AtlasServer
from atlas.store import HistoryStore


def battery_report(day, health, design=50000, source="Test battery"):
    report=create_report()
    report["scanned_at"]=day.isoformat()+"T12:00:00Z"
    s=section("battery","Batterie","")
    s["tracking_single_battery"]=True
    s["metrics"]=[metric("health_pct","Capacité",health,"%","Calculé",source),
                  metric("full_capacity","Pleine charge",design*health/100,"mWh","Déclaré",source),
                  metric("design_capacity","Conception",design,"mWh","Déclaré",source)]
    report["sections"].append(s)
    report["battery_tracking_period"]="test-period"
    report["battery_continuity_confirmed"]=True
    return report


class BatteryProbeTests(unittest.TestCase):
    def test_xml_extracts_only_battery_data_without_serial(self):
        xml=b'''<BatteryReport xmlns="urn:test"><Batteries><Battery><SerialNumber>SECRET42</SerialNumber><DesignCapacity>50000</DesignCapacity><FullChargeCapacity>40000</FullChargeCapacity><CycleCount>320</CycleCount></Battery></Batteries></BatteryReport>'''
        data=parse_battery_xml(xml)
        self.assertEqual((data["design"],data["full"],data["cycles"]),(50000,40000,320))
        self.assertNotIn("SECRET42",json.dumps(data))
        self.assertEqual(data["unit"],"unités déclarées")

    def test_wmi_does_not_mix_capacities_between_batteries(self):
        def cim(cls, props, namespace=None):
            return {"BatteryStaticData":[{"InstanceName":"A","DesignedCapacity":50000,"Capabilities":0}],
                    "BatteryFullChargedCapacity":[{"InstanceName":"B","FullChargedCapacity":45000}],
                    "BatteryCycleCount":[],"BatteryStatus":[]}[cls]
        with patch("atlas.battery_probe.cim",side_effect=cim): data=wmi_battery_data()
        self.assertEqual(data["design"],50000)
        self.assertIsNone(data["full"])
        self.assertNotIn("InstanceName",json.dumps(data))

    def test_wmi_matching_relative_units_and_charge(self):
        def cim(cls, props, namespace=None):
            return {"BatteryStaticData":[{"InstanceName":"A","DesignedCapacity":100,"Capabilities":0x40000000,"ManufactureDate":"20230101"}],
                    "BatteryFullChargedCapacity":[{"InstanceName":"A","FullChargedCapacity":80}],
                    "BatteryCycleCount":[{"InstanceName":"A","CycleCount":0}],
                    "BatteryStatus":[{"InstanceName":"A","RemainingCapacity":40}]}[cls]
        with patch("atlas.battery_probe.cim",side_effect=cim): data=wmi_battery_data()
        self.assertEqual(data["unit"],"unités relatives")
        self.assertEqual(data["charge_pct"],50)
        self.assertIsNone(data["cycles"])
        self.assertEqual(data["manufacture_date"],"2023-01-01")

    def test_manufacture_date_rejects_ambiguous_or_placeholder(self):
        self.assertEqual(valid_manufacture_date("2022-02-17"),"2022-02-17")
        self.assertIsNone(valid_manufacture_date("**************"))
        self.assertIsNone(valid_manufacture_date("02/03/2022"))
        self.assertIsNone(valid_manufacture_date("2200-01-01"))

    def test_windows_fallback_can_detect_battery_when_basic_source_fails(self):
        info={"design":50000,"full":40000,"cycles":200,"unit":"mWh","source":"Windows powercfg /batteryreport","count":1,"manufacture_date":None}
        r=create_report()
        with patch("atlas.collectors.platform.system",return_value="Windows"), patch("atlas.collectors.cim",side_effect=Unavailable()), patch("atlas.battery_probe.wmi_battery_data",return_value=None), patch("atlas.battery_probe.powercfg_battery_data",return_value=info), patch("atlas.battery_probe.portable_battery_date",return_value=None):
            collect_battery(r)
        values={m["key"]:m["value"] for m in r["sections"][0]["metrics"]}
        self.assertEqual(values["health_pct"],80)
        self.assertEqual(values["presence"],"Batterie détectée")


class BatteryProjectionTests(unittest.TestCase):
    def test_requires_consent_and_sufficient_history(self):
        r=battery_report(date(2026,6,1),95)
        self.assertEqual(project_battery(r,[],False)["status"],"indisponible")
        prior=[battery_report(date(2026,5,1),96)]
        self.assertEqual(project_battery(r,prior,True)["status"],"indisponible")

    def test_projects_only_a_long_term_comparable_decline(self):
        first=date(2025,1,1)
        rows=[battery_report(first+timedelta(days=i*30),99-i*2) for i in range(5)]
        p=project_battery(rows[-1],rows[:-1],True)
        self.assertEqual(p["status"],"projection_indicative")
        self.assertEqual(p["samples"],5)
        self.assertGreater(date.fromisoformat(p["projected_date"]),date(2025,5,1))
        self.assertIn("pas une date de panne",p["message"])

    def test_changed_design_and_flat_history_do_not_produce_prediction(self):
        first=date(2025,1,1)
        rows=[battery_report(first+timedelta(days=i*30),95,design=50000 if i==4 else 60000) for i in range(5)]
        self.assertEqual(project_battery(rows[-1],rows[:-1],True)["status"],"indisponible")
        flat=[battery_report(first+timedelta(days=i*30),95) for i in range(5)]
        self.assertEqual(project_battery(flat[-1],flat[:-1],True)["status"],"indisponible")

    def test_replaced_battery_period_and_unequal_units(self):
        first=date(2025,1,1)
        rows=[battery_report(first+timedelta(days=i*30),99-i*2) for i in range(5)]
        rows[-1]["battery_tracking_period"]="new-period"
        self.assertEqual(project_battery(rows[-1],rows[:-1],True)["status"],"indisponible")
        rows[-1]["battery_tracking_period"]="test-period"
        rows[-1]["sections"][0]["metrics"][1]["unit"]="µAh"
        self.assertEqual(project_battery(rows[-1],rows[:-1],True)["status"],"indisponible")

    def test_short_span_irregular_and_threshold(self):
        first=date(2025,1,1)
        short=[battery_report(first+timedelta(days=i*10),99-i) for i in range(5)]
        self.assertEqual(project_battery(short[-1],short[:-1],True)["status"],"indisponible")
        jagged=[battery_report(first+timedelta(days=i*30),v) for i,v in enumerate([99,88,98,87,96])]
        self.assertEqual(project_battery(jagged[-1],jagged[:-1],True)["status"],"indisponible")
        threshold=battery_report(first,79)
        p=project_battery(threshold,[],False)
        self.assertEqual(p["status"],"seuil_atteint")
        self.assertIsNone(p["projected_date"])
        self.assertIn("pas",p["message"])

    def test_single_battery_and_qualitative_confidence(self):
        first=date(2025,1,1)
        rows=[battery_report(first+timedelta(days=i*30),99-i) for i in range(5)]
        p=project_battery(rows[-1],rows[:-1],True)
        self.assertEqual(p["confidence"]["level"],"low")
        self.assertIn("probabilité",p["confidence"]["reason"])
        rows[-1]["sections"][0]["tracking_single_battery"]=False
        self.assertEqual(project_battery(rows[-1],rows[:-1],True)["status"],"indisponible")

    def test_automatic_history_retention_does_not_delete_old_scans(self):
        with tempfile.TemporaryDirectory() as tmp:
            store=HistoryStore(Path(tmp)/"history.sqlite3")
            store.set_enabled(True)
            report=battery_report(date(2025,1,1),95)
            for _ in range(501): store.save(report)
            import sqlite3
            with sqlite3.connect(store.path) as db:
                self.assertEqual(db.execute("SELECT COUNT(*) FROM scans").fetchone()[0],501)
            old=store.battery_period();new=store.battery_period(reset=True)
            self.assertNotEqual(old,new)
            with sqlite3.connect(store.path) as db:
                self.assertEqual(db.execute("SELECT COUNT(*) FROM scans").fetchone()[0],501)


class AssistantTests(unittest.TestCase):
    def test_remote_requires_explicit_consent_before_network(self):
        payload={"provider":"openai","model":"gpt-6-astra","question":"Batterie ?","api_key":"not-a-real-key"}
        with patch("atlas.assistant._fetch_json") as fetch:
            with self.assertRaises(assistant.AssistantError): assistant.answer(payload)
        fetch.assert_not_called()

    def test_local_provider_uses_local_endpoint_and_real_response(self):
        payload={"provider":"ollama","model":"my-local-model","question":"Pourquoi ça chauffe ?","history":[],"include_report":False}
        with patch("atlas.assistant._fetch_json",return_value={"message":{"content":"Voici les vérifications."}}) as fetch:
            result=assistant.answer(payload)
        self.assertEqual(result["answer"],"Voici les vérifications.")
        self.assertEqual(fetch.call_args.args[0],"http://127.0.0.1:11434/api/chat")
        self.assertEqual(fetch.call_args.args[1]["stream"],False)

    def test_cloud_model_rejected_for_local_provider(self):
        with self.assertRaises(assistant.AssistantError): assistant.answer({"provider":"ollama","model":"some-model:cloud","question":"Bonjour"})

    def test_remote_uses_official_api_and_does_not_include_key_in_body(self):
        payload={"provider":"openai","model":"gpt-6-astra","question":"Batterie ?","api_key":"not-a-real-key","consent_remote":True}
        response={"output":[{"type":"reasoning"},{"type":"message","content":[{"type":"output_text","text":"Vérifiez les mesures."}]}]}
        with patch("atlas.assistant._fetch_json",return_value=response) as fetch:
            result=assistant.answer(payload)
        url,body,headers=fetch.call_args.args[:3]
        self.assertEqual(url,"https://api.openai.com/v1/responses")
        self.assertEqual(result["answer"],"Vérifiez les mesures.")
        self.assertNotIn("not-a-real-key",json.dumps(body))
        self.assertEqual(headers["Authorization"],"Bearer not-a-real-key")
        self.assertFalse(body["store"])

    def test_report_summary_excludes_paths_serial_and_unselected_metrics(self):
        report=battery_report(date(2026,1,1),90)
        report["sections"][0]["metrics"].append(metric("serial","Série","TOP_SECRET"))
        report["security"]={"path":"C:\\Users\\Private\\Secret"}
        summary=json.dumps(assistant.report_summary(report))
        self.assertNotIn("TOP_SECRET",summary)
        self.assertNotIn("Private",summary)
        self.assertIn("Capacit",summary)

    def test_report_share_needs_a_completed_report(self):
        with patch("atlas.assistant._fetch_json") as fetch:
            with self.assertRaises(assistant.AssistantError): assistant.answer({"provider":"ollama","model":"a","question":"?","include_report":True})
        fetch.assert_not_called()

    def test_http_assistant_is_no_longer_available(self):
        with tempfile.TemporaryDirectory() as tmp:
            server=AtlasServer(store=HistoryStore(Path(tmp)/"history.sqlite3"))
            thread=threading.Thread(target=server.serve_forever,daemon=True);thread.start()
            base=f"http://127.0.0.1:{server.server_address[1]}"
            payload={"provider":"openai","model":"gpt-6-astra","question":"Ma batterie chauffe","api_key":"not-a-real-key","consent_remote":True}
            def request():
                return Request(base+"/api/assistant/ask",data=json.dumps(payload).encode(),method="POST",headers={"Content-Type":"application/json","X-DeviceAtlas-Token":server.token,"Origin":base})
            try:
                with patch("atlas.assistant._fetch_json",return_value={"output":[{"type":"message","content":[{"type":"output_text","text":"Réponse de test"}]}]}) as fetch:
                    with self.assertRaises(HTTPError) as err: urlopen(request(),timeout=5)
                    self.assertEqual(err.exception.code,404)
                    fetch.assert_not_called()
            finally:
                server.shutdown();server.server_close();thread.join()


if __name__=="__main__": unittest.main()
