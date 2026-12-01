/**
 * Recette locale des outils MCP (logique métier) — sans serveur HTTP.
 * Usage : npx tsx scripts/test-outils-chantier.mjs
 */
import {
  glossaire,
  checklist,
  trame,
  dateFin,
  compterJours,
  parseDate,
} from '../lib/outils-chantier.ts';

let ok = 0;
let ko = 0;

function assert(label, cond) {
  if (cond) {
    ok += 1;
    console.log(`✓ ${label}`);
  } else {
    ko += 1;
    console.error(`✗ ${label}`);
  }
}

// Positifs (5 scénarios)
assert('glossaire OPR', glossaire('OPR').includes('Opérations préalables'));
assert('calcul_date_fin 60 ouvrés jan 2027', dateFin('2027-01-05', 60, 'ouvres').includes('2027'));
assert('compter_jours calendaires avr-mai 2027', compterJours('2027-04-30', '2027-05-21', 'calendaires').includes('21'));
assert('checklist reception_opr', checklist('reception_opr').includes('OPR'));
assert('trame pv_levee_reserves', trame('pv_levee_reserves').includes('LEVÉE'));

// Négatifs (3 scénarios — erreurs attendues)
try {
  parseDate('2027-13-40');
  assert('date invalide doit échouer', false);
} catch {
  assert('date invalide doit échouer', true);
}
try {
  compterJours('2027-05-21', '2027-04-30', 'calendaires');
  assert('fin avant début doit échouer', false);
} catch {
  assert('fin avant début doit échouer', true);
}
assert('glossaire inconnu', glossaire('VOL_MARSEILLE').includes('absent'));

console.log(`\nRésumé : ${ok} OK, ${ko} échecs`);
process.exit(ko > 0 ? 1 : 0);