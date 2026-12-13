@echo off
chcp 65001 >nul
cd /d "%~dp0public"
set "PHP="
for %%P in ("C:\xampp\php\php.exe" "C:\XAMPP\php\php.exe" "%USERPROFILE%\Desktop\XAMP\php\php.exe" "%USERPROFILE%\Desktop\XAMP\xampp\php\php.exe") do if exist %%P set "PHP=%%~P"
if "%PHP%"=="" for /f "delims=" %%I in ('where php 2^>nul') do set "PHP=%%I"
if "%PHP%"=="" (echo PHP introuvable. Installe XAMPP ou ajoute php au PATH. & pause & exit /b 1)
set "INCOGNITO_CONFIG=%~dp0incognito-config.php"
echo Incognito sur http://localhost:8000  (Ctrl+C pour arreter)
start "" http://localhost:8000
"%PHP%" -S localhost:8000 -t . ..\tests\router.php
pause
