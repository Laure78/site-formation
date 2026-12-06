#!/usr/bin/env bash
# Ouvre les écrans Google Cloud + Business Profile pour débloquer les avis sur /avis-clients.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "=== Configuration avis Google — Laure Olivié ==="
echo ""
echo "Je vais ouvrir les pages dans votre navigateur."
echo "Suivez l’ordre affiché, puis revenez ici et lancez : npm run test:google-reviews"
echo ""

if [[ "$(uname -s)" == "Darwin" ]]; then
  open "https://console.cloud.google.com/apis/library/places.googleapis.com"
  sleep 1
  open "https://console.cloud.google.com/billing"
  sleep 1
  open "https://console.cloud.google.com/apis/credentials"
  sleep 1
  open "https://business.google.com/"
  sleep 1
  open "https://share.google/7vR5Hk3Ou3TvTpGIZ"
else
  echo "Ouvrez manuellement :"
  echo "  https://console.cloud.google.com/apis/library/places.googleapis.com"
  echo "  https://console.cloud.google.com/billing"
  echo "  https://console.cloud.google.com/apis/credentials"
  echo "  https://business.google.com/"
fi

echo ""
echo "Checklist rapide :"
echo "  1. Facturation liée au projet de GOOGLE_PLACES_API_KEY"
echo "  2. Activer « Places API (New) »"
echo "  3. Clé API → restrictions → cocher Places API (New)"
echo "  4. GBP → Avis → copier les textes dans .private/avis-clients-work/reviews-export.json"
echo "  5. npm run test:google-reviews  &&  npm run import:google-reviews"
echo ""
read -r -p "Appuyez sur Entrée quand c’est fait pour lancer le test API…" _
npm run test:google-reviews || true
echo ""
if [[ -f .private/avis-clients-work/reviews-export.json ]]; then
  node -e "
    const j=require('fs').readFileSync('.private/avis-clients-work/reviews-export.json','utf8');
    const r=JSON.parse(j).reviews||[];
    if (r.length) console.log('Import de', r.length, 'avis…');
  " 2>/dev/null || true
  if node -e "const r=JSON.parse(require('fs').readFileSync('.private/avis-clients-work/reviews-export.json','utf8')).reviews||[]; process.exit(r.length?0:1)" 2>/dev/null; then
    npm run import:google-reviews
    npm run validate:google-reviews-catalog
  else
    echo "Fichier reviews-export.json : tableau reviews encore vide — rien à importer."
  fi
fi