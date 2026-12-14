/**
 * Corrige les titres TED cassés (« F ») en re-téléchargeant notice-title.
 * Usage : npx tsx --env-file=.env.local scripts/import-ao/repair-ted-titres.ts
 */
import { AO_TED_API } from '../../lib/ao/constants';
import {
  decodeHtmlEntities,
  decodeHtmlEntitiesOrNull,
} from '../../lib/ao/decode-html-entities';
import { pickLocalized } from '../../lib/ao/localized';
import { buildResumeCourt } from '../../lib/ao/normalize';
import { createVeilleAoClient, recalculerEtRepareStatuts } from './upsert';

const PAGE = 20;

async function sleep(ms: number) {
  await new Promise((r) => setTimeout(r, ms));
}

async function fetchTedTitle(idSource: string, attempt = 1): Promise<string | null> {
  const body = {
    query: `publication-number = ${idSource}`,
    fields: ['publication-number', 'notice-title', 'buyer-name'],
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
    return fetchTedTitle(idSource, attempt + 1);
  }
  if (!res.ok) {
    throw new Error(`TED HTTP ${res.status}`);
  }
  const data = (await res.json()) as {
    notices?: Array<{
      'publication-number'?: string;
      'notice-title'?: Record<string, string | string[]> | string;
    }>;
  };
  const notice = data.notices?.[0];
  if (!notice) return null;
  return pickLocalized(notice['notice-title']);
}

async function main() {
  const client = createVeilleAoClient();
  const { data, error } = await client
    .from('avis')
    .select('id,source,id_source,titre,acheteur,famille,departement,date_limite,statut')
    .eq('source', 'ted')
    .or('titre.eq.F,titre.eq.f')
    .limit(2000);

  if (error) throw error;
  const rows = data ?? [];
  console.log(`Titres TED à réparer : ${rows.length}`);

  let fixed = 0;
  let failed = 0;

  for (let i = 0; i < rows.length; i += 1) {
    const row = rows[i];
    try {
      // TED rate-limit : ~1 req / 1,5 s
      if (i > 0) await sleep(1500);
      const titreRaw = await fetchTedTitle(row.id_source);
      if (!titreRaw || titreRaw.length < 3) {
        failed += 1;
        console.warn(`— skip ${row.id_source} (titre vide)`);
        continue;
      }
      const titre = decodeHtmlEntities(titreRaw);
      const acheteur = decodeHtmlEntitiesOrNull(row.acheteur);
      const resume = decodeHtmlEntities(
        buildResumeCourt({
          titre,
          acheteur,
          famille: row.famille,
          departement: row.departement,
          dateLimite: row.date_limite,
          statut: row.statut,
        })
      );
      const { error: upErr } = await client
        .from('avis')
        .update({
          titre,
          acheteur,
          resume,
          maj_le: new Date().toISOString(),
        })
        .eq('id', row.id);
      if (upErr) throw upErr;
      fixed += 1;
      if (fixed % PAGE === 0) console.log(`… ${fixed}/${rows.length}`);
    } catch (e) {
      failed += 1;
      console.warn(`— erreur ${row.id_source}:`, e instanceof Error ? e.message : e);
      await sleep(5000);
    }
  }

  const { sql, repaired } = await recalculerEtRepareStatuts(client);
  console.log(
    `Réparés : ${fixed} · échecs : ${failed} · recalcul SQL=${sql ?? '—'} · réparation JS=${repaired}`
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
