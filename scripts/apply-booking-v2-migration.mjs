/**
 * Applique la migration 099_booking_v2.sql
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

const sql = readFileSync(resolve('supabase/migrations/099_booking_v2.sql'), 'utf8');
const databaseUrl = buildDatabaseUrl();
if (!databaseUrl) {
  console.error('DATABASE_URL ou SUPABASE_DB_PASSWORD requis pour appliquer 099_booking_v2.sql');
  process.exit(1);
}

const client = new pg.Client({ connectionString: databaseUrl, ssl: { rejectUnauthorized: false } });
await client.connect();
try {
  await client.query(sql);
  console.log('OK 099_booking_v2.sql');
} finally {
  await client.end();
}
