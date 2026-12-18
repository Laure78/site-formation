/**
 * Applique les migrations veille AO (079+ par défaut, ou fichiers passés en args).
 *
 * Usage :
 *   node --env-file=.env.local scripts/apply-veille-ao-migration.mjs
 *   node --env-file=.env.local scripts/apply-veille-ao-migration.mjs 083_veille_ao_nature_sync.sql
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

const DEFAULT_FILES = [
  '079_veille_ao.sql',
  '080_veille_ao_recalculer_statuts_where.sql',
  '081_veille_ao_recalculer_statuts_preserve_attribue.sql',
  '082_veille_ao_avis_extras.sql',
  '083_veille_ao_nature_sync.sql',
  '084_veille_ao_indexable_force_closed.sql',
];

const FILES = process.argv.slice(2).filter((a) => a.endsWith('.sql'));
const MIGRATIONS = FILES.length ? FILES : DEFAULT_FILES;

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
  const cols = await client.query(`
    SELECT column_name
    FROM information_schema.columns
    WHERE table_schema = 'veille_ao' AND table_name = 'avis'
      AND column_name IN ('nature_avis', 'departement_acheteur')
    ORDER BY column_name
  `);
  console.log(
    `  Vérif OK : veille_ao.avis (+ ${cols.rows.map((r) => r.column_name).join(', ') || 'sans 083'})`
  );
}

async function applySql(sql, label, runQuery) {
  console.log(`→ ${label}…`);
  await runQuery(sql);
  console.log(`  OK ${label}`);
}

async function runViaPostgres(databaseUrl) {
  const client = new pg.Client({
    connectionString: databaseUrl,
    ssl: { rejectUnauthorized: false },
  });
  await client.connect();
  try {
    for (const file of MIGRATIONS) {
      const sql = readFileSync(resolve('supabase/migrations', file), 'utf8');
      await applySql(sql, file, (q) => client.query(q));
    }
    // PostgREST : recharger le cache schéma pour les nouvelles colonnes
    await client.query(`NOTIFY pgrst, 'reload schema'`);
    await verify(client);
  } finally {
    await client.end();
  }
}

async function runViaManagementApi(token, projectRef) {
  const runQuery = async (sql) => {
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
      throw new Error(`HTTP ${res.status} — ${text.slice(0, 400)}`);
    }
  };

  for (const file of MIGRATIONS) {
    const sql = readFileSync(resolve('supabase/migrations', file), 'utf8');
    await applySql(sql, `${file} (Management API)`, runQuery);
  }
  try {
    await runQuery(`NOTIFY pgrst, 'reload schema'`);
    console.log('  Schema cache rechargé');
  } catch (err) {
    console.warn('  Reload schema cache :', err instanceof Error ? err.message : err);
  }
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

Ou colle le contenu de supabase/migrations/083_veille_ao_nature_sync.sql
dans le SQL Editor Supabase, puis relance le workflow « Veille AO — import ».
`);
  process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
