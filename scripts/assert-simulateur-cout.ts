/**
 * Tests tarifaires du simulateur de coût.
 * Usage : npx tsx scripts/assert-simulateur-cout.ts
 */
import assert from 'node:assert/strict';
import { getSimulateurProgrammes } from '../lib/simulateur-cout/catalogue';
import {
  calculerCoutFormation,
  programmeCompatibleAvecFormat,
  recalculerCoutFormationServeur,
} from '../lib/simulateur-cout/engine';
import { formatEuroHtFromCentimes } from '../lib/simulateur-cout/money';
import { parseParticipants } from '../lib/simulateur-cout/participants';
import { buildSimulateurDevisHref } from '../lib/simulateur-cout/devis';
import { buildDirectionShareText } from '../lib/simulateur-cout/share';
import { SIMULATEUR_RESTE_A_CONFIRMER } from '../lib/simulateur-cout/copy';
import type {
  SimulateurActivite,
  SimulateurEffectifEntreprise,
  SimulateurEntree,
  SimulateurModalite,
} from '../lib/simulateur-cout/types';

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

function calc(entree: Partial<SimulateurEntree> & { participants?: unknown }) {
  return calculerCoutFormation(programmes, {
    programmeId: entree.programmeId ?? null,
    participants: entree.participants ?? null,
    modalite: entree.modalite ?? null,
    dureeHeures: entree.dureeHeures ?? null,
    attenteSaisieParticipants: entree.attenteSaisieParticipants,
    activite: entree.activite ?? null,
    effectifEntreprise: entree.effectifEntreprise ?? null,
    budgetOpcoDejaUtiliseHt: entree.budgetOpcoDejaUtiliseHt,
    dateDebutFormation: '2027-03-10',
  });
}

function euros(centimes: number | null): number | null {
  return centimes == null ? null : centimes / 100;
}

function assertCas(opts: {
  label: string;
  dureeHeures: 4 | 7 | 14;
  participants: number;
  modalite: SimulateurModalite;
  activite: SimulateurActivite;
  effectif: SimulateurEffectifEntreprise;
  tarif: number;
  aide: number;
  reste: number | 'a_confirmer';
  dejaUtilise?: number;
}) {
  const result = calc({
    dureeHeures: opts.dureeHeures,
    participants: opts.participants,
    modalite: opts.modalite,
    activite: opts.activite,
    effectifEntreprise: opts.effectif,
    budgetOpcoDejaUtiliseHt: opts.dejaUtilise,
  });
  assert.equal(result.statut, 'calcule', opts.label);
  assert.equal(euros(result.budgetCentimes), opts.tarif, `${opts.label} tarif`);
  assert.equal(result.aide.statut, 'estimee', `${opts.label} aide statut`);
  assert.equal(euros(result.aide.aideCentimes), opts.aide, `${opts.label} aide`);
  if (opts.reste === 'a_confirmer') {
    assert.equal(result.aide.resteAChargeAConfirmer, true, `${opts.label} reste à confirmer`);
    assert.match(SIMULATEUR_RESTE_A_CONFIRMER, /à confirmer/);
    assert.doesNotMatch(SIMULATEUR_RESTE_A_CONFIRMER, /0 €/);
  } else {
    assert.equal(result.aide.resteAChargeAConfirmer, false, `${opts.label} reste chiffré`);
    assert.equal(euros(result.aide.resteAChargeCentimes), opts.reste, `${opts.label} reste`);
  }
}

const formatSeul = calc({ dureeHeures: 7 });
assert.equal(formatSeul.tarifParticipantCentimes, 31000);
assert.equal(formatSeul.budgetCentimes, null);
assert.equal(calc({ dureeHeures: 4 }).tarifParticipantCentimes, 15000);
assert.equal(calc({ dureeHeures: 14 }).tarifParticipantCentimes, 62000);

const sansProgramme = calc({
  dureeHeures: 7,
  participants: 8,
  modalite: 'intra',
});
assert.equal(sansProgramme.statut, 'calcule');
assert.equal(euros(sansProgramme.budgetCentimes), 2480);

const huitFois150 = calc({ dureeHeures: 4, participants: 8, modalite: 'collective' });
assert.equal(huitFois150.statut, 'calcule');
assert.equal(euros(huitFois150.budgetCentimes), 1200);
assert.equal(huitFois150.budgetCentimes, 8 * 15000);

const huitFois310 = calc({ dureeHeures: 7, participants: 8, modalite: 'intra' });
assert.equal(euros(huitFois310.budgetCentimes), 2480);
assert.equal(huitFois310.budgetCentimes, 8 * 31000);

const huitFois620 = calc({ dureeHeures: 14, participants: 8, modalite: 'collective' });
assert.equal(euros(huitFois620.budgetCentimes), 4960);
assert.equal(huitFois620.budgetCentimes, 8 * 62000);

const inscriptionIndividuelle = calc({
  dureeHeures: 7,
  participants: 1,
  modalite: 'collective',
});
assert.equal(inscriptionIndividuelle.statut, 'calcule');
assert.equal(euros(inscriptionIndividuelle.budgetCentimes), 310);
assert.equal(inscriptionIndividuelle.minimumFacturationApplique, false);

const atlas2026 = calculerCoutFormation(programmes, {
  programmeId: null,
  participants: 8,
  modalite: 'intra',
  dureeHeures: 7,
  activite: 'bureau-etudes',
  effectifEntreprise: '5-10',
  dateDebutFormation: '2026-06-10',
});
assert.equal(atlas2026.aide.aideCentimes, null);
assert.match(atlas2026.aide.message ?? '', /Critères 2026 en attente|en attente/);

assertCas({
  label: 'Bâtiment 5-10 intra 7 h 5 pers.',
  dureeHeures: 7,
  participants: 5,
  modalite: 'intra',
  activite: 'batiment',
  effectif: '5-10',
  tarif: 1550,
  aide: 840,
  reste: 710,
});
assertCas({
  label: 'Bâtiment 11-24 intra 7 h 8 pers.',
  dureeHeures: 7,
  participants: 8,
  modalite: 'intra',
  activite: 'batiment',
  effectif: '11-24',
  tarif: 2480,
  aide: 665,
  reste: 1815,
});
assertCas({
  label: 'Bâtiment 5-10 intra 4 h 8 pers.',
  dureeHeures: 4,
  participants: 8,
  modalite: 'intra',
  activite: 'batiment',
  effectif: '5-10',
  tarif: 1200,
  aide: 480,
  reste: 720,
});
assertCas({
  label: 'Bâtiment 11-24 intra 14 h 5 pers.',
  dureeHeures: 14,
  participants: 5,
  modalite: 'intra',
  activite: 'batiment',
  effectif: '11-24',
  tarif: 3100,
  aide: 1330,
  reste: 1770,
});
assertCas({
  label: 'Bâtiment 5-10 collective 7 h 2 pers.',
  dureeHeures: 7,
  participants: 2,
  modalite: 'collective',
  activite: 'batiment',
  effectif: '5-10',
  tarif: 620,
  aide: 336,
  reste: 284,
});
assertCas({
  label: 'Négoce 5-10 collective 7 h 7 pers.',
  dureeHeures: 7,
  participants: 7,
  modalite: 'collective',
  activite: 'negoce',
  effectif: '5-10',
  tarif: 2170,
  aide: 1300,
  reste: 870,
});
assertCas({
  label: 'TP 11-24 intra 7 h 5 pers.',
  dureeHeures: 7,
  participants: 5,
  modalite: 'intra',
  activite: 'travaux-publics',
  effectif: '11-24',
  tarif: 1550,
  aide: 1120,
  reste: 430,
});
{
  const tpIa = calc({
    dureeHeures: 7,
    participants: 5,
    modalite: 'intra',
    activite: 'travaux-publics',
    effectifEntreprise: '11-24',
  });
  assert.match(tpIa.aide.message ?? '', /à confirmer auprès de Constructys/);
}
assertCas({
  label: 'TP 25-49 intra 14 h 12 pers.',
  dureeHeures: 14,
  participants: 12,
  modalite: 'intra',
  activite: 'travaux-publics',
  effectif: '25-49',
  tarif: 7440,
  aide: 3500,
  reste: 3940,
});
assertCas({
  label: 'TP 25-49 intra 14 h 12 pers. déjà 3500',
  dureeHeures: 14,
  participants: 12,
  modalite: 'intra',
  activite: 'travaux-publics',
  effectif: '25-49',
  tarif: 7440,
  aide: 0,
  reste: 7440,
  dejaUtilise: 3500,
});

const atlas2027 = calc({
  dureeHeures: 7,
  participants: 5,
  modalite: 'intra',
  activite: 'bureau-etudes',
  effectifEntreprise: '5-10',
});
assert.equal(atlas2027.aide.aideCentimes, null);
assert.match(atlas2027.aide.message ?? '', /Critères 2027 en attente/);

const intra4hPetit = calc({
  dureeHeures: 4,
  participants: 5,
  modalite: 'intra',
  activite: 'batiment',
  effectifEntreprise: '5-10',
});
assert.equal(intra4hPetit.statut, 'sur_mesure');
assert.match(intra4hPetit.message ?? '', /sur mesure/i);
assert.equal(intra4hPetit.budgetCentimes, null);
assert.equal(intra4hPetit.aide.aideCentimes, null);

const treize = calc({
  dureeHeures: 7,
  participants: 13,
  modalite: 'intra',
  activite: 'batiment',
  effectifEntreprise: '5-10',
});
assert.equal(treize.statut, 'devis');
assert.equal(treize.message, 'Sur devis');
assert.equal(treize.budgetCentimes, null);
assert.equal(treize.aide.aideCentimes, null);

assert.equal(programmeCompatibleAvecFormat(niv02, 4), null);
const apresChangementFormat = calc({
  programmeId: null,
  dureeHeures: 4,
  participants: 8,
  modalite: 'collective',
});
assert.equal(apresChangementFormat.tarifParticipantCentimes, 15000);
assert.equal(euros(apresChangementFormat.budgetCentimes), 1200);
assert.notEqual(apresChangementFormat.tarifParticipantCentimes, niv02.tarifParticipantCentimes);

const incompatible = calc({
  programmeId: 'NIV-02',
  dureeHeures: 4,
  participants: 8,
  modalite: 'collective',
});
assert.equal(incompatible.statut, 'format_incompatible');
assert.equal(incompatible.tarifParticipantCentimes, 15000);

const attentePlusDe12 = calc({
  dureeHeures: 7,
  participants: null,
  modalite: 'intra',
  attenteSaisieParticipants: true,
});
assert.equal(attentePlusDe12.statut, 'incomplet');
assert.equal(attentePlusDe12.budgetCentimes, null);

assert.equal(parseParticipants(0).ok, false);
assert.equal(parseParticipants(-2).ok, false);
assert.equal(parseParticipants(1.5).ok, false);
assert.equal(parseParticipants('').ok, false);
assert.equal(parseParticipants(201).ok, false);

assert.equal(calc({ dureeHeures: 7, participants: 0, modalite: 'intra' }).statut, 'invalide');
assert.equal(
  calc({ programmeId: 'NIV-99', participants: 8, dureeHeures: 7, modalite: 'intra' }).statut,
  'programme_inconnu',
);

const local = calc({
  programmeId: 'NIV-02',
  participants: 8,
  modalite: 'intra',
  dureeHeures: 7,
  activite: 'batiment',
  effectifEntreprise: '11-24',
});
const serveur = recalculerCoutFormationServeur(programmes, {
  programmeId: 'NIV-02',
  participants: 8,
  modalite: 'intra',
  dureeHeures: 7,
  activite: 'batiment',
  effectifEntreprise: '11-24',
  dateDebutFormation: '2027-03-10',
});
assert.equal(local.budgetCentimes, serveur.budgetCentimes);
assert.equal(local.aide.aideCentimes, serveur.aide.aideCentimes);

const href = buildSimulateurDevisHref(local);
assert.match(href, /\/contact\?/);
assert.match(href, /participants=8/);
assert.match(href, /simulateur=ia-appels-offre-btp/);
assert.match(href, /activite=batiment/);
assert.match(href, /effectif=11-24/);
assert.doesNotMatch(href, /2480/);
assert.doesNotMatch(href, /665/);
assert.doesNotMatch(href, /budget/i);

const share = buildDirectionShareText(local);
assert.match(share.replace(/\s/g, ' '), /2 480 € HT/);
assert.match(share, /OFC Création d'Entreprise/);
assert.match(share, /Bâtiment/);
assert.match(share, /11 à 24 salariés/);
assert.match(share, /Prise en charge estimée/);
assert.match(share, /Reste à charge estimé/);
assert.match(share, /sous réserve de l’accord de l’OPCO/);
assert.doesNotMatch(share, /devis n°/i);

const shareDevis = buildDirectionShareText(treize);
assert.match(shareDevis, /Sur devis/);

assert.equal(formatEuroHtFromCentimes(248000).replace(/\s/g, ' '), '2 480 € HT');

console.log('OK — simulateur de coût : cas tarifaires, OPCO et validations.');
