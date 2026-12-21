/**
 * Tests déterministes recherche AO (accents) + natures + géo BOAMP.
 * Usage : npx tsx scripts/assert-ao-text-search.ts
 */
import assert from 'node:assert/strict';
import { aoDateForList } from '../lib/ao/display';
import { extractBoampEforms } from '../lib/ao/boamp-eforms';
import {
  isDeadlineReached,
  normalizeAoDeadlineForStorage,
  parseAoDeadline,
  pickApplicableDeadline,
} from '../lib/ao/deadline';
import { aoSearchRelevance, aoTextMatches, foldAoSearchText } from '../lib/ao/text-search';
import { isAllowedOfficialUrl } from '../lib/ao/lien-officiel';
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
import { parseAoDepartement, parseAoStatut } from '../lib/ao/queries';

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
assert.equal(
  natureFromBoampFields({
    nature: 'ATTRIBUTION',
    etat: 'INITIAL',
    typeAvis: ['10', '6'],
  }),
  'attribution'
);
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
assert.equal(withPrestation.departement, null); // plusieurs lieux : ne pas élire l’IDF
assert.equal(withPrestation.departement_acheteur, '75');

const only76 = resolveDepartementsBoamp({
  prestation: ['76'],
  acheteur: ['76', '75'],
});
assert.equal(only76.departement, '76');
assert.equal(only76.departement_acheteur, '76');

section('métier estimé étanchéité');
assert.ok(
  avisMatchesMetier(
    { titre: 'Travaux d’étanchéité de toiture-terrasse', resume: null, cpv_principal: '45261410' },
    'etancheite'
  )
);
assert.ok(
  !avisMatchesMetier(
    { titre: 'Travaux de couverture tuiles', resume: null, cpv_principal: '45261000' },
    'etancheite'
  )
);

section('échéance — horloge contrôlée');
const noon = new Date('2026-12-21T12:00:00Z');
assert.equal(isDeadlineReached('2026-12-10T12:00:00Z', noon), true);
assert.equal(isDeadlineReached('2026-12-21T12:00:00Z', noon), true);
assert.equal(isDeadlineReached('2026-12-21T12:00:01Z', noon), false);
assert.equal(isDeadlineReached('2026-12-21', noon), false); // date seule : encore le jour même
assert.equal(
  isDeadlineReached('2026-12-20', new Date('2026-12-21T08:00:00Z')),
  true
);
assert.equal(parseAoDeadline('2027-01-12+02:00')?.kind, 'date-only');
assert.equal(parseAoDeadline('2027-01-12+02:00')?.hasTime, false);
assert.equal(parseAoDeadline('2026-12-22-04:00')?.kind, 'date-only');
assert.equal(normalizeAoDeadlineForStorage('2026-12-22-04:00'), '2026-12-22');
assert.equal(normalizeAoDeadlineForStorage('2027-01-20+01:00'), '2027-01-20');
assert.equal(normalizeAoDeadlineForStorage('2026-12-22Z'), '2026-12-22');
assert.equal(
  normalizeAoDeadlineForStorage('2026-12-30T11:00:00+00:00'),
  '2026-12-30T11:00:00.000Z'
);
assert.equal(
  computeStatut({
    source: 'ted',
    dateLimite: '2026-12-10T23:00:00Z',
    datePublication: '2026-11-01',
    natureAvis: 'consultation',
    now: noon,
  }),
  'cloture'
);
assert.equal(
  computeStatut({
    source: 'boamp',
    dateLimite: null,
    datePublication: '2026-12-10',
    natureAvis: 'consultation',
    now: noon,
  }),
  'en_cours'
);

section('affichage — publication ≠ échéance');
assert.equal(
  aoDateForList({
    statut: 'en_cours',
    date_limite: null,
    date_publication: '2026-12-10',
  }),
  null
);

section('eForms BOAMP — Sotteville lieu d’exécution');
const sottevilleExtract = extractBoampEforms({
  EFORMS: {
    ContractNotice: {
      'cac:ProcurementProject': {
        'cac:RealizedLocation': {
          'cac:Address': {
            'cbc:CountrySubentityCode': { '@listName': 'nuts', '#text': 'FRD22' },
          },
        },
      },
      'cac:ProcurementProjectLot': [
        {
          'cac:ProcurementProject': {
            'cac:RealizedLocation': {
              'cac:Address': {
                'cbc:CityName': 'Sotteville-lès-Rouen',
                'cbc:PostalZone': '76300',
                'cbc:CountrySubentityCode': { '@listName': 'nuts', '#text': 'FRD22' },
              },
            },
          },
          'cac:TenderingProcess': {
            'cac:TenderSubmissionDeadlinePeriod': {
              'cbc:EndDate': '2027-01-12+01:00',
              'cbc:EndTime': '12:00:00+01:00',
            },
          },
        },
      ],
    },
  },
});
assert.equal(sottevilleExtract.departement, '76');
assert.equal(sottevilleExtract.lieuExecution, 'Sotteville-lès-Rouen');
assert.ok(sottevilleExtract.dateLimite?.includes('2027-01-12'));

section('eForms BOAMP — candidature seule');
const ratpExtract = extractBoampEforms({
  EFORMS: {
    ContractNotice: {
      'cac:ProcurementProjectLot': {
        'cac:TenderingProcess': {
          'cac:ParticipationRequestReceptionPeriod': {
            'cbc:EndDate': '2026-12-15+01:00',
            'cbc:EndTime': '10:00:00+01:00',
          },
        },
      },
    },
  },
});
assert.ok(ratpExtract.dateLimiteCandidature?.includes('2026-12-15'));
assert.equal(
  computeStatut({
    source: 'boamp',
    dateLimite: ratpExtract.dateLimite,
    datePublication: '2026-12-13',
    now: noon,
  }),
  'cloture'
);

section('pertinence titre');
assert.ok(
  aoSearchRelevance({ titre: 'Travaux d’étanchéité toiture', resume: 'Avis de travaux' }, 'etancheite') >
    aoSearchRelevance({ titre: 'Voirie', resume: 'mention etancheite administrative' }, 'etancheite')
);

section('liens officiels autorisés');
assert.equal(isAllowedOfficialUrl('https://www.boamp.fr/pages/avis/?q=idweb:26-1'), true);
assert.equal(isAllowedOfficialUrl('https://evil.example/phish'), false);
assert.equal(isAllowedOfficialUrl('javascript:alert(1)'), false);

section('paramètres — département et statut');
assert.equal(parseAoDepartement('78'), '78');
assert.equal(parseAoDepartement('zz'), null);
assert.equal(parseAoDepartement(''), null);
assert.equal(parseAoStatut('hack'), 'en_cours');
assert.equal(parseAoStatut('cloture'), 'cloture');

section('lots — échéance applicable');
assert.equal(
  pickApplicableDeadline(
    ['2026-12-10T12:00:00Z', '2027-01-15T12:00:00Z'],
    noon
  ),
  '2027-01-15T12:00:00Z'
);

console.log('\nTous les asserts AO texte/nature/géo OK.');
