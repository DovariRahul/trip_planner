@echo off
echo ======================================
echo  Restarting Trip Planner Server
echo ======================================
echo.

echo Step 1: Killing any existing node processes...
taskkill /F /IM node.exe 2>nul
if %errorlevel% == 0 (
    echo   - Killed existing node processes
    timeout /t 2 /nobreak >nul
) else (
    echo   - No existing node processes found
)

echo.
echo Step 2: Starting server with enhanced logging...
echo   - Server will run on http://127.0.0.1:5000
echo   - Press Ctrl+C to stop the server
echo.
echo ======================================
echo  SERVER LOGS:
echo ======================================
echo.

node server.js
