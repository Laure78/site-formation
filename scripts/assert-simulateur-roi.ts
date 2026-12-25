/**
 * Tests unitaires du simulateur ROI.
 * Usage : npx tsx scripts/assert-simulateur-roi.ts
 */
import assert from 'node:assert/strict';
import {
  calculerRoi,
  coutsRecurrentsAnnuels,
  delaiEquilibreMois,
  financementApplique,
  gainNetMinutes,
  heuresAnnuellesRapide,
  heuresAnnuellesTache,
  roiPourcent,
  sommeCoutsInitiaux,
} from '../lib/simulateur-roi/calculations';
import { creerExempleFictif, creerSaisieVide } from '../lib/simulateur-roi/defaults';
import { parseNombreFr } from '../lib/simulateur-roi/parse';
import { buildRoiPdfBytes } from '../lib/simulateur-roi/pdf';
import { buildRoiShareText } from '../lib/simulateur-roi/share';

assert.equal(parseNombreFr('40,5'), 40.5);
assert.equal(parseNombreFr('40.5'), 40.5);
assert.equal(parseNombreFr(''), null);
assert.equal(parseNombreFr('abc'), null);

assert.equal(heuresAnnuellesRapide(8, 2, 44, 0.75), 528);
assert.equal(heuresAnnuellesRapide(8, 2, 44, 0), 0);
assert.equal(heuresAnnuellesRapide(8, 2, 44, 1), 704);
assert.equal(heuresAnnuellesRapide(0, 2, 44, 0.75), 0);

assert.equal(gainNetMinutes(60, 30, 10), 20);
assert.equal(gainNetMinutes(30, 40, 10), -20);

const heuresNeg = heuresAnnuellesTache({
  tempsInitialMinutes: 30,
  tempsApresIaMinutes: 40,
  tempsControleMinutes: 10,
  occurrencesParSemaine: 1,
  collaborateurs: 1,
  semaines: 10,
  taux: 1,
});
assert.ok(heuresNeg < 0, 'gains négatifs conservés');

const exemple = creerExempleFictif();
const resultat = calculerRoi(exemple);
const i = resultat.indicateurs;

assert.equal(i.heuresAnnuelles, 528);
assert.equal(i.valorisationCentimes, 2_112_000);
assert.equal(sommeCoutsInitiaux(exemple), 298_000);
assert.equal(i.investissementInitialNetCentimes, 298_000);
assert.equal(coutsRecurrentsAnnuels(exemple), 220_800);
assert.equal(i.coutTotalAnnee1Centimes, 518_800);
assert.equal(i.valeurNetteCentimes, 1_593_200);
assert.ok(i.roiPourcent != null);
assert.equal(Math.round(i.roiPourcent * 10) / 10, 307.1);
assert.ok(i.delaiEquilibreMois != null);
assert.equal(Math.round(i.delaiEquilibreMois * 10) / 10, 1.9);
assert.equal(i.financementAppliqueCentimes, 0);

const vide = calculerRoi(creerSaisieVide());
assert.equal(vide.indicateurs.heuresAnnuelles, 0);
assert.equal(vide.indicateurs.roiPourcent, null);

const coutNul = creerSaisieVide();
coutNul.rapide = {
  collaborateurs: 2,
  heuresSemaineParCollaborateur: 1,
  coutHoraireCentimes: 4000,
  semainesTravaillees: 10,
  tauxRealisation: 1,
};
assert.equal(calculerRoi(coutNul).indicateurs.roiPourcent, null);

const financementTrop = creerExempleFictif();
financementTrop.exempleFictif = false;
financementTrop.financementConfirmeCentimes = 999_999_00;
const plafond = financementApplique(financementTrop);
assert.equal(plafond.depasse, true);
assert.equal(plafond.applique, sommeCoutsInitiaux(financementTrop));
assert.ok(calculerRoi(financementTrop).alertes.some((a) => a.code === 'financement-plafond'));

const rampe = creerExempleFictif();
rampe.exempleFictif = false;
rampe.monteeEnCharge.active = true;
const rampeRes = calculerRoi(rampe);
const moyenne = (0.25 + 0.5 + 0.75 + 9) / 12;
assert.equal(rampeRes.indicateurs.heuresAnnuelles, Math.round(528 * moyenne * 10000) / 10000);
assert.equal(rampeRes.projection[0]?.coefficient, 0.25);
assert.equal(rampeRes.projection[3]?.coefficient, 1);

const multi = creerExempleFictif();
multi.exempleFictif = false;
multi.projectionAnnees = 3;
const multiRes = calculerRoi(multi);
assert.equal(multiRes.projection.length, 36);
assert.equal(multiRes.projection[0]?.coutsCentimes, 298_000 + Math.round(220_800 / 12));
assert.equal(multiRes.projection[12]?.coutsCentimes, Math.round(220_800 / 12));

const detail = creerSaisieVide();
detail.mode = 'detaille';
detail.groupes = [
  {
    id: 'g1',
    nom: 'Conducteurs de travaux',
    metier: 'conduite-travaux',
    collaborateursGroupe: 2,
    taches: [
      {
        id: 't1',
        libelle: 'Comptes rendus de chantier',
        collaborateurs: 2,
        occurrencesParSemaine: 1,
        tempsInitialMinutes: 60,
        tempsApresIaMinutes: 30,
        tempsControleMinutes: 10,
        tauxRealisation: 1,
        coutHoraireCentimes: 4000,
        semainesTravaillees: 10,
      },
    ],
  },
];
const detailRes = calculerRoi(detail);
assert.equal(detailRes.taches.length, 1);
assert.ok((detailRes.taches[0]?.heuresAnnuelles ?? 0) > 0);

detail.groupes[0]!.taches[0]!.collaborateurs = 5;
assert.ok(calculerRoi(detail).alertes.some((a) => a.code.startsWith('double-comptage')));

detail.groupes[0]!.taches = [];
assert.equal(calculerRoi(detail).indicateurs.heuresAnnuelles, 0);

const beaucoup = creerExempleFictif();
beaucoup.exempleFictif = false;
beaucoup.rapide.collaborateurs = 5000;
assert.equal(calculerRoi(beaucoup).indicateurs.heuresAnnuelles, 5000 * 2 * 44 * 0.75);

assert.equal(roiPourcent(100, 0), null);
assert.equal(delaiEquilibreMois(1000, 100, 200), null);

const pdf = buildRoiPdfBytes(exemple, resultat, '25 décembre 2026');
const pdfText = new TextDecoder().decode(pdf);
assert.ok(pdfText.startsWith('%PDF'));
assert.ok(pdfText.includes('simulation') || pdfText.includes('Estimation'));
assert.ok(pdfText.includes('devis') || pdfText.includes('indicatif') || pdfText.includes('Limites'));

const share = buildRoiShareText(exemple, resultat);
assert.ok(share.includes('528'));
assert.equal(share.includes('@'), true);
assert.equal(/sessionStorage|supabase/i.test(share), false);

const scenarios = resultat.scenarios;
assert.equal(scenarios.length, 3);
assert.ok(scenarios[0]!.indicateurs.heuresAnnuelles < scenarios[2]!.indicateurs.heuresAnnuelles);

console.log('assert-simulateur-roi : OK');
console.log({
  heures: i.heuresAnnuelles,
  valorisation: i.valorisationCentimes / 100,
  investissement: i.investissementInitialNetCentimes / 100,
  recurrents: i.coutsRecurrentsAnnuelsCentimes / 100,
  coutTotal: i.coutTotalAnnee1Centimes / 100,
  valeurNette: i.valeurNetteCentimes / 100,
  roi: i.roiPourcent,
  delai: i.delaiEquilibreMois,
});
