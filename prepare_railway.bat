@echo off
echo ========================================
echo  Preparing files for Railway deployment
echo ========================================
echo.

REM Create temporary directory
if exist railway_deploy rmdir /s /q railway_deploy
mkdir railway_deploy

echo [1/6] Copying Node.js server files...
copy server.js railway_deploy\
copy db.js railway_deploy\

echo [2/6] Copying package files...
copy package.json railway_deploy\
copy package-lock.json railway_deploy\

echo [3/6] Copying environment template...
copy .env.example railway_deploy\

echo [4/6] Copying README...
copy README_RAILWAY.md railway_deploy\README.md

echo [5/6] Copying .gitignore...
copy .gitignore railway_deploy\

echo [6/6] Creating public directory structure...
mkdir railway_deploy\public
mkdir railway_deploy\public\images
mkdir railway_deploy\public\images\uploads
echo. > railway_deploy\public\images\uploads\.gitkeep

echo.
echo ========================================
echo  ✅ Files ready in 'railway_deploy' folder
echo ========================================
echo.
echo Next steps:
echo 1. cd railway_deploy
echo 2. git init
echo 3. git remote add origin https://github.com/onlyforai2gether/uploadtorailway.git
echo 4. git add .
echo 5. git commit -m "Initial commit for Railway"
echo 6. git push -u origin main
echo.
pause
