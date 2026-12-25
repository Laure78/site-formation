/**
 * Applique les migrations agenda natif 099, 100 puis 101.
 * Usage : node --env-file=.env.local scripts/apply-booking-v2-migration.mjs
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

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

const files = ['099_booking_v2.sql', '100_booking_duration_15.sql', '101_disponibilites_lun_jeu_1230.sql'];
const databaseUrl = buildDatabaseUrl();
if (!databaseUrl) {
  console.error('DATABASE_URL ou SUPABASE_DB_PASSWORD requis pour appliquer les migrations agenda.');
  process.exit(1);
}

const client = new pg.Client({ connectionString: databaseUrl, ssl: { rejectUnauthorized: false } });
await client.connect();
try {
  for (const file of files) {
    const sql = readFileSync(resolve('supabase/migrations', file), 'utf8');
    await client.query(sql);
    console.log(`OK ${file}`);
  }
} finally {
  await client.end();
}
