#!/usr/bin/env bash
# Serveur Next de recette sur le port 3001, branché uniquement sur Supabase local.
# Ne lit pas, n'écrit pas et ne remplace pas .env.local (production).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

STATUS_JSON="$(npx --yes supabase@3.7.0 status -o env)"
API_URL="$(printf '%s\n' "$STATUS_JSON" | awk -F= '/^API_URL=/{print substr($0,9); exit}')"
ANON_KEY="$(printf '%s\n' "$STATUS_JSON" | awk -F= '/^ANON_KEY=/{print substr($0,10); exit}')"
SERVICE_KEY="$(printf '%s\n' "$STATUS_JSON" | awk -F= '/^SERVICE_ROLE_KEY=/{print substr($0,18); exit}')"

API_URL="${API_URL%\"}"
API_URL="${API_URL#\"}"
ANON_KEY="${ANON_KEY%\"}"
ANON_KEY="${ANON_KEY#\"}"
SERVICE_KEY="${SERVICE_KEY%\"}"
SERVICE_KEY="${SERVICE_KEY#\"}"

if [[ "$API_URL" != *"127.0.0.1"* && "$API_URL" != *"localhost"* ]]; then
  echo "Refus : l'API Supabase n'est pas locale ($API_URL)." >&2
  exit 1
fi
if [[ -z "$ANON_KEY" || -z "$SERVICE_KEY" ]]; then
  echo "Clés locales introuvables. Démarrez d'abord Supabase local." >&2
  exit 1
fi

export NEXT_PUBLIC_SUPABASE_URL="$API_URL"
export NEXT_PUBLIC_SUPABASE_ANON_KEY="$ANON_KEY"
export SUPABASE_SERVICE_ROLE_KEY="$SERVICE_KEY"
export EMAIL_MODE=simulate
export ADMIN_ALLOWED_EMAILS="admin.recette@example.test"
export NEXT_PUBLIC_SITE_URL="http://127.0.0.1:3001"

echo "Recette : $NEXT_PUBLIC_SITE_URL → $NEXT_PUBLIC_SUPABASE_URL (EMAIL_MODE=simulate)"
exec npx next dev --port 3001
