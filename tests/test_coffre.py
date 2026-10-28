import contextlib
import io
import os
from pathlib import Path
import subprocess
import tempfile
import unittest
from unittest.mock import patch
from protection import coffre

PASSWORD = "Test-fixture-only-12345"


class CoffreTests(unittest.TestCase):
    def test_password_must_be_long_confirmed_and_ascii(self):
        with patch('protection.coffre.getpass.getpass', side_effect=['court','court']):
            with self.assertRaises(coffre.CoffreError): coffre.mot_de_passe(True)
        with patch('protection.coffre.getpass.getpass', side_effect=['long-phrase-fixture-123','different-phrase-fixture']):
            with self.assertRaises(coffre.CoffreError): coffre.mot_de_passe(True)
        with patch('protection.coffre.getpass.getpass', side_effect=['phrase-à-accents-fixture','phrase-à-accents-fixture']):
            with self.assertRaises(coffre.CoffreError): coffre.mot_de_passe(True)

    def test_arguments_hide_password_and_request_file_name_encryption(self):
        with tempfile.TemporaryDirectory() as d:
            source=Path(d)/'source';source.mkdir();(source/'data.txt').write_text('user data')
            archive=Path(d)/'coffre.7z'
            with patch('protection.coffre.trouver_7zip',return_value='7z'), patch('protection.coffre.mot_de_passe',return_value=PASSWORD), patch('protection.coffre.subprocess.run',return_value=subprocess.CompletedProcess([],0)) as run:
                with contextlib.redirect_stdout(io.StringIO()): coffre.creer(source,archive)
            args=run.call_args_list[0].args[0]
            self.assertIn('-p',args);self.assertIn('-mhe=on',args);self.assertIn('-sse',args)
            self.assertNotIn(PASSWORD,' '.join(args))
            self.assertEqual(run.call_args_list[0].kwargs['input'],(PASSWORD+'\n')*2)
            self.assertEqual(len(run.call_args_list),2)
            self.assertNotIn('-p',run.call_args_list[1].args[0])
            self.assertEqual((source/'data.txt').read_text(),'user data')

    def test_refuses_overwrites_and_archive_inside_source(self):
        with tempfile.TemporaryDirectory() as d:
            source=Path(d)/'source';source.mkdir();archive=Path(d)/'existant.7z';archive.write_bytes(b'PREEXISTANT')
            with self.assertRaises(coffre.CoffreError):coffre.creer(source,archive)
            with self.assertRaises(coffre.CoffreError):coffre.creer(source,source/'inside.7z')
            with self.assertRaises(coffre.CoffreError):coffre.restaurer(archive,source)
            self.assertEqual(archive.read_bytes(),b'PREEXISTANT')

    def test_symlink_is_refused_instead_of_silently_skipped(self):
        with tempfile.TemporaryDirectory() as d:
            source=Path(d)/'source';source.mkdir();target=Path(d)/'target';target.write_text('existing')
            try:(source/'link').symlink_to(target)
            except OSError:self.skipTest('Le système ne permet pas la création de liens symboliques.')
            with self.assertRaises(coffre.CoffreError):coffre.verifier_liens(source)
            self.assertEqual(target.read_text(),'existing')

    def test_real_encrypted_archive_when_7zip_available(self):
        try:tool=coffre.trouver_7zip()
        except coffre.CoffreError:
            if os.environ.get('DEVICEATLAS_REQUIRE_7ZIP')=='1':self.fail('7-Zip requis mais indisponible')
            self.skipTest('7-Zip non installé dans cet environnement.')
        with tempfile.TemporaryDirectory() as d:
            root=Path(d);source=root/'source';source.mkdir();(source/'private_name_test.txt').write_text('TEST_CONTENU_CONFIDENTIEL',encoding='utf8')
            (source/'.cache_hidden').write_text('test cache',encoding='utf8')
            archive=root/'coffre.7z'
            if os.environ.get('DEVICEATLAS_DIAGNOSTIC')=='1':
                def debug(args,password):
                    result=subprocess.run(args,input=(password+'\n')*2,encoding='utf8',errors='replace',stdout=subprocess.PIPE,stderr=subprocess.STDOUT)
                    output=(result.stdout or '').replace(PASSWORD,'[mot de passe fictif]').replace('wrong-fixture-password','[mot de passe fictif incorrect]')
                    print('Diagnostic 7-Zip',args[1],': code',result.returncode,output[-1200:])
                    return result.returncode==0
            else:
                debug=coffre.executer_7zip
            with patch('protection.coffre.mot_de_passe',return_value=PASSWORD), patch('protection.coffre.executer_7zip',side_effect=debug):
                coffre.creer(source,archive)
            encrypted=archive.read_bytes()
            self.assertNotIn(b'TEST_CONTENU_CONFIDENTIEL',encrypted)
            self.assertNotIn(b'private_name_test.txt',encrypted)
            denied=subprocess.run([tool,'l','-pWRONG-FIXTURE-PASSWORD','--',str(archive)],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
            self.assertNotEqual(denied.returncode,0)
            failed=root/'not-created'
            with patch('protection.coffre.mot_de_passe',return_value='wrong-fixture-password'):
                with self.assertRaises(coffre.CoffreError): coffre.restaurer(archive,failed)
            self.assertFalse(failed.exists())
            restored=root/'restored'
            with patch('protection.coffre.mot_de_passe',return_value=PASSWORD), contextlib.redirect_stdout(io.StringIO()):
                coffre.restaurer(archive,restored)
            self.assertEqual((restored/'source'/'private_name_test.txt').read_text(encoding='utf8'),'TEST_CONTENU_CONFIDENTIEL')
            self.assertEqual((restored/'source'/'.cache_hidden').read_text(encoding='utf8'),'test cache')
            self.assertTrue((source/'private_name_test.txt').exists())

if __name__=='__main__': unittest.main()
