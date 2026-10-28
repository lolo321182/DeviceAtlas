@echo off
setlocal
cd /d "%~dp0"
where py >nul 2>&1
if errorlevel 1 (
  echo Python et son lanceur "py" sont necessaires. Voir LISEZ-MOI.md.
  pause
  exit /b 1
)
py -3 -c "import ctypes,sys;sys.exit(0 if ctypes.windll.shell32.IsUserAnAdmin() else 1)"
if errorlevel 1 (
  echo Pour utiliser le mode administrateur : clic droit sur ce fichier,
  echo puis choisissez "Executer en tant qu'administrateur".
  pause
  exit /b 1
)
call Demarrer_DeviceAtlas.bat
