@echo off
setlocal
cd /d "%~dp0"
set "BROWSER=%LOCALAPPDATA%\Programs\Opera GX\opera.exe"
call npm.cmd run preview -- --host 127.0.0.1 --port 4173 --open
if errorlevel 1 pause
