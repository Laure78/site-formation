#!/usr/bin/env bash
# Applique les migrations SQL sur la base Supabase locale uniquement.
# Refuse toute URL qui n'est pas 127.0.0.1 / localhost.
# Utilise psql s'il est installé, sinon docker exec dans le conteneur local.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DB_URL="${LOCAL_DATABASE_URL:-postgresql://postgres:postgres@127.0.0.1:54322/postgres}"
DB_CONTAINER="${LOCAL_DB_CONTAINER:-supabase_db_site-formation}"

if [[ "$DB_URL" != *"127.0.0.1"* && "$DB_URL" != *"localhost"* ]]; then
  echo "Refus : LOCAL_DATABASE_URL doit cibler la base locale." >&2
  exit 1
fi

run_psql() {
  if command -v psql >/dev/null 2>&1; then
    psql "$DB_URL" -v ON_ERROR_STOP=1 -q "$@"
    return
  fi
  if docker ps --format '{{.Names}}' | grep -qx "$DB_CONTAINER"; then
    docker exec -i "$DB_CONTAINER" psql -U postgres -d postgres -v ON_ERROR_STOP=1 -q "$@"
    return
  fi
  echo "psql introuvable et conteneur $DB_CONTAINER absent." >&2
  exit 1
}

run_psql_file() {
  local file="$1"
  if command -v psql >/dev/null 2>&1; then
    psql "$DB_URL" -v ON_ERROR_STOP=1 -q -f "$file"
    return
  fi
  docker exec -i "$DB_CONTAINER" psql -U postgres -d postgres -v ON_ERROR_STOP=1 -q < "$file"
}

echo "Cible : base locale (hôte local uniquement)."

run_psql -c "SELECT 1" >/dev/null

ensure_local_compat() {
  run_psql -c "ALTER TABLE IF EXISTS public.lessons ADD COLUMN IF NOT EXISTS updated_at timestamptz DEFAULT now();" >/dev/null || true
}

shopt -s nullglob
files=()
for f in "$ROOT"/supabase/migrations/*.sql; do
  base="$(basename "$f")"
  case "$base" in
    *.rollback.sql) continue ;;
    _bundle_*) continue ;;
  esac
  files+=("$f")
done

IFS=$'\n' sorted=($(printf '%s\n' "${files[@]}" | sort))
unset IFS

# 090 dépend de trainer_can_read_course (094). Ordre local : 094 avant 090.
reordered=()
pending_090=""
for f in "${sorted[@]}"; do
  base="$(basename "$f")"
  if [[ "$base" == "090_messages_least_privilege.sql" ]]; then
    pending_090="$f"
    continue
  fi
  reordered+=("$f")
  if [[ "$base" == "094_lessons_enrollment_read.sql" && -n "$pending_090" ]]; then
    reordered+=("$pending_090")
    pending_090=""
  fi
done
if [[ -n "$pending_090" ]]; then
  reordered+=("$pending_090")
fi
sorted=("${reordered[@]}")

applied=0
failed=0
for f in "${sorted[@]}"; do
  base="$(basename "$f")"
  echo "→ $base"
  ensure_local_compat
  if run_psql_file "$f"; then
    applied=$((applied + 1))
  else
    echo "ÉCHEC : $base" >&2
    failed=$((failed + 1))
    if [[ "${STOP_ON_MIGRATION_ERROR:-1}" == "1" ]]; then
      exit 1
    fi
  fi
done

run_psql -c "NOTIFY pgrst, 'reload schema';" >/dev/null || true

echo "Migrations appliquées : $applied. Échecs : $failed."
