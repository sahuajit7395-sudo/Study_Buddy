@echo off
echo.
echo ========================================
echo    🎓 Study Buddy Platform Demo
echo ========================================
echo.
echo Starting the Study Buddy platform...
echo.

echo 📦 Installing dependencies...
call npm install

echo.
echo 🔧 Setting up environment...
if not exist "server\.env" (
    copy "server\env.example" "server\.env"
    echo ✅ Created server/.env file
    echo ⚠️  Please edit server/.env with your configuration
) else (
    echo ✅ Environment file already exists
)

echo.
echo 🚀 Starting development servers...
echo.
echo Frontend will be available at: http://localhost:3000
echo Backend will be available at: http://localhost:5000
echo.
echo Press Ctrl+C to stop the servers
echo.

call npm run dev



