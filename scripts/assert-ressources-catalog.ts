/**
 * Contrôles catalogue hub `/ressources`.
 * Usage : `npx tsx scripts/assert-ressources-catalog.ts`
 */
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import path from 'node:path';
import {
  getRessourcesCatalog,
  getRessourcesCounts,
  getFeaturedRessources,
} from '../lib/ressources-catalog';
import { TUTOS } from '../lib/tutos';
import {
  getGuidesLibraryEntries,
  GUIDE_LIBRARY_DISPLAY_ORDER,
  RESSOURCES_GUIDES,
  RESSOURCES_GUIDES_FEATURED_IDS,
} from '../lib/ressources-guides';
import { getHubFeaturedGuides } from '../lib/ressources-hub-utils';
import { getRessourceFormationLink, getRessourceMetierId } from '../lib/ressources-formation';
import { getFormationByCode } from '../data/formations';

const catalog = getRessourcesCatalog();
const counts = getRessourcesCounts();
const featured = getFeaturedRessources();

assert.ok(catalog.length > 0, 'catalogue vide');
assert.equal(new Set(catalog.map((r) => r.id)).size, catalog.length, 'ids dupliqués');
assert.equal(counts.tutoriels, TUTOS.length, 'compteur tutoriels ≠ TUTOS');
assert.ok(featured.length <= 3, 'plus de 3 featured');
assert.ok(featured.length >= 1, 'aucun featured');
assert.deepEqual(
  [...RESSOURCES_GUIDES_FEATURED_IDS],
  [
    'guide-repondre-ao-btp-ofc-2026',
    'guide-conducteur-de-travaux',
    'guide-maitrise-oeuvre-ia',
  ],
  'à la une ≠ AO / CDT / MOE',
);
assert.equal(getHubFeaturedGuides().length, 3, 'hub à la une doit compter 3 guides');

for (const entry of catalog) {
  const formation = getRessourceFormationLink(
    entry.id,
    getRessourceMetierId({
      id: entry.id,
      audiences: entry.audiences,
      needs: entry.needs,
    }),
  );
  const catalogue = getFormationByCode(formation.code);
  assert.ok(catalogue, `formation absente: ${entry.id}`);
  assert.equal(formation.title, catalogue.titre, `nom catalogue ≠ titre: ${entry.id}`);
}

for (const entry of catalog) {
  assert.ok(entry.title.trim(), `titre manquant: ${entry.id}`);
  assert.ok(entry.viewUrl.trim(), `viewUrl manquant: ${entry.id}`);
  assert.ok(entry.resourceType, `type manquant: ${entry.id}`);
  assert.ok(entry.primaryAction.trim(), `primaryAction manquant: ${entry.id}`);
  assert.ok(entry.status === 'actif' || entry.status === 'a_verifier' || entry.status === 'archive');

  const blob = `${entry.title} ${entry.shortDescription}`;
  assert.equal(blob.includes('__'), false, `placeholder dans ${entry.id}`);
  assert.equal(/prêt à signer|juridiquement formels|conforme R\d+/i.test(blob), false, `promesse sensible hub: ${entry.id}`);

  if (entry.downloadUrl?.startsWith('/')) {
    const filePath = path.join(process.cwd(), 'public', entry.downloadUrl);
    assert.ok(existsSync(filePath), `fichier absent: ${entry.downloadUrl} (${entry.id})`);
  }
}

for (const guide of RESSOURCES_GUIDES) {
  if (guide.pdfHref.startsWith('/')) {
    const filePath = path.join(process.cwd(), 'public', guide.pdfHref);
    assert.ok(existsSync(filePath), `PDF guide absent: ${guide.pdfHref}`);
  }
}

assert.equal(RESSOURCES_GUIDES.length, GUIDE_LIBRARY_DISPLAY_ORDER.length, 'ordre commercial ≠ nombre de guides');
const guideHrefs = new Set(RESSOURCES_GUIDES.map((g) => g.href));
for (const href of GUIDE_LIBRARY_DISPLAY_ORDER) {
  assert.ok(guideHrefs.has(href), `GUIDE_LIBRARY_DISPLAY_ORDER : href inconnu ${href}`);
}
const ordered = getGuidesLibraryEntries();
assert.deepEqual(
  ordered.map((g) => g.href),
  [...GUIDE_LIBRARY_DISPLAY_ORDER],
  'getGuidesLibraryEntries() ne respecte pas GUIDE_LIBRARY_DISPLAY_ORDER',
);

for (const tuto of TUTOS) {
  const filePath = path.join(process.cwd(), 'public', 'ressources', 'pdf', tuto.pdfFile);
  assert.ok(existsSync(filePath), `PDF tuto absent: ${tuto.pdfFile}`);
}

console.log(
  `assert-ressources-catalog : OK (${catalog.length} ressources, ${counts.tutoriels} tutos, ${counts.skills} skills, ${featured.length} featured)`,
);
