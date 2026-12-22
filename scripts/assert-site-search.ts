/**
 * Recette pertinence + exclusions de l’index de recherche interne.
 * Usage : npx tsx scripts/assert-site-search.ts
 */
import assert from 'node:assert/strict';
import { buildSiteSearchDocuments } from '../lib/site-search/build-index';
import { createSiteSearchEngine } from '../lib/site-search/engine';
import { canonicalizeSearchHref } from '../lib/site-search/href';
import { expandBtpQuery } from '../lib/site-search/synonyms';
import { clampSearchQuery, normalizeSearchText } from '../lib/site-search/normalize';

const documents = buildSiteSearchDocuments();
const engine = createSiteSearchEngine(documents);
const hrefs = new Set(documents.map((doc) => doc.href));

function topHrefs(query: string, limit = 8): string[] {
  return engine.search(query, { limit }).results.map((hit) => hit.href);
}

function assertTopIncludes(query: string, expected: string[], within = 3) {
  const top = topHrefs(query, Math.max(within, 8)).slice(0, within);
  const ok = expected.some((href) => top.includes(href));
  assert.ok(
    ok,
    `« ${query} » : attendu l’une de [${expected.join(', ')}] dans le top ${within}, obtenu [${top.join(', ')}]`,
  );
}

function section(name: string) {
  console.log(`\n✓ ${name}`);
}

section('index public');
assert.ok(documents.length >= 40, `index trop petit (${documents.length})`);
for (const doc of documents) {
  assert.equal(canonicalizeSearchHref(doc.href), doc.href, `href non canonique : ${doc.href}`);
  assert.ok(!doc.href.startsWith('/admin'), doc.href);
  assert.ok(!doc.href.startsWith('/espace-apprenant'), doc.href);
  assert.ok(!doc.href.startsWith('/api'), doc.href);
  assert.ok(!doc.href.includes('referent-ia-btp'), doc.href);
  assert.notEqual(doc.href, '/formation-ia-charpentier-menuisier-btp');
  assert.notEqual(doc.href, '/formation-ia-assistante-btp');
}
assert.ok(hrefs.has('/formation-ia-charpentier-btp'));
assert.ok(hrefs.has('/formation-ia-assistante-administrative-btp'));
assert.ok(hrefs.has('/formation-ia-btp'));
assert.ok(hrefs.has('/formation-chatgpt-btp'));
assert.ok(hrefs.has('/formations/ia-conduite-travaux-suivi-chantier'));
assert.ok(hrefs.has('/formations/ia-maitrise-oeuvre'));
assert.ok(hrefs.has('/formation-ia-btp-lyon'));
assert.ok(hrefs.has('/formation-ia-btp-rennes'));
assert.ok(hrefs.has('/formation-ia-btp-nantes'));
assert.ok(hrefs.has('/formation-ia-btp-bordeaux'));
assert.ok(hrefs.has('/financement-formation'));
assert.ok(hrefs.has('/ia-analyse-dce-btp'));
assert.ok(hrefs.has('/ressources/guide-ia-btp'));

section('normalisation');
assert.equal(normalizeSearchText('Formation IA BTP'), normalizeSearchText('formation ia btp'));
assert.equal(normalizeSearchText('maîtrise d’œuvre'), 'maitrise d oeuvre');
assert.equal(normalizeSearchText("maitrise d'oeuvre"), 'maitrise d oeuvre');
assert.ok(expandBtpQuery('MOEX').includes('execution'));
assert.ok(!expandBtpQuery('MOEX').split(' ').includes('moe'));
assert.ok(expandBtpQuery('MOE').includes('maitrise'));
assert.ok(!expandBtpQuery('AMO').includes('maitrise d oeuvre') || expandBtpQuery('AMO').includes('assistance'));

section('synonymes distincts');
assert.notEqual(expandBtpQuery('MOE'), expandBtpQuery('MOEX'));
assert.notEqual(expandBtpQuery('MOA'), expandBtpQuery('AMO'));

section('requêtes de recette');
assertTopIncludes('Formation IA BTP', ['/formation-ia-btp', '/formations']);
assertTopIncludes('formation ia btp', ['/formation-ia-btp', '/formations']);
assertTopIncludes('Formation intelligence artificielle bâtiment', ['/formation-ia-btp', '/formations']);
assertTopIncludes('Formation ChatGPT', ['/formation-chatgpt-btp', '/formations/ia-batiment-travaux-publics']);
assertTopIncludes('Formation IA Lyon', ['/formation-ia-btp-lyon']);
assertTopIncludes('Formation IA Rennes', ['/formation-ia-btp-rennes']);
assertTopIncludes('Formation IA Nantes', ['/formation-ia-btp-nantes']);
assertTopIncludes('Formation IA Bordeaux', ['/formation-ia-btp-bordeaux']);
assertTopIncludes('financement OPCO', ['/financement-formation', '/financement-constructys-formation-ia-btp']);
assertTopIncludes('financemant', ['/financement-formation', '/financement-constructys-formation-ia-btp']);
assertTopIncludes('CCTP', [
  '/ia-redaction-cctp',
  '/blog/analyser-cctp-ia-methode-complete-20-minutes',
  '/formations/ia-maitrise-oeuvre',
  '/formations/ia-appels-offre-btp',
]);
assertTopIncludes('CCAP', [
  '/blog/analyser-ccap-ia-btp',
  '/ressources/tuto-skill-analyse-ccap-ofc',
  '/ia-analyse-dce-btp',
]);
assert.ok(
  !topHrefs('CCAP', 3).includes('/blog/analyser-cctp-ia-methode-complete-20-minutes'),
  'CCAP ne doit pas renvoyer en priorité un contenu CCTP',
);
assert.equal(topHrefs('DCE', 3)[0], '/ia-analyse-dce-btp');
assertTopIncludes('MOE', ['/formations/ia-maitrise-oeuvre']);
assert.equal(topHrefs('MOE', 3)[0], '/formations/ia-maitrise-oeuvre');
assertTopIncludes('MOEX', [
  '/cas-clients/ia-moex-logements-collectifs',
  '/ressources/guide-maitrise-oeuvre-ia',
  '/formations/ia-maitrise-oeuvre',
]);
assertTopIncludes('DOE', [
  '/ressources/tuto-doe-dossier-ouvrages-executes',
  '/formations/ia-conduite-travaux-suivi-chantier',
  '/ia-compte-rendu-chantier',
]);
assertTopIncludes('compte-rendu chantier', [
  '/ia-compte-rendu-chantier',
  '/formations/ia-conduite-travaux-suivi-chantier',
]);
assertTopIncludes('mémoire technique', ['/blog/ia-memoire-technique-appel-offres-guide-2026']);
const memoireDoc = documents.find(
  (doc) => doc.href === '/blog/ia-memoire-technique-appel-offres-guide-2026',
);
assert.ok(memoireDoc, 'guide mémoire technique indexé');
assert.match(memoireDoc.title.toLowerCase(), /m[ée]moire technique/);
assert.ok(
  !documents.some((doc) => doc.title.startsWith('Blog ia ')),
  'aucun titre humanisé de repli pour un article blog',
);

section('géographie exclusive');
const lyonTop = topHrefs('Formation IA Lyon', 5);
assert.equal(lyonTop[0], '/formation-ia-btp-lyon');
assert.ok(!lyonTop.slice(0, 3).includes('/formation-ia-btp-nantes'));
assert.ok(!lyonTop.slice(0, 3).includes('/formation-ia-btp-bordeaux'));
assert.ok(!lyonTop.slice(0, 3).includes('/formation-ia-btp-rennes'));
const nantesTop = topHrefs('Formation IA Nantes', 5);
assert.equal(nantesTop[0], '/formation-ia-btp-nantes');
assert.ok(!nantesTop.includes('/formation-ia-btp-yvelines-78'), 'Nantes ne doit pas matcher Mantes-la-Jolie');
assert.equal(topHrefs('Formation IA Bordeaux', 3)[0], '/formation-ia-btp-bordeaux');
assert.equal(topHrefs('Formation IA Rennes', 3)[0], '/formation-ia-btp-rennes');

section('démos applications métier');
assert.ok(hrefs.has('https://app.laureolivie.fr/'));
assert.ok(hrefs.has('https://app.laureolivie.fr/outils/releve-heures'));
assertTopIncludes('relevé d’heures', ['https://app.laureolivie.fr/outils/releve-heures']);
assertTopIncludes('planning chantier', ['https://app.laureolivie.fr/outils/planning'], 8);
assertTopIncludes('application métier', [
  'https://app.laureolivie.fr/',
  'https://app.laureolivie.fr/outils/releve-heures',
  'https://app.laureolivie.fr/outils/planning',
  'https://app.laureolivie.fr/outils/devis',
  'https://app.laureolivie.fr/outils/analyse-documents',
]);
const demoDoc = documents.find((doc) => doc.href === 'https://app.laureolivie.fr/outils/devis');
assert.ok(demoDoc, 'démo devis indexée');
assert.equal(demoDoc.kind, 'demo');
assert.match(demoDoc.title.toLowerCase(), /démo interactive/);

section('cas limites');
assert.equal(engine.search('', { limit: 8 }).results.length, 0);
assert.equal(engine.search('xyzzy-inconnu-qwerty-zz', { limit: 8 }).results.length, 0);
assert.equal(engine.search('xyzzy-inconnu-qwerty-zz', { limit: 8 }).suggestions.length, 0);
const long = 'a'.repeat(200);
const clamped = clampSearchQuery(long);
assert.equal(clamped.truncated, true);
assert.equal(clamped.query.length, 120);
const xss = engine.search('<img src=x onerror=alert(1)>', { limit: 8 });
assert.ok(Array.isArray(xss.results));
assert.equal(xss.results.length, 0);
assert.ok(!JSON.stringify(xss.results).includes('<script'));
assert.ok(!JSON.stringify(xss).includes('onerror'));

console.log(`\nIndex : ${documents.length} documents`);
console.log('Tous les contrôles de recherche interne sont passés.');
