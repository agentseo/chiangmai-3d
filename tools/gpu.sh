#!/bin/bash
# Кадры на настоящей видеокарте: Edge из Windows в скрытом режиме, отдельный временный профиль.
# tools/gpu.sh URL СЕКУНД — ждёт строку done в shots/log.txt, затем закрывает только этот браузер.
cd "$(dirname "$0")/.."; mkdir -p shots; : > shots/log.txt
T=${CM_TEMP:-$(cmd.exe /c "echo %TEMP%" 2>/dev/null | tr -d '\r')}; D="$T\\cm3d-$$"
# Браузер закрывает сторож tools/guard.cjs: и при обычном конце, и при обрыве
CM_LIFE=$(( ${2:-50} + 60 )) node tools/edge.cjs --headless=new --no-first-run --no-default-browser-check --disable-extensions --disable-sync --mute-audio --hide-scrollbars --window-size=1600,900 --user-data-dir="$D" "$1" >/dev/null 2>&1 & K=$!
trap 'kill $K 2>/dev/null' EXIT; trap 'exit 1' TERM INT HUP
for i in $(seq 1 $(( ${2:-50} * 2 ))); do grep -q '^done' shots/log.txt && break; sleep .5; done
cat shots/log.txt; grep -q '^done' shots/log.txt
