@echo off
title Pogne le mic - serveur
cd /d "%~dp0"
start "Pogne le mic serveur" powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
timeout /t 4 /nobreak >nul
start "Pogne le mic!" "http://localhost:8899/index.html?v=75import23"
