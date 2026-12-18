/**
 * Tests déterministes recherche AO (accents) + natures + géo BOAMP.
 * Usage : npx tsx scripts/assert-ao-text-search.ts
 */
import assert from 'node:assert/strict';
import { aoTextMatches, foldAoSearchText } from '../lib/ao/text-search';
import {
  natureEligibleEnCours,
  natureFromBoampFields,
  natureFromTedNoticeType,
} from '../lib/ao/nature-avis';
import {
  computeIndexable,
  computeStatut,
  resolveDepartementsBoamp,
} from '../lib/ao/normalize';
import { avisMatchesMetier } from '../lib/ao/metiers';

function section(name: string) {
  console.log(`\n✓ ${name}`);
}

section('fold accents');
assert.equal(foldAoSearchText('Étanchéité'), foldAoSearchText('ETANCHEITE'));
assert.equal(foldAoSearchText('étanchéité'), foldAoSearchText('etancheite'));
assert.ok(aoTextMatches('Travaux d’étanchéité toiture', 'etancheite'));
assert.ok(aoTextMatches('Travaux d’étanchéité toiture', 'ÉTANCHEITÉ'));
assert.ok(!aoTextMatches('Voirie et réseaux', 'etancheite'));

section('natures TED/BOAMP');
assert.equal(natureFromTedNoticeType('can-standard'), 'attribution');
assert.equal(natureFromTedNoticeType('pin-buyer'), 'preinformation');
assert.equal(natureFromTedNoticeType('cn-standard'), 'consultation');
assert.equal(natureFromTedNoticeType('cancel'), 'annulation');
assert.equal(
  natureFromBoampFields({ nature: 'AVIS D ATTRIBUTION', etat: null }),
  'attribution'
);
assert.equal(natureFromBoampFields({ nature: 'AO', etat: 'ANNULE' }), 'annulation');
assert.equal(natureEligibleEnCours('preinformation'), false);
assert.equal(natureEligibleEnCours('consultation'), true);

section('statut dérivé');
assert.equal(
  computeStatut({
    source: 'boamp',
    dateLimite: '2099-01-01T12:00:00Z',
    datePublication: '2026-01-01',
    natureAvis: 'annulation',
  }),
  'cloture'
);
assert.equal(
  computeStatut({
    source: 'decp',
    dateLimite: null,
    datePublication: '2026-01-01',
  }),
  'attribue'
);
assert.equal(
  computeStatut({
    source: 'boamp',
    dateLimite: '2020-01-01T00:00:00Z',
    datePublication: '2020-01-01',
    natureAvis: 'consultation',
  }),
  'cloture'
);

section('indexable — clôturé / attribué jamais indexable');
assert.equal(
  computeIndexable({
    statut: 'cloture',
    departement: '75',
    resume: 'Résumé IDF avec contenu.',
  }),
  false
);
assert.equal(
  computeIndexable({
    statut: 'attribue',
    departement: '78',
    resume: 'Résumé IDF avec contenu.',
  }),
  false
);
assert.equal(
  computeIndexable({
    statut: 'en_cours',
    departement: '75',
    resume: 'Résumé IDF avec contenu.',
  }),
  true
);

section('géo BOAMP — pas de lieu inventé depuis acheteur');
const onlyBuyer = resolveDepartementsBoamp({
  prestation: null,
  acheteur: ['75'],
});
assert.equal(onlyBuyer.departement, null);
assert.equal(onlyBuyer.departement_acheteur, '75');

const withPrestation = resolveDepartementsBoamp({
  prestation: ['33', '78'],
  acheteur: ['75'],
});
assert.equal(withPrestation.departement, '78'); // IDF prioritaire parmi prestations
assert.equal(withPrestation.departement_acheteur, '75');

section('métier estimé étanchéité');
assert.ok(
  avisMatchesMetier(
    { titre: 'Travaux d’étanchéité de toiture-terrasse', resume: null, cpv_principal: '45261410' },
    'etancheite'
  )
);

console.log('\nTous les asserts AO texte/nature/géo OK.');
