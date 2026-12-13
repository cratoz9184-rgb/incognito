@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo.
echo  Envoi d'Incognito sur GitHub (depot prive cratoz9184-rgb/incognito)
echo.
where git >nul 2>nul
if errorlevel 1 (
  echo  Git n'est pas installe. Installe-le ici : https://git-scm.com/download/win
  echo  Puis relance ce fichier.
  pause
  exit /b 1
)
if not exist .gitignore (
  (echo incognito-config.php& echo config.php& echo *.db& echo *.sqlite& echo .env& echo *.log) > .gitignore
)
if not exist .git git init -b main
git config user.name >nul 2>nul || git config user.name "Dan"
git config user.email >nul 2>nul || git config user.email "cratoz9184-rgb@users.noreply.github.com"
git remote remove origin >nul 2>nul
git remote add origin https://github.com/cratoz9184-rgb/incognito.git
git add -A
git ls-files | findstr /i "incognito-config.php" >nul
if not errorlevel 1 (
  echo  STOP : incognito-config.php (mot de passe BDD) serait envoye. Annule.
  git rm --cached -q incognito-config.php
  pause
  exit /b 1
)
git commit -m "Incognito : jeu Undercover en ligne" >nul 2>nul
echo  Une fenetre GitHub va s'ouvrir pour te connecter si besoin...
git push -u origin main
if errorlevel 1 (
  echo.
  echo  L'envoi a echoue. Dis-le a Claude avec le message ci-dessus.
) else (
  echo.
  echo  Termine ! Le code est sur GitHub.
)
pause
