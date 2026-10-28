#!/bin/bash
cd "$(dirname "$0")" || exit 1
if ! command -v python3 >/dev/null 2>&1; then
  echo "Python 3.10 ou plus récent est nécessaire pour démarrer DeviceAtlas."
  read -r -p "Appuyez sur Entrée pour fermer."
  exit 1
fi
exec python3 DeviceAtlas.py
