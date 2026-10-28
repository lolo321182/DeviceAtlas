@echo off
setlocal
cd /d "%~dp0"
where py >nul 2>&1
if errorlevel 1 (
  echo Le lanceur Python "py" est introuvable. Installez Python 3 pour Windows.
  pause
  exit /b 1
)
py -3 -m PyInstaller --version >nul 2>&1
if errorlevel 1 (
  echo PyInstaller est necessaire pour construire l'EXE.
  echo Dans PowerShell, installez-le avec :
  echo py -3 -m pip install -r requirements-build.txt
  echo Puis relancez ce fichier. Voir LISEZ-MOI.md.
  pause
  exit /b 1
)
py -3 -m PyInstaller --onefile --console --name DeviceAtlas --add-data "frontend:frontend" --add-data "atlas/component_sources.json:atlas" DeviceAtlas.py
if errorlevel 1 (
  echo La compilation a echoue. Consultez les messages ci-dessus.
  pause
  exit /b 1
)
echo EXE cree dans le dossier dist\DeviceAtlas.exe
echo Attention : ce fichier n'est pas signe numeriquement.
pause
