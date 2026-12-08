#!/usr/bin/env bash
# scripts/check.sh · ¿pulso está viva?
URL="${1:-http://localhost:3000/health}"

if curl -fs --max-time 3 "$URL" > /dev/null; then
  echo "$(date '+%F %T') OK     $URL"
  exit 0
else
  echo "$(date '+%F %T') CAÍDA  $URL"
  exit 1
fi
