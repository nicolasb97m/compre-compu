#!/usr/bin/env bash
# Manda al celu cada aviso de un JSON [{id, title, body}]. Usa los secrets PUSH_SUB y VAPID_PRIVATE.
set -euo pipefail
if [ -z "${SUB:-}" ] || [ -z "${VAPID_PRIVATE:-}" ]; then echo "Falta el secret PUSH_SUB (activá los avisos en la app) o VAPID_PRIVATE"; exit 0; fi
jq -c '.[]' "$1" | while read -r msg; do
  npx -y web-push@3.6.7 send-notification \
    --endpoint="$(jq -r .endpoint <<<"$SUB")" \
    --key="$(jq -r .keys.p256dh <<<"$SUB")" \
    --auth="$(jq -r .keys.auth <<<"$SUB")" \
    --payload="$msg" \
    --ttl=86400 \
    --vapid-subject="https://nicolasb97m.github.io/compre-compu/" \
    --vapid-pubkey="BP4zfIVuPDpHFkeJ3AIGobbLfLGRHw_AgrfRsiu5E9Z5S4B4sWakKjrsDTbJrJkNa6Ou50NySB96PKhRhAazb9E" \
    --vapid-pvtkey="$VAPID_PRIVATE"
done
