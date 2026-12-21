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
import { fetchBoampOpenDeadlines, fetchBoampSince } from './fetch-boamp';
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

  const { acquireAoImportLock, writeSyncRunMarker } = await import('./import-lock');
  const release = await acquireAoImportLock('run-incremental');

  const until = new Date();
  const since = new Date(until);
  since.setUTCDate(since.getUTCDate() - days);
  const sinceDate = ymd(since);
  const sourceErrors: string[] = [];

  try {
    console.log(`Import incrémental ${days} j depuis ${sinceDate}`);

    let boampAvis: Awaited<ReturnType<typeof fetchBoampSince>>['avis'] = [];
    let boampStats: Awaited<ReturnType<typeof fetchBoampSince>>['stats'] | null = null;
    try {
      const boamp = await fetchBoampSince(sinceDate, {
        onPage: (p, total) => {
          if (p === 1 || p % 10 === 0) console.log(`BOAMP page ${p}/${Math.ceil(total / 100)}`);
        },
      });
      const boampOpen = await fetchBoampOpenDeadlines({
        lookbackDays: 120,
        onPage: (p, total) => {
          if (p === 1 || p % 10 === 0) {
            console.log(`BOAMP ouverts page ${p}/${Math.ceil(total / 100)}`);
          }
        },
      });
      boampAvis = dedupe([...boamp.avis, ...boampOpen.avis]);
      boampStats = {
        ...boamp.stats,
        fetched: boamp.stats.fetched + boampOpen.stats.fetched,
        kept: boampAvis.length,
      };
      console.log(
        `BOAMP kept=${boampAvis.length} / fetched=${boampStats.fetched} skippedNoCpv=${boamp.stats.skippedNoCpv + boampOpen.stats.skippedNoCpv} errors=${boamp.stats.errors + boampOpen.stats.errors}`
      );
    } catch (err) {
      sourceErrors.push(`boamp: ${err instanceof Error ? err.message : String(err)}`);
      console.error('BOAMP échec — conservation des autres sources.', sourceErrors.at(-1));
    }

    let tedAvis: Awaited<ReturnType<typeof fetchTedSince>>['avis'] = [];
    let tedStats: Awaited<ReturnType<typeof fetchTedSince>>['stats'] | null = null;
    try {
      const ted = await fetchTedSince(yyyymmdd(since), {
        onPage: (p, total) => {
          if (p === 1 || p % 5 === 0) console.log(`TED iter ${p} total≈${total}`);
        },
      });
      tedAvis = ted.avis;
      tedStats = ted.stats;
      console.log(`TED kept=${ted.stats.kept} / fetched=${ted.stats.fetched}`);
    } catch (err) {
      sourceErrors.push(`ted: ${err instanceof Error ? err.message : String(err)}`);
      console.error('TED échec — conservation des autres sources.', sourceErrors.at(-1));
    }

    let all = dedupe([...boampAvis, ...tedAvis]);
    let decpStats: unknown = null;

    if (withDecp) {
      try {
        const { fetchDecpAttributed } = await import('./fetch-decp');
        const sinceDecp = new Date(until);
        sinceDecp.setUTCFullYear(sinceDecp.getUTCFullYear() - 2);
        const decp = await fetchDecpAttributed({ sinceNotification: ymd(sinceDecp) });
        decpStats = decp.stats;
        console.log(
          `DECP kept=${decp.stats.kept} / fetched=${decp.stats.fetched} license=${decp.meta.license}`
        );
        all = dedupe([...all, ...decp.avis]);
      } catch (err) {
        sourceErrors.push(`decp: ${err instanceof Error ? err.message : String(err)}`);
        console.error('DECP échec — conservation des données déjà valides.', sourceErrors.at(-1));
      }
    }

    const outDir = path.resolve('tmp/veille-ao');
    await mkdir(outDir, { recursive: true });
    const status =
      sourceErrors.length === 0
        ? 'success'
        : boampAvis.length + tedAvis.length > 0
          ? 'partial'
          : 'failed';
    await writeFile(
      path.join(outDir, `incremental-${ymd(until)}.json`),
      JSON.stringify(
        {
          status,
          count: all.length,
          boamp: boampStats,
          ted: tedStats,
          decp: decpStats,
          errors: sourceErrors,
        },
        null,
        2
      )
    );
    await writeSyncRunMarker({
      status,
      count: all.length,
      errors: sourceErrors,
      at: new Date().toISOString(),
    });

    if (!upsert) {
      console.log(`Dry-run (${status}) : ${all.length} avis. Relancer avec --upsert.`);
      if (status === 'failed') process.exitCode = 1;
      return;
    }

    if (all.length === 0 && status === 'failed') {
      console.error('Aucun avis importé — sync marquée failed (données DB préservées).');
      process.exitCode = 1;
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
      process.exitCode = 1;
      return;
    }
    const { sql, repaired, forcedClosed } = await recalculerEtRepareStatuts(client);
    console.log(
      `${status === 'success' ? 'OK' : 'PARTIAL'} (recalcul SQL=${sql ?? '—'} · réparation JS=${repaired} · indexable forcé clôturés=${forcedClosed})`
    );
    if (status === 'partial') {
      console.warn('Import partiel : ne pas présenter comme synchronisation complète.');
      process.exitCode = 1;
    }

    const { revalidateAvisCache } = await import('./revalidate-avis-cache');
    const rev = await revalidateAvisCache();
    console.log(`revalidateTag(avis): ${rev.ok ? 'OK' : 'échec'} — ${rev.detail}`);
  } finally {
    await release();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
