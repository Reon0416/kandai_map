@echo off
cd /d "%~dp0"
echo Starting preview server...
echo Open this URL in your browser:
echo http://127.0.0.1:4173/
echo.
node preview-server.js
pause
