@echo off
cd /d "%~dp0"

set "GIT_PATH=C:\Program Files\Git\bin\git.exe"

echo Verification de Git...
"%GIT_PATH%" --version || (
    echo Git n'est pas trouve a %GIT_PATH%.
    echo Installez Git ou ajoutez-le au PATH, puis relancez ce script.
    pause
    exit /b 1
)

echo.
echo Preparation du depot local...
"%GIT_PATH%" init
"%GIT_PATH%" branch -M main

echo.
echo Ajout du fichier entreprise.html...
"%GIT_PATH%" add entreprise.html

echo.
echo Creation du commit...
"%GIT_PATH%" commit -m "Ajout du résumé ATSI sur la page entreprise" || echo Aucun changement a committer.

echo.
echo Configuration du remote GitHub...
"%GIT_PATH%" remote get-url origin >nul 2>&1
if %errorlevel% equ 0 (
    "%GIT_PATH%" remote set-url origin https://github.com/lunoxee/lunoxee.github.io.git
) else (
    "%GIT_PATH%" remote add origin https://github.com/lunoxee/lunoxee.github.io.git
)

echo.
echo Push vers GitHub...
"%GIT_PATH%" push -u origin main

echo.
echo Fait! Si push a reussi, votre page entreprise est publiee.
pause
