#!/bin/bash
# Контуры храмов, чеди, стен и ворот из OpenStreetMap: tools/osm.sh имя 'запрос'
cd "$(dirname "$0")/.."; B=18.772,98.957,18.812,99.003
for k in $(seq 1 18); do for M in https://maps.mail.ru/osm/tools/overpass/api/interpreter https://overpass-api.de/api/interpreter https://overpass.private.coffee/api/interpreter; do
curl -s -m 55 -A city-research/1.0 --data-urlencode "data=[out:json][timeout:50][bbox:$B];($2);out tags geom;" $M -o raw/osm_$1.tmp
n=$(jq '.elements|length' raw/osm_$1.tmp 2>/dev/null); if [ -n "$n" ] && [ "$n" -gt 0 ]; then mv raw/osm_$1.tmp raw/osm_$1.json; echo "$1 $n $M"; exit; fi; sleep 4; done; sleep 8; done; echo "$1 fail"
