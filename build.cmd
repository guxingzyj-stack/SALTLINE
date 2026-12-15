@echo off
setlocal
cd /d "%~dp0"
where py.exe >nul 2>&1
if errorlevel 1 (
  python build.py %*
) else (
  py -3 build.py %*
)
if errorlevel 1 (
  echo Check Python 3.9+ and the messages above.
  pause
  exit /b 1
)
echo Build complete. Open dist\SALTLINE-Armory-RC18.html to play.
pause
