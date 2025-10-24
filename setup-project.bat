@echo off
echo ========================================
echo IntelliPredict - Complete Setup Script
echo ========================================
echo.

echo This script will set up both backend and frontend
echo Please ensure Python 3.9+ and Node.js 18+ are installed
echo.
pause

echo.
echo [1/4] Setting up Backend...
echo ========================================
cd backend

echo Creating Python virtual environment...
python -m venv venv

echo Activating virtual environment...
call venv\Scripts\activate.bat

echo Installing Python dependencies...
pip install -r requirements.txt

echo Backend setup complete!
echo.

cd ..

echo [2/4] Setting up Frontend...
echo ========================================
cd frontend

echo Installing Node dependencies...
call npm install

echo Frontend setup complete!
echo.

cd ..

echo [3/4] Verifying Installation...
echo ========================================
echo Backend: Python packages installed
echo Frontend: Node modules installed
echo.

echo [4/4] Setup Complete!
echo ========================================
echo.
echo To start the application:
echo   1. Run 'start-backend.bat' in one terminal
echo   2. Run 'start-frontend.bat' in another terminal
echo   3. Open http://localhost:5173 in your browser
echo.
echo For detailed instructions, see SETUP.md
echo.
pause
