@echo off
setlocal

cd /d "%~dp0"
call npm run dev -- --host 127.0.0.1 --port 5173
set "EXIT_CODE=%ERRORLEVEL%"

if not "%EXIT_CODE%"=="0" (
  echo.
  echo Dev server exited with code %EXIT_CODE%.
)

exit /b %EXIT_CODE%
