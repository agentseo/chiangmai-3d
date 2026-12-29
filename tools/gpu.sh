#!/bin/bash
# Кадры на настоящей видеокарте: Edge из Windows в скрытом режиме, отдельный временный профиль.
# tools/gpu.sh URL СЕКУНД — ждёт строку done в shots/log.txt, затем закрывает только этот браузер.
cd "$(dirname "$0")/.."; mkdir -p shots; : > shots/log.txt
E="/mnt/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
T=$(cmd.exe /c "echo %TEMP%" 2>/dev/null | tr -d '\r'); D="$T\\cm3d-$$"
"$E" --headless=new --no-first-run --no-default-browser-check --disable-extensions --disable-sync --mute-audio --hide-scrollbars --window-size=1600,900 --user-data-dir="$D" "$1" >/dev/null 2>&1 &
for i in $(seq 1 $(( ${2:-50} * 2 ))); do grep -q '^done' shots/log.txt && break; sleep .5; done
powershell.exe -NoProfile -Command "Get-CimInstance Win32_Process -Filter \"name='msedge.exe'\" | Where-Object { \$_.CommandLine -like '*cm3d-$$*' } | ForEach-Object { Stop-Process -Id \$_.ProcessId -Force -ErrorAction SilentlyContinue }; Start-Sleep -Milliseconds 400; Remove-Item -Recurse -Force \"\$env:TEMP\\cm3d-$$\" -ErrorAction SilentlyContinue" >/dev/null 2>&1
cat shots/log.txt; grep -q '^done' shots/log.txt
