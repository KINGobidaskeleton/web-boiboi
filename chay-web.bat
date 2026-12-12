@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Dang khoi dong web Toc May + AI Thu Toc (PowerShell)...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
pause
