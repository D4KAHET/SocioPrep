@echo off
cd /d "%~dp0"
where python >nul 2>&1
if errorlevel 1 (
  start "" "%~dp0SocioPrep.html"
  exit /b
)
python serve.py
if errorlevel 1 start "" "%~dp0SocioPrep.html"
