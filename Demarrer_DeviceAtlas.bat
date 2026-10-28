@echo off
setlocal
cd /d "%~dp0"
where py >nul 2>&1
if not errorlevel 1 (
  py -3 DeviceAtlas.py
  goto finished
)
where python >nul 2>&1
if not errorlevel 1 (
  python DeviceAtlas.py
  goto finished
)
echo Python 3 est introuvable. Installez Python depuis https://www.python.org/downloads/windows/
echo Puis ouvrez a nouveau ce fichier. Voir LISEZ-MOI.md.
:finished
echo.
echo L'application est arretee.
pause
