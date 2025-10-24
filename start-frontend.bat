@echo off
echo ====================================
echo IntelliPredict Frontend Dashboard
echo ====================================
echo.

cd frontend

echo Checking for node_modules...
if exist node_modules (
    echo Dependencies found!
    echo.
    echo Starting Vite dev server...
    npm run dev
) else (
    echo ERROR: Dependencies not installed!
    echo Please run: npm install
    echo.
    pause
)
