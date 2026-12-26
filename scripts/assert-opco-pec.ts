/**
 * Tests du moteur PEC OPCO.
 * Usage : npx tsx scripts/assert-opco-pec.ts
 */
import assert from 'node:assert/strict';
import { calculerPecOpco } from '../lib/opco-pec/calcul';
import { messageCriteresEnAttente } from '../lib/opco-pec/copy';
import { OPCO_PEC_REGLES_SEED } from '../lib/opco-pec/referentiel-seed';
import { SITE_TARIFS } from '../lib/site-config';

const TARIF_7H = SITE_TARIFS.participant4hNiveau2;
const TARIF_14H = SITE_TARIFS.participant14hApprofondi;
assert.equal(TARIF_7H, 310);
assert.equal(TARIF_14H, 620);

function pec(partial: Parameters<typeof calculerPecOpco>[0]) {
  return calculerPecOpco({ usagePublic: true, ...partial });
}

assert.equal(
  OPCO_PEC_REGLES_SEED.some((regle) => regle.dispositif === 'fse-plus'),
  false,
  'aucune règle FSE+ dans le seed',
);

const cas1 = pec({
  dateDebut: '2027-03-10',
  activite: 'batiment',
  effectifSalaries: 8,
  dureeHeures: 7,
  stagiaires: 5,
  modalite: 'intra',
  coutPedagogiqueHt: 5 * TARIF_7H,
});
assert.equal(cas1.coutPedagogiqueHt, 1550);
assert.equal(cas1.priseEnChargePedagogiqueHt, 840);
assert.equal(cas1.resteAChargeHt, 710);

const cas2 = pec({
  dateDebut: '2027-03-10',
  activite: 'batiment',
  effectifSalaries: 30,
  dureeHeures: 7,
  stagiaires: 5,
  modalite: 'intra',
  coutPedagogiqueHt: 5 * TARIF_7H,
});
assert.equal(cas2.priseEnChargePedagogiqueHt, 665);
assert.equal(cas2.resteAChargeHt, 885);

const cas3 = pec({
  dateDebut: '2027-03-10',
  activite: 'travaux-publics',
  effectifSalaries: 30,
  dureeHeures: 14,
  stagiaires: 10,
  modalite: 'intra',
  coutPedagogiqueHt: 10 * TARIF_14H,
  budgetAnnuelDejaConsommeHt: 0,
});
assert.equal(cas3.coutPedagogiqueHt, 6200);
assert.equal(cas3.priseEnChargePedagogiqueHt, 3500);
assert.equal(cas3.resteAChargeHt, 2700);
assert.match(cas3.formule ?? '', /4[\s\u00a0\u202f]?480/);

const cas4 = pec({
  dateDebut: '2027-03-10',
  activite: 'travaux-publics',
  effectifSalaries: 30,
  dureeHeures: 14,
  stagiaires: 10,
  modalite: 'intra',
  coutPedagogiqueHt: 10 * TARIF_14H,
  budgetAnnuelDejaConsommeHt: 0,
  apldR: true,
});
assert.equal(cas4.priseEnChargePedagogiqueHt, 4480);
assert.equal(cas4.resteAChargeHt, 1720);

const cas5 = pec({
  dateDebut: '2027-03-10',
  activite: 'negoce',
  effectifSalaries: 8,
  dureeHeures: 7,
  stagiaires: 7,
  modalite: 'collective',
  coutPedagogiqueHt: 7 * TARIF_7H,
  budgetAnnuelDejaConsommeHt: 0,
});
assert.equal(cas5.priseEnChargePedagogiqueHt, 1300);
assert.match(cas5.formule ?? '', /1[\s\u00a0\u202f]?470/);

const cas6 = pec({
  dateDebut: '2027-03-10',
  activite: 'travaux-publics',
  effectifSalaries: 8,
  dureeHeures: 7,
  stagiaires: 5,
  modalite: 'intra',
  coutPedagogiqueHt: 5 * TARIF_7H,
  budgetAnnuelDejaConsommeHt: 0,
});
assert.equal(cas6.coutPedagogiqueHt, 1550);
assert.equal(cas6.priseEnChargePedagogiqueHt, 1120);
assert.equal(cas6.resteAChargeHt, 430);
assert.match(cas6.message ?? '', /à confirmer auprès de Constructys/);
assert.match(cas6.message ?? '', /budget annuel/);

const cas6b = pec({
  dateDebut: '2027-03-10',
  activite: 'travaux-publics',
  effectifSalaries: 30,
  dureeHeures: 7,
  stagiaires: 5,
  modalite: 'intra',
  coutPedagogiqueHt: 5 * TARIF_7H,
  budgetAnnuelDejaConsommeHt: 0,
});
assert.equal(cas6b.priseEnChargePedagogiqueHt, 1120);
assert.equal(cas6b.resteAChargeHt, 430);
assert.match(cas6b.message ?? '', /à confirmer auprès de Constructys/);

const cas7 = pec({
  dateDebut: '2027-03-10',
  activite: 'bureau-etudes',
  effectifSalaries: 8,
  dureeHeures: 7,
  stagiaires: 5,
  modalite: 'intra',
  coutPedagogiqueHt: 1550,
});
assert.equal(cas7.priseEnChargePedagogiqueHt, null);
assert.equal(cas7.message, messageCriteresEnAttente(2027));

const cas7eco = pec({
  dateDebut: '2027-03-10',
  activite: 'economiste',
  effectifSalaries: 8,
  dureeHeures: 7,
  stagiaires: 5,
  modalite: 'intra',
  coutPedagogiqueHt: 1550,
});
assert.equal(cas7eco.priseEnChargePedagogiqueHt, null);
assert.equal(cas7eco.message, messageCriteresEnAttente(2027));

const cas8 = pec({
  dateDebut: '2026-12-31',
  activite: 'batiment',
  effectifSalaries: 8,
  dureeHeures: 7,
  stagiaires: 5,
  modalite: 'intra',
  coutPedagogiqueHt: 1550,
});
assert.equal(cas8.priseEnChargePedagogiqueHt, null);
assert.notEqual(cas8.anneeBareme, 2027);
assert.equal(cas8.message, messageCriteresEnAttente(2026));

for (const effectif of [10, 11, 49, 50, 299, 300]) {
  const result = pec({
    dateDebut: '2027-03-10',
    activite: 'batiment',
    effectifSalaries: effectif,
    dureeHeures: 7,
    stagiaires: 5,
    modalite: 'collective',
    coutPedagogiqueHt: 1550,
  });
  if (effectif === 10) {
    assert.equal(result.priseEnChargePedagogiqueHt, 840, `effectif ${effectif}`);
  } else if (effectif === 11 || effectif === 49) {
    assert.equal(result.priseEnChargePedagogiqueHt, 665, `effectif ${effectif}`);
  } else if (effectif === 50 || effectif === 299) {
    assert.equal(result.priseEnChargePedagogiqueHt, 665, `effectif ${effectif}`);
    assert.equal(result.resteAChargeAConfirmer, true, `effectif ${effectif} reste`);
    assert.equal(result.resteAChargeHt, null, `effectif ${effectif} reste null`);
  } else {
    assert.equal(result.priseEnChargePedagogiqueHt, null, `effectif ${effectif}`);
    assert.equal(result.message, messageCriteresEnAttente(2027));
  }
}

console.log('OK — PEC OPCO : tests 1 à 9.');
