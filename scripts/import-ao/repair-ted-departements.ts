/**
 * Rattrapage départements TED manquants (NUTS 2021 + code postal).
 * Usage : npx tsx --env-file=.env.local scripts/import-ao/repair-ted-departements.ts
 */
import { AO_TED_API } from '../../lib/ao/constants';
import {
  computeIndexable,
  flattenPostalFields,
  resolveTedGeo,
} from '../../lib/ao/normalize';
import type { AoStatut } from '../../lib/ao/constants';
import { createVeilleAoClient, recalculerEtRepareStatuts } from './upsert';

const PAGE = 20;

async function sleep(ms: number) {
  await new Promise((r) => setTimeout(r, ms));
}

type TedGeoNotice = {
  'publication-number'?: string;
  'place-of-performance'?: string[];
  'place-of-performance-post-code-lot'?: string[];
  'place-of-performance-post-code-part'?: string[];
  'place-of-performance-post-code-proc'?: string[];
  'buyer-post-code'?: string | string[];
};

async function fetchTedGeo(
  idSource: string,
  attempt = 1
): Promise<{ departement: string | null; region: string | null }> {
  const body = {
    query: `publication-number = ${idSource}`,
    fields: [
      'publication-number',
      'place-of-performance',
      'place-of-performance-post-code-lot',
      'place-of-performance-post-code-part',
      'place-of-performance-post-code-proc',
      'buyer-post-code',
    ],
    limit: 5,
    scope: 'ACTIVE',
    paginationMode: 'ITERATION',
  };
  const res = await fetch(AO_TED_API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  });
  if (res.status === 429 && attempt <= 5) {
    const wait = 4000 * attempt;
    console.warn(`— 429 ${idSource}, pause ${wait} ms (essai ${attempt})`);
    await sleep(wait);
    return fetchTedGeo(idSource, attempt + 1);
  }
  if (!res.ok) {
    throw new Error(`TED HTTP ${res.status}`);
  }
  const data = (await res.json()) as { notices?: TedGeoNotice[] };
  const notice = data.notices?.[0];
  if (!notice) return { departement: null, region: null };

  const geo = resolveTedGeo({
    nutsCodes: notice['place-of-performance'],
    performancePostalCodes: flattenPostalFields(
      notice['place-of-performance-post-code-lot'],
      notice['place-of-performance-post-code-part'],
      notice['place-of-performance-post-code-proc']
    ),
    buyerPostalCodes: flattenPostalFields(notice['buyer-post-code']),
  });
  return { departement: geo.departement, region: geo.region };
}

async function main() {
  const client = createVeilleAoClient();
  const { data, error } = await client
    .from('avis')
    .select('id,source,id_source,departement,region,statut,resume,indexable')
    .eq('source', 'ted')
    .is('departement', null)
    .limit(3000);
  if (error) throw error;

  const rows = data || [];
  console.log(`TED sans département : ${rows.length}`);

  let fixed = 0;
  let skipped = 0;
  let failed = 0;

  for (let i = 0; i < rows.length; i += 1) {
    const row = rows[i] as {
      id: string;
      id_source: string;
      statut: AoStatut;
      resume: string | null;
      indexable: boolean;
      region: string | null;
    };
    try {
      if (i > 0) await sleep(1500);
      const geo = await fetchTedGeo(row.id_source);
      if (!geo.departement) {
        skipped += 1;
        continue;
      }
      const indexable = computeIndexable({
        statut: row.statut,
        departement: geo.departement,
        resume: row.resume,
      });
      const { error: upErr } = await client
        .from('avis')
        .update({
          departement: geo.departement,
          region: geo.region ?? row.region,
          indexable,
          maj_le: new Date().toISOString(),
        })
        .eq('id', row.id);
      if (upErr) throw upErr;
      fixed += 1;
      if (fixed % PAGE === 0) {
        console.log(`… ${fixed} corrigés / ${i + 1} traités`);
      }
    } catch (e) {
      failed += 1;
      console.warn(
        `— erreur ${row.id_source}:`,
        e instanceof Error ? e.message : e
      );
      await sleep(5000);
    }
  }

  const { sql, repaired } = await recalculerEtRepareStatuts(client);
  console.log(
    `Corrigés : ${fixed} · sans geo : ${skipped} · échecs : ${failed} · recalcul SQL=${sql ?? '—'} · réparation JS=${repaired}`
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
