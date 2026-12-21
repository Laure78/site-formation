/**
 * Contrôles ciblés NIV-10 — programme 21/12/2026.
 * Usage : npx tsx scripts/assert-niv10-programme.ts
 */
import assert from 'node:assert/strict';
import { getFormationByCode } from '../data/formations';
import {
  NIV10_FAQ,
  NIV10_OBJECTIFS,
  NIV10_PROGRAMME_JOURS,
  NIV10_TARIF_MINIMUM_SESSION_HT,
  NIV10_TARIF_PARTICIPANT_HT,
  niv10DureeJourMinutes,
  niv10DureeTotaleMinutes,
  niv10ProgrammeModules,
} from '../lib/formation-niv10';
import { requireProgrammeOfc } from '../lib/programmes-ofc';
import { getFormationCatalogueSeo } from '../lib/formation-catalogue-seo';
import { getDevWebIaCatalogueProgramModules14h } from '../lib/dev-web-ia-programme-catalogue';

const formation = getFormationByCode('NIV-10');
assert.ok(formation, 'NIV-10 manquante dans data/formations');

assert.equal(NIV10_PROGRAMME_JOURS.length, 2, '2 journées');
assert.equal(niv10ProgrammeModules().length, 11, '11 modules');
assert.equal(NIV10_PROGRAMME_JOURS[0]!.modules.length, 6, '6 modules jour 1');
assert.equal(NIV10_PROGRAMME_JOURS[1]!.modules.length, 5, '5 modules jour 2');
assert.equal(niv10DureeJourMinutes('jour-1'), 420, 'jour 1 = 420 min');
assert.equal(niv10DureeJourMinutes('jour-2'), 420, 'jour 2 = 420 min');
assert.equal(niv10DureeTotaleMinutes(), 840, 'total = 840 min');
assert.equal(NIV10_OBJECTIFS.length, 6, '6 objectifs');
assert.equal(NIV10_TARIF_PARTICIPANT_HT, 620, 'tarif 620');
assert.equal(NIV10_TARIF_MINIMUM_SESSION_HT, 3100, 'minimum 3100');
assert.equal(formation!.effectifMin, 5, 'effectif min 5');
assert.equal(formation!.effectifMax, 12, 'effectif max 12');
assert.equal(formation!.tarifParticipantHt, 620, 'tarif formation 620');
assert.equal(NIV10_FAQ.length, 8, 'FAQ 8 questions');

const ofc = requireProgrammeOfc('NIV-10');
assert.equal(ofc.modules.length, 11, 'programmes-ofc : 11 modules');
assert.equal(ofc.mise_a_jour, '21/12/2026');
assert.equal(
  ofc.modules.reduce((sum, m) => sum + Number.parseInt(m.duree, 10), 0),
  840,
  'programmes-ofc total 840',
);

const seo = getFormationCatalogueSeo('NIV-10');
assert.equal(seo.h1, 'Créer et héberger une application métier BTP avec l’IA');
assert.ok(!seo.h1.includes('Créer votre outil métier BTP'), 'ancien H1 absent');

const obsolete = [
  'Cadrer et préparer son projet',
  'Structurer son projet et guider l’IA',
  'Obtenir une première version testable',
  'Relier plusieurs modules',
  'Première version testable',
];
const catalogueModules = getDevWebIaCatalogueProgramModules14h();
assert.equal(catalogueModules.length, 11, 'helper catalogue : 11 modules');

const haystack = JSON.stringify({
  ofc,
  objectifs: NIV10_OBJECTIFS,
  faq: NIV10_FAQ,
  catalogueModules,
});
for (const phrase of obsolete) {
  assert.ok(!haystack.includes(phrase), `contenu obsolète encore présent : ${phrase}`);
}

console.log('assert-niv10-programme : OK');
