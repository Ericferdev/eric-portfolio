@echo off
cd /d "%~dp0"
where node >nul 2>nul
if %errorlevel%==0 (
  start "" http://localhost:3000
  node server.js
) else (
  start "" http://localhost:3000
  cd public
  python -m http.server 3000 --bind 127.0.0.1
)
pause
