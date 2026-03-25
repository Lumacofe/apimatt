@echo off
setlocal enabledelayedexpansion

:: --- CONFIGURAÇÃO DE DATA E HORA ---
:: Extrai data (DD/MM/AAAA) e hora (HH:MM)
set "data=%date:/=-%"
set "hora=%time:~0,5%"
set "hora=%hora: =0%"
set "hora=%hora::=h%"

:: Cria o prefixo do timestamp: [25-03-2026_15h30]
set "timestamp=[%data%_%hora%]"

echo ===========================================
echo    ATUALIZADOR AUTOMATICO - GITHUB
echo    Branch: feature/apimatt
echo    Data/Hora: %timestamp%
echo ===========================================

:: 1. Garante que estamos na branch correta
git checkout feature/apimatt

:: 2. Adiciona todas as mudancas
git add .

:: 3. Pede a mensagem do commit
echo.
set /p user_msg="Alterado por lumacofe em:"

:: 4. Concatena [Data_Hora] + Mensagem do Usuario
set "final_msg=%timestamp% - %user_msg%"

:: 5. Commit e Push
echo.
echo Fazendo commit: "%final_msg%"
git commit -m "%final_msg%"

echo.
echo Enviando para o GitHub...
git push origin feature/apimatt

echo.
echo ===========================================
echo    SUCESSO! Codigo enviado.
echo ===========================================
pause