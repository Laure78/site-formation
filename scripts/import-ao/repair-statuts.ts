/**
 * Répare les statuts veille_ao.avis (attributions écrasées, échéances périmées).
 *
 * Usage :
 *   npx tsx --env-file=.env.local scripts/import-ao/repair-statuts.ts
 *   npx tsx --env-file=.env.local scripts/import-ao/repair-statuts.ts --dry-run
 *   npx tsx --env-file=.env.local scripts/import-ao/repair-statuts.ts --with-sql
 */
import { refreshAvisDerived } from '../../lib/ao/normalize';
import {
  createVeilleAoClient,
  recalculerEtRepareStatuts,
  repairStatutsFromSignals,
} from './upsert';

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const withSql = process.argv.includes('--with-sql');
  const client = createVeilleAoClient();

  if (dryRun) {
    const { data, error } = await client.from('avis').select('*').limit(8000);
    if (error) throw new Error(error.message);
    const before: Record<string, number> = {};
    const after: Record<string, number> = {};
    let toFix = 0;
    for (const row of data || []) {
      const raw = String((row as { statut?: string }).statut || '');
      before[raw] = (before[raw] || 0) + 1;
      const refreshed = refreshAvisDerived(
        row as Parameters<typeof refreshAvisDerived>[0]
      );
      after[refreshed.statut] = (after[refreshed.statut] || 0) + 1;
      if (
        refreshed.statut !== (row as { statut: string }).statut ||
        refreshed.indexable !== (row as { indexable: boolean }).indexable
      ) {
        toFix += 1;
      }
    }
    console.log('Avant :', before);
    console.log('Après :', after);
    console.log(`À corriger : ${toFix} (dry-run)`);
    return;
  }

  if (withSql) {
    const { sql, repaired, forcedClosed } = await recalculerEtRepareStatuts(client);
    console.log(
      `recalcul SQL=${sql ?? '—'} · réparation JS=${repaired} · indexable forcé clôturés=${forcedClosed}`
    );
    return;
  }

  const { scanned, updated, errors } = await repairStatutsFromSignals(client);
  console.log(`Scannés : ${scanned} · mis à jour : ${updated}`);
  if (errors.length) console.warn('Erreurs :', errors.slice(0, 10));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
