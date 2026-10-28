import math
import tempfile
import unittest
from datetime import date, timedelta
from pathlib import Path
from unittest.mock import patch
from atlas.lifetime import summarize_lifetime, component_reference, WARNING
from atlas.model import create_report, metric, section, ratio_percent
from atlas.projection import project_battery
from atlas.store import HistoryStore


def report_at(day, health, period='local-test'):
    report=create_report(); report['scanned_at']=day.isoformat()+'T12:00:00Z'
    report['battery_tracking_period']=period;report['battery_continuity_confirmed']=True
    s=section('battery','Batterie','');s['tracking_single_battery']=True
    s['metrics']=[metric('health_pct','Capacité',health,'%','Calculé','Test'),metric('design_capacity','Conception',10000,'mWh','Déclaré','Test'),metric('full_capacity','Pleine charge',health*100,'mWh','Déclaré','Test')]
    report['sections'].append(s);return report


class LifetimeTests(unittest.TestCase):
    def test_ratio_checks_units_and_nonfinite_numbers(self):
        self.assertEqual(ratio_percent(40000,50000,'mWh','mWh'),80)
        self.assertIsNone(ratio_percent(40000,50000,'mWh','µAh'))
        self.assertIsNone(ratio_percent(float('nan'),50000,'mWh','mWh'))
        self.assertIsNone(ratio_percent(40000,None,'mWh','mWh'))
        self.assertIsNone(ratio_percent(0,50000,'mWh','mWh'))

    def test_very_short_span_requires_more_than_five_readings(self):
        start=date(2025,1,1);rows=[report_at(start+timedelta(days=10*i),99-i) for i in range(5)]
        p=project_battery(rows[-1],rows[:-1],True)
        self.assertEqual(p['status'],'indisponible');self.assertEqual(p['confidence']['level'],'unavailable')

    def test_declared_same_battery_and_weak_moderate_heuristics(self):
        start=date(2025,1,1);rows=[report_at(start+timedelta(days=30*i),99-i) for i in range(15)]
        rows[-1]['battery_continuity_confirmed']=False
        self.assertIn('confirmez',project_battery(rows[-1],rows[:-1],True)['message'])
        rows[-1]['battery_continuity_confirmed']=True
        p=project_battery(rows[-1],rows[:-1],True)
        self.assertEqual(p['confidence']['level'],'moderate')
        self.assertIn('probabilité',p['confidence']['reason'])
        rows[-1]['battery_tracking_period']='new-battery'
        self.assertEqual(project_battery(rows[-1],rows[:-1],True)['status'],'indisponible')

    def test_real_missing_values_remain_unknown_and_source_is_preserved(self):
        r=create_report();s=section('battery','Batterie','');s['metrics']=[metric('charge_pct','Charge',70,'%','Mesuré','Test')];r['sections'].append(s)
        review=summarize_lifetime(r)
        self.assertEqual(review['battery']['charge']['value'],70)
        self.assertEqual(review['battery']['charge']['source'],'Test')
        self.assertIsNone(review['battery']['maximum_capacity']['value'])
        self.assertEqual(review['battery']['maximum_capacity']['status'],'indisponible')
        self.assertEqual(review['storage']['status'],'indisponible')
        self.assertIsNone(review['age']['value']);self.assertIn(WARNING,review['warning'])
        self.assertIsNone(component_reference('cpu','Modèle inconnu'))

    def test_single_temperature_does_not_imply_processor_wear(self):
        r=create_report();s=section('cpu','CPU','');s['metrics']=[metric('temperature_c','Température',98,'°C','Mesuré','Test')];r['sections'].append(s)
        review=summarize_lifetime(r)
        self.assertEqual(review['cpu']['temperature']['value'],98)
        self.assertIn('ne prouvent pas',review['cpu']['note'])
        self.assertEqual(review['hardware']['status'],'indisponible')

    def test_support_date_requires_a_matching_model_manufacturer_and_os(self):
        r=create_report();s=section('system','Système','')
        s['metrics']=[metric('manufacturer','Fabricant','Exemple'),metric('model','Modèle','A'),metric('os','Système','OS 1')];r['sections'].append(s)
        entry={'type':'device','model':'A','manufacturer':'Exemple','operating_system':'OS 1','support_end_date':'2030-01-01','source':'https://example.org/official','verified_at':'2026-10-28'}
        with patch('atlas.lifetime.component_reference',return_value=entry):
            self.assertEqual(summarize_lifetime(r)['software']['support_end_date'],'2030-01-01')
            entry['operating_system']='OS 2'
            self.assertIsNone(summarize_lifetime(r)['software']['support_end_date'])

    def test_history_confirmation_resets_without_deleting(self):
        with tempfile.TemporaryDirectory() as tmp:
            store=HistoryStore(Path(tmp)/'history.sqlite3');self.assertFalse(store.battery_continuity())
            store.set_enabled(True);old=store.battery_period();self.assertFalse(store.battery_continuity())
            self.assertTrue(store.battery_continuity(confirm=True));store.save(report_at(date(2025,1,1),90))
            self.assertNotEqual(store.battery_period(reset=True),old)
            self.assertFalse(store.battery_continuity());self.assertEqual(len(store.list()),1)

if __name__=='__main__':unittest.main()
