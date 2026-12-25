/**
 * Tests tarifaires du simulateur de coût.
 * Usage : npx tsx scripts/assert-simulateur-cout.ts
 */
import assert from 'node:assert/strict';
import { getSimulateurProgrammes } from '../lib/simulateur-cout/catalogue';
import { calculerCoutFormation, recalculerCoutFormationServeur } from '../lib/simulateur-cout/engine';
import { formatEuroHtFromCentimes } from '../lib/simulateur-cout/money';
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

function calc(programmeId: string, participants: unknown, dureeHeures?: number) {
  return calculerCoutFormation(programmes, {
    programmeId,
    participants,
    modalite: null,
    dureeHeures: dureeHeures ?? null,
  });
}

for (const [n, euros] of [
  [8, 1200],
  [10, 1500],
  [12, 1800],
] as const) {
  const result = calc('NIV-01', n);
  assert.equal(result.statut, 'calcule', `4 h ${n}`);
  assert.equal(result.budgetCentimes, euros * 100);
}

for (const [n, euros] of [
  [5, 1550],
  [6, 1860],
  [8, 2480],
  [10, 3100],
  [12, 3720],
] as const) {
  const result = calc('NIV-02', n);
  assert.equal(result.statut, 'calcule', `7 h ${n}`);
  assert.equal(result.budgetCentimes, euros * 100);
}

for (const [n, euros] of [
  [5, 3100],
  [8, 4960],
  [10, 6200],
  [12, 7440],
] as const) {
  const result = calc('NIV-10', n);
  assert.equal(result.statut, 'calcule', `14 h ${n}`);
  assert.equal(result.budgetCentimes, euros * 100);
}

const petitGroupe = calc('NIV-10', 3);
assert.equal(petitGroupe.statut, 'calcule');
assert.equal(petitGroupe.budgetCentimes, 186000);
assert.equal(petitGroupe.sousSeuilPedagogique, true);
assert.equal(petitGroupe.minimumFacturationApplique, false);

const unParticipant = calc('NIV-10', 1);
assert.equal(unParticipant.statut, 'calcule');
assert.equal(unParticipant.budgetCentimes, 62000);

const niv01Petit = calc('NIV-01', 4);
assert.equal(niv01Petit.statut, 'calcule');
assert.equal(niv01Petit.budgetCentimes, 60000);
assert.equal(niv01Petit.sousSeuilPedagogique, true);

assert.equal(parseParticipants(0).ok, false);
assert.equal(parseParticipants(-2).ok, false);
assert.equal(parseParticipants(1.5).ok, false);
assert.equal(parseParticipants('').ok, false);
assert.equal(parseParticipants(201).ok, false);

assert.equal(calc('NIV-02', 0).statut, 'invalide');
assert.equal(calc('NIV-02', -1).statut, 'invalide');
assert.equal(calc('NIV-02', 2.2).statut, 'invalide');
assert.equal(calc('NIV-02', '').statut, 'incomplet');
assert.equal(calc('NIV-02', 500).statut, 'invalide');
assert.equal(calc('NIV-99', 8).statut, 'programme_inconnu');
assert.equal(calc('NIV-02', 8, 4).statut, 'format_incompatible');

const trop = calc('NIV-02', 20);
assert.equal(trop.statut, 'devis');
assert.equal(trop.budgetCentimes, null);
assert.equal(trop.repartition?.faisable, true);
assert.deepEqual(trop.repartition?.tailles, [10, 10]);

const impossible = repartirGroupes(13, 8, 12);
assert.equal(impossible.faisable, false);
const niv01Treize = calc('NIV-01', 13);
assert.equal(niv01Treize.statut, 'sur_mesure');

const local = calc('NIV-02', 8);
const serveur = recalculerCoutFormationServeur(programmes, {
  programmeId: 'NIV-02',
  participants: 8,
  modalite: null,
  dureeHeures: 7,
});
assert.equal(local.budgetCentimes, serveur.budgetCentimes);

const href = buildSimulateurDevisHref(local);
assert.match(href, /\/contact\?/);
assert.match(href, /participants=8/);
assert.match(href, /simulateur=ia-appels-offre-btp/);
assert.doesNotMatch(href, /2480/);
assert.doesNotMatch(href, /format=/);

const share = buildDirectionShareText(local);
assert.match(share.replace(/\s/g, ' '), /2 480 € HT/);
assert.match(share, /OFC Création d'Entreprise/);
assert.doesNotMatch(share, /devis n°/i);

const shareDevis = buildDirectionShareText(trop);
assert.match(shareDevis, /Sur devis/);

assert.equal(formatEuroHtFromCentimes(248000).replace(/\s/g, ' '), '2 480 € HT');

const horaire = calc('NIV-02', 8);
assert.equal(horaire.coutHoraireParParticipantCentimesArrondi, 4429);

console.log('OK — simulateur de coût : cas tarifaires et validations.');
