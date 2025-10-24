@echo off
echo ====================================
echo IntelliPredict Backend Server
echo ====================================
echo.

cd backend

echo Activating virtual environment...
if exist venv\Scripts\activate.bat (
    call venv\Scripts\activate.bat
    echo Virtual environment activated!
    echo.
    echo Starting Flask server...
    python app.py
) else (
    echo ERROR: Virtual environment not found!
    echo Please run setup first:
    echo 1. cd backend
    echo 2. python -m venv venv
    echo 3. venv\Scripts\activate.bat
    echo 4. pip install -r requirements.txt
    pause
)
