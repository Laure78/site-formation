/**
 * Applique supabase/migrations/079_veille_ao.sql
 *
 * Usage :
 *   node --env-file=.env.local scripts/apply-veille-ao-migration.mjs
 *
 * Prérequis : DATABASE_URL ou SUPABASE_DB_PASSWORD (+ NEXT_PUBLIC_SUPABASE_URL)
 *   ou SUPABASE_ACCESS_TOKEN (Management API)
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });
dotenv.config({ path: '.env.local.save' });

const FILE = '079_veille_ao.sql';

function projectRefFromUrl(supabaseUrl) {
  return new URL(supabaseUrl).hostname.split('.')[0];
}

function buildDatabaseUrl() {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;
  if (process.env.SUPABASE_DB_URL) return process.env.SUPABASE_DB_URL;
  const password = process.env.SUPABASE_DB_PASSWORD;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!password || !supabaseUrl) return null;
  const ref = projectRefFromUrl(supabaseUrl);
  return `postgresql://postgres:${encodeURIComponent(password)}@db.${ref}.supabase.co:5432/postgres`;
}

async function verify(client) {
  const { rows } = await client.query(`
    SELECT table_schema, table_name
    FROM information_schema.tables
    WHERE table_schema = 'veille_ao' AND table_name = 'avis'
  `);
  if (!rows.length) throw new Error('Table veille_ao.avis absente après migration');
  console.log('  Vérif OK : veille_ao.avis');
}

async function runViaPostgres(databaseUrl) {
  const client = new pg.Client({
    connectionString: databaseUrl,
    ssl: { rejectUnauthorized: false },
  });
  await client.connect();
  try {
    const sql = readFileSync(resolve('supabase/migrations', FILE), 'utf8');
    console.log(`→ ${FILE}…`);
    await client.query(sql);
    console.log(`  OK ${FILE}`);
    await verify(client);
  } finally {
    await client.end();
  }
}

async function runViaManagementApi(token, projectRef) {
  const sql = readFileSync(resolve('supabase/migrations', FILE), 'utf8');
  console.log(`→ ${FILE} (Management API)…`);
  const res = await fetch(
    `https://api.supabase.com/v1/projects/${projectRef}/database/query`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query: sql }),
    }
  );
  const text = await res.text();
  if (!res.ok && res.status !== 201 && res.status !== 200) {
    throw new Error(`${FILE} : HTTP ${res.status} — ${text.slice(0, 400)}`);
  }
  console.log(`  OK ${FILE}`);
}

async function main() {
  const databaseUrl = buildDatabaseUrl();
  if (databaseUrl) {
    await runViaPostgres(databaseUrl);
    return;
  }
  const token = process.env.SUPABASE_ACCESS_TOKEN;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (token && supabaseUrl) {
    await runViaManagementApi(token, projectRefFromUrl(supabaseUrl));
    return;
  }
  console.error(`
Impossible d'appliquer la migration automatiquement.

Ajoute dans .env.local l'un de :
  - DATABASE_URL=postgresql://postgres:...@db.<ref>.supabase.co:5432/postgres
  - SUPABASE_DB_PASSWORD=... (avec NEXT_PUBLIC_SUPABASE_URL)
  - SUPABASE_ACCESS_TOKEN=... (Management API)

Ou colle le contenu de supabase/migrations/079_veille_ao.sql
dans le SQL Editor Supabase, puis :
  npx tsx --env-file=.env.local scripts/import-ao/run-7jours.ts --upsert
`);
  process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
