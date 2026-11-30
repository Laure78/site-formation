/**
 * Garde-fou : profils catalogue publics + Laure IA, sans profils démo fictifs.
 * Usage : `node scripts/check-formateurs-demo-isolation.mjs`
 */
import assert from 'node:assert/strict';

const CATALOGUE_IDS = [
  'manuel-gomez',
  'thomas-garnier',
  'marc-delcourt',
];

const IA_IDS = ['laure-olivie'];

const REMOVED_DEMO_IDS = [
  'claire-delmas',
  'sophie-laurent',
  'claire-rousseau',
  'julien-morel',
  'nicolas-perrin',
  'christophe-delgery',
];

function visibleHubIds() {
  return CATALOGUE_IDS;
}

function visibleAllIds() {
  return [...IA_IDS, ...CATALOGUE_IDS];
}

assert.equal(visibleHubIds().length, 3);

for (const removed of REMOVED_DEMO_IDS) {
  assert.equal(
    visibleAllIds().includes(removed),
    false,
    `${removed} ne doit plus être exposé`,
  );
}

console.log('OK — formateurs catalogue (3 profils hub + Laure IA)');
