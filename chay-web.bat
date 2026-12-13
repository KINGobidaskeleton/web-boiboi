@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ============================================================
echo   Khoi dong web Toc May + AI Thu Toc + Chat box AI
echo   Luu y: De dung Chat AI local, hay bat Ollama (tren o D)
echo          truoc khi mo web. Neu chua bat, chat van tu dong
echo          chay che do tra loi nhanh.
echo ============================================================
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
pause
