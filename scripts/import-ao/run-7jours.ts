/**
 * Test d'import sur 7 jours (BOAMP + TED).
 * Par défaut : dry-run local (JSON) — pas besoin de Postgres.
 * Avec --upsert : écrit dans Supabase (schéma veille_ao).
 *
 * Usage :
 *   npx tsx --env-file=.env.local scripts/import-ao/run-7jours.ts
 *   npx tsx --env-file=.env.local scripts/import-ao/run-7jours.ts --upsert
 *   npx tsx --env-file=.env.local scripts/import-ao/run-7jours.ts --with-decp
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { AoAvisNormalized, AoImportStats } from '../../lib/ao/types';
import { fetchBoampSince } from './fetch-boamp';
import { fetchTedSince } from './fetch-ted';

function ymd(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function yyyymmdd(d: Date): string {
  return ymd(d).replace(/-/g, '');
}

function mergeStats(list: AoAvisNormalized[]): {
  total: number;
  byFamille: Record<string, number>;
  byDepartement: Record<string, number>;
  bySource: Record<string, number>;
  byStatut: Record<string, number>;
  indexable: number;
} {
  const byFamille: Record<string, number> = {};
  const byDepartement: Record<string, number> = {};
  const bySource: Record<string, number> = {};
  const byStatut: Record<string, number> = {};
  let indexable = 0;
  for (const a of list) {
    byFamille[a.famille ?? 'inconnu'] = (byFamille[a.famille ?? 'inconnu'] ?? 0) + 1;
    byDepartement[a.departement ?? 'inconnu'] =
      (byDepartement[a.departement ?? 'inconnu'] ?? 0) + 1;
    bySource[a.source] = (bySource[a.source] ?? 0) + 1;
    byStatut[a.statut] = (byStatut[a.statut] ?? 0) + 1;
    if (a.indexable) indexable += 1;
  }
  return {
    total: list.length,
    byFamille,
    byDepartement,
    bySource,
    byStatut,
    indexable,
  };
}

function printTable(title: string, counts: Record<string, number>, sortByCount = true) {
  console.log(`\n## ${title}`);
  const entries = Object.entries(counts);
  if (sortByCount) entries.sort((a, b) => b[1] - a[1]);
  else entries.sort((a, b) => a[0].localeCompare(b[0], 'fr'));
  for (const [k, v] of entries) {
    console.log(`  ${k.padEnd(16)} ${v}`);
  }
}

function printSourceStats(stats: AoImportStats) {
  console.log(
    `\n[${stats.source}] fetched=${stats.fetched} kept=${stats.kept} skipCpv=${stats.skippedNoCpv} errors=${stats.errors}`
  );
  printTable(`${stats.source} — famille`, stats.byFamille);
  printTable(`${stats.source} — département (top)`, topN(stats.byDepartement, 20));
}

function topN(counts: Record<string, number>, n: number): Record<string, number> {
  return Object.fromEntries(
    Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, n)
  );
}

/** Déduplication simple : privilégie BOAMP si même objet+acheteur+jour (TED souvent doublon JOUE). */
function dedupe(avis: AoAvisNormalized[]): AoAvisNormalized[] {
  const byKey = new Map<string, AoAvisNormalized>();
  for (const a of avis) {
    const key = `${a.source}::${a.id_source}`;
    byKey.set(key, a);
  }
  return [...byKey.values()];
}

async function main() {
  const upsert = process.argv.includes('--upsert');
  const withDecp = process.argv.includes('--with-decp');

  const until = new Date();
  const since = new Date(until);
  since.setUTCDate(since.getUTCDate() - 7);
  const sinceDate = ymd(since);
  const untilDate = ymd(until);

  console.log(`Veille AO — fenêtre ${sinceDate} → ${untilDate}`);
  console.log(`Mode : ${upsert ? 'upsert Supabase' : 'dry-run local'}`);

  console.log('\n→ BOAMP…');
  const boamp = await fetchBoampSince(sinceDate, {
    untilDate,
    onPage: (p, total) => {
      if (p === 1 || p % 5 === 0) console.log(`  page ${p} (total API ≈ ${total})`);
    },
  });
  printSourceStats(boamp.stats);

  console.log('\n→ TED…');
  const ted = await fetchTedSince(yyyymmdd(since), {
    onPage: (p, total) => {
      if (p === 1 || p % 3 === 0) console.log(`  iteration ${p} (total ≈ ${total})`);
    },
  });
  printSourceStats(ted.stats);

  let all = dedupe([...boamp.avis, ...ted.avis]);

  if (withDecp) {
    console.log('\n→ DECP (attributions, peut être long / ~280 Mo)…');
    const { fetchDecpAttributed } = await import('./fetch-decp');
    const decp = await fetchDecpAttributed({
      sinceNotification: sinceDate,
    });
    printSourceStats(decp.stats);
    console.log(`  licence dataset : ${decp.meta.license}`);
    all = dedupe([...all, ...decp.avis]);
  }

  const merged = mergeStats(all);
  console.log('\n========== RÉSUMÉ 7 JOURS ==========');
  console.log(`Total avis retenus (CPV 45/71) : ${merged.total}`);
  console.log(`Dont indexables (IDF + en_cours + résumé) : ${merged.indexable}`);
  printTable('Par source', merged.bySource);
  printTable('Par statut', merged.byStatut);
  printTable('Par famille', merged.byFamille);
  printTable('Par département', merged.byDepartement, false);

  // Matrice famille × département
  const matrix: Record<string, Record<string, number>> = {};
  for (const a of all) {
    const f = a.famille ?? 'inconnu';
    const d = a.departement ?? 'inconnu';
    matrix[f] ??= {};
    matrix[f][d] = (matrix[f][d] ?? 0) + 1;
  }
  console.log('\n## Matrice famille × département');
  for (const [f, deps] of Object.entries(matrix)) {
    console.log(`### ${f}`);
    for (const [d, n] of Object.entries(deps).sort((a, b) => b[1] - a[1])) {
      console.log(`  ${d.padEnd(10)} ${n}`);
    }
  }

  const outDir = path.resolve('tmp/veille-ao');
  await mkdir(outDir, { recursive: true });
  const outFile = path.join(outDir, `import-7j-${untilDate}.json`);
  await writeFile(
    outFile,
    JSON.stringify(
      {
        fenetre: { since: sinceDate, until: untilDate },
        stats: merged,
        matrix,
        sources: { boamp: boamp.stats, ted: ted.stats },
        avis: all,
      },
      null,
      2
    )
  );
  console.log(`\nÉcrit : ${outFile}`);

  if (upsert) {
    const { createVeilleAoClient, upsertAvis, recalculerEtRepareStatuts } = await import(
      './upsert'
    );
    const client = createVeilleAoClient();
    console.log('\n→ Upsert Supabase veille_ao.avis…');
    const result = await upsertAvis(client, all);
    console.log(`  upserted≈${result.upserted}`);
    if (result.errors.length) console.warn('  errors:', result.errors);
    const { sql, repaired, forcedClosed } = await recalculerEtRepareStatuts(client);
    console.log(
      `  recalcul SQL=${sql ?? '—'} · réparation JS=${repaired} · indexable forcé clôturés=${forcedClosed}`
    );
    const { revalidateAvisCache } = await import('./revalidate-avis-cache');
    const rev = await revalidateAvisCache();
    console.log(`  revalidateTag(avis): ${rev.ok ? 'OK' : 'échec'} — ${rev.detail}`);
  } else {
    console.log('\n(Dry-run) Pour écrire en base : relancer avec --upsert après migration 079.');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
