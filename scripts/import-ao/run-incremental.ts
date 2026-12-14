/**
 * Import incrémental (cron GitHub Actions).
 *
 * Usage :
 *   npx tsx --env-file=.env.local scripts/import-ao/run-incremental.ts --upsert --days 3
 *   npx tsx scripts/import-ao/run-incremental.ts --upsert --days 3 --with-decp
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { AoAvisNormalized } from '../../lib/ao/types';
import { fetchBoampSince } from './fetch-boamp';
import { fetchTedSince } from './fetch-ted';

function ymd(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function yyyymmdd(d: Date): string {
  return ymd(d).replace(/-/g, '');
}

function parseDays(): number {
  const idx = process.argv.indexOf('--days');
  if (idx >= 0 && process.argv[idx + 1]) {
    const n = Number(process.argv[idx + 1]);
    if (Number.isFinite(n) && n > 0) return Math.min(n, 30);
  }
  return 3;
}

function dedupe(avis: AoAvisNormalized[]): AoAvisNormalized[] {
  const byKey = new Map<string, AoAvisNormalized>();
  for (const a of avis) byKey.set(`${a.source}::${a.id_source}`, a);
  return [...byKey.values()];
}

async function main() {
  const upsert = process.argv.includes('--upsert');
  const withDecp = process.argv.includes('--with-decp');
  const days = parseDays();

  const until = new Date();
  const since = new Date(until);
  since.setUTCDate(since.getUTCDate() - days);
  const sinceDate = ymd(since);

  console.log(`Import incrémental ${days} j depuis ${sinceDate}`);

  const boamp = await fetchBoampSince(sinceDate, {
    onPage: (p, total) => {
      if (p === 1 || p % 10 === 0) console.log(`BOAMP page ${p}/${Math.ceil(total / 100)}`);
    },
  });
  console.log(`BOAMP kept=${boamp.stats.kept} / fetched=${boamp.stats.fetched}`);

  const ted = await fetchTedSince(yyyymmdd(since), {
    onPage: (p, total) => {
      if (p === 1 || p % 5 === 0) console.log(`TED iter ${p} total≈${total}`);
    },
  });
  console.log(`TED kept=${ted.stats.kept} / fetched=${ted.stats.fetched}`);

  let all = dedupe([...boamp.avis, ...ted.avis]);

  if (withDecp) {
    const { fetchDecpAttributed } = await import('./fetch-decp');
    // Fenêtre 24 mois pour archives / baromètre (filtrage CPV dans le parseur)
    const sinceDecp = new Date(until);
    sinceDecp.setUTCFullYear(sinceDecp.getUTCFullYear() - 2);
    const decp = await fetchDecpAttributed({ sinceNotification: ymd(sinceDecp) });
    console.log(
      `DECP kept=${decp.stats.kept} / fetched=${decp.stats.fetched} license=${decp.meta.license}`
    );
    all = dedupe([...all, ...decp.avis]);
  }

  const outDir = path.resolve('tmp/veille-ao');
  await mkdir(outDir, { recursive: true });
  await writeFile(
    path.join(outDir, `incremental-${ymd(until)}.json`),
    JSON.stringify({ count: all.length, boamp: boamp.stats, ted: ted.stats }, null, 2)
  );

  if (!upsert) {
    console.log(`Dry-run : ${all.length} avis. Relancer avec --upsert.`);
    return;
  }

  const { createVeilleAoClient, upsertAvis, recalculerEtRepareStatuts } = await import(
    './upsert'
  );
  const client = createVeilleAoClient();
  const result = await upsertAvis(client, all);
  console.log(`Upsert ≈ ${result.upserted}`);
  if (result.errors.length) {
    console.error(result.errors);
    process.exit(1);
  }
  const { sql, repaired } = await recalculerEtRepareStatuts(client);
  console.log(`OK (recalcul SQL=${sql ?? '—'} · réparation JS=${repaired})`);

  const { revalidateAvisCache } = await import('./revalidate-avis-cache');
  const rev = await revalidateAvisCache();
  console.log(`revalidateTag(avis): ${rev.ok ? 'OK' : 'échec'} — ${rev.detail}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
