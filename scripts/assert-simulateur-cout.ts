/**
 * Tests tarifaires du simulateur de coût.
 * Usage : npx tsx scripts/assert-simulateur-cout.ts
 */
import assert from 'node:assert/strict';
import { getSimulateurProgrammes } from '../lib/simulateur-cout/catalogue';
import { calculerCoutFormation, recalculerCoutFormationServeur } from '../lib/simulateur-cout/engine';
import { formatEuroHtFromCentimes, formatEuroHtFromCentimesArrondis } from '../lib/simulateur-cout/money';
import { parseParticipants } from '../lib/simulateur-cout/participants';
import { repartirGroupes } from '../lib/simulateur-cout/groups';
import { buildSimulateurDevisHref } from '../lib/simulateur-cout/devis';
import { buildDirectionShareText } from '../lib/simulateur-cout/share';

const programmes = getSimulateurProgrammes(new Date('2026-12-24T12:00:00+01:00'));
const niv01 = programmes.find((item) => item.id === 'NIV-01');
const niv02 = programmes.find((item) => item.id === 'NIV-02');
const niv10 = programmes.find((item) => item.id === 'NIV-10');

assert.ok(niv01, 'NIV-01 publié');
assert.ok(niv02, 'NIV-02 publié');
assert.ok(niv10, 'NIV-10 publié');
assert.equal(niv01.tarifParticipantCentimes, 15000);
assert.equal(niv02.tarifParticipantCentimes, 31000);
assert.equal(niv10.tarifParticipantCentimes, 62000);
assert.equal(niv01.effectifMin, 8);
assert.equal(niv02.effectifMin, 5);
assert.equal(niv10.minFacturationCentimes, 310000);

function calc(
  programmeId: string,
  participants: unknown,
  modalite: 'intra' | 'collective',
  dureeHeures?: number,
) {
  return calculerCoutFormation(programmes, {
    programmeId,
    participants,
    modalite,
    dureeHeures: dureeHeures ?? null,
  });
}

for (const [n, euros] of [
  [8, 1200],
  [10, 1500],
  [12, 1800],
] as const) {
  const intra = calc('NIV-01', n, 'intra');
  assert.equal(intra.statut, 'calcule', `4 h intra ${n}`);
  assert.equal(intra.budgetCentimes, euros * 100);
  const collective = calc('NIV-01', n, 'collective');
  assert.equal(collective.budgetCentimes, euros * 100);
}

for (const [n, euros] of [
  [5, 1550],
  [6, 1860],
  [8, 2480],
  [10, 3100],
  [12, 3720],
] as const) {
  const result = calc('NIV-02', n, 'intra');
  assert.equal(result.statut, 'calcule', `7 h ${n}`);
  assert.equal(result.budgetCentimes, euros * 100);
}

for (const [n, euros] of [
  [5, 3100],
  [8, 4960],
  [10, 6200],
  [12, 7440],
] as const) {
  const result = calc('NIV-10', n, 'intra');
  assert.equal(result.statut, 'calcule', `14 h ${n}`);
  assert.equal(result.budgetCentimes, euros * 100);
}

const plancher = calc('NIV-10', 3, 'intra');
assert.equal(plancher.statut, 'calcule');
assert.equal(plancher.budgetCentimes, 310000);
assert.equal(plancher.minimumFacturationApplique, true);
assert.equal(plancher.coutEffectifParParticipantCentimesArrondi, 103333);
assert.equal(
  formatEuroHtFromCentimesArrondis(plancher.coutEffectifParParticipantCentimesArrondi!).replace(
    /\s/g,
    ' ',
  ),
  '1 033,33 € HT',
);

const collectifIndividuel = calc('NIV-10', 1, 'collective');
assert.equal(collectifIndividuel.statut, 'calcule');
assert.equal(collectifIndividuel.budgetCentimes, 62000);
assert.equal(collectifIndividuel.minimumFacturationApplique, false);

const collectifTrois = calc('NIV-10', 3, 'collective');
assert.equal(collectifTrois.budgetCentimes, 186000);
assert.equal(collectifTrois.minimumFacturationApplique, false);

const niv01Petit = calc('NIV-01', 4, 'intra');
assert.equal(niv01Petit.statut, 'devis');
assert.equal(niv01Petit.budgetCentimes, null);

assert.equal(parseParticipants(0).ok, false);
assert.equal(parseParticipants(-2).ok, false);
assert.equal(parseParticipants(1.5).ok, false);
assert.equal(parseParticipants('').ok, false);
assert.equal(parseParticipants(201).ok, false);

assert.equal(calc('NIV-02', 0, 'intra').statut, 'invalide');
assert.equal(calc('NIV-02', -1, 'intra').statut, 'invalide');
assert.equal(calc('NIV-02', 2.2, 'intra').statut, 'invalide');
assert.equal(calc('NIV-02', '', 'intra').statut, 'incomplet');
assert.equal(calc('NIV-02', 500, 'intra').statut, 'invalide');
assert.equal(calc('NIV-99', 8, 'intra').statut, 'programme_inconnu');
assert.equal(calc('NIV-02', 8, 'intra', 4).statut, 'format_incompatible');

const trop = calc('NIV-02', 20, 'intra');
assert.equal(trop.statut, 'devis');
assert.equal(trop.budgetCentimes, null);
assert.equal(trop.repartition?.faisable, true);
assert.deepEqual(trop.repartition?.tailles, [10, 10]);

const impossible = repartirGroupes(13, 8, 12);
assert.equal(impossible.faisable, false);
const niv01Treize = calc('NIV-01', 13, 'intra');
assert.equal(niv01Treize.statut, 'sur_mesure');

const local = calc('NIV-02', 8, 'intra');
const serveur = recalculerCoutFormationServeur(programmes, {
  programmeId: 'NIV-02',
  participants: 8,
  modalite: 'intra',
  dureeHeures: 7,
});
assert.equal(local.budgetCentimes, serveur.budgetCentimes);

const href = buildSimulateurDevisHref(local);
assert.match(href, /\/contact\?/);
assert.match(href, /participants=8/);
assert.match(href, /simulateur=ia-appels-offre-btp/);
assert.doesNotMatch(href, /2480/);

const share = buildDirectionShareText(local);
assert.match(share.replace(/\s/g, ' '), /2 480 € HT/);
assert.match(share, /OFC Création d'Entreprise/);
assert.doesNotMatch(share, /devis n°/i);

const shareDevis = buildDirectionShareText(trop);
assert.match(shareDevis, /Sur devis/);

assert.equal(formatEuroHtFromCentimes(248000).replace(/\s/g, ' '), '2 480 € HT');

const horaire = calc('NIV-02', 8, 'intra');
assert.equal(horaire.coutHoraireParParticipantCentimesArrondi, 4429);

console.log('OK — simulateur de coût : cas tarifaires et validations.');
