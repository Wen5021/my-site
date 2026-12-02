@echo off
setlocal
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 goto usepython
set "runner=py -3"
goto start
:usepython
set "runner=python"
:start
%runner% --version
if errorlevel 1 goto missing
echo Open one of these addresses on your phone using the same Wi-Fi:
powershell -NoProfile -Command "Get-NetIPConfiguration | Where-Object { $_.IPv4DefaultGateway -and $_.IPv4Address } | ForEach-Object { foreach ($addr in $_.IPv4Address) { Write-Host ('http://' + $addr.IPAddress + ':8000/') } }"
echo Keep this window open while testing. Press Ctrl+C to stop.
%runner% -m http.server 8000 --bind 0.0.0.0
pause
exit /b
:missing
echo Python 3 is required on this PC.
pause
