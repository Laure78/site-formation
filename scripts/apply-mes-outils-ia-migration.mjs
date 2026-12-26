/**
 * Applique la migration 103_mes_outils_ia.sql
 * Usage : node --env-file=.env.local scripts/apply-mes-outils-ia-migration.mjs
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

function buildDatabaseUrl() {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;
  if (process.env.SUPABASE_DB_URL) return process.env.SUPABASE_DB_URL;
  const password = process.env.SUPABASE_DB_PASSWORD;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!password || !supabaseUrl) return null;
  const ref = new URL(supabaseUrl).hostname.split('.')[0];
  return `postgresql://postgres:${encodeURIComponent(password)}@db.${ref}.supabase.co:5432/postgres`;
}

const databaseUrl = buildDatabaseUrl();
if (!databaseUrl) {
  console.error('DATABASE_URL ou SUPABASE_DB_PASSWORD requis pour appliquer la migration.');
  process.exit(1);
}

const sql = readFileSync(resolve('supabase/migrations/103_mes_outils_ia.sql'), 'utf8');
const client = new pg.Client({ connectionString: databaseUrl, ssl: { rejectUnauthorized: false } });
await client.connect();
try {
  await client.query(sql);
  const { rows } = await client.query('select id, name, is_active from public.mes_outils_ia order by sort_order');
  console.log('Migration 103_mes_outils_ia appliquée.');
  console.log(rows);
} finally {
  await client.end();
}
