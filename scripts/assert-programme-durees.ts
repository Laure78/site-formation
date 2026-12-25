/**
 * Contrôle bloquant : la somme des séquences du programme égale la durée annoncée
 * sur les 10 fiches catalogue (sources : programmes-ofc.json).
 * Usage : npx tsx scripts/assert-programme-durees.ts
 */
import { PROGRAMMES_OFC_REFS, requireProgrammeOfc } from '../lib/programmes-ofc';
import { parseDurationToMinutes } from '../lib/formation-program-module-display';

const FICHES = PROGRAMMES_OFC_REFS;

let failed = false;

console.log('\nContrôle durées programmes — 10 fiches\n');
console.log('REF\tSéquences\tSomme (min)\tDurée annoncée (min)\tOK');

for (const ref of FICHES) {
  const programme = requireProgrammeOfc(ref);
  const expectedMin = programme.duree_heures * 60;
  let totalMin = 0;
  const missing: string[] = [];

  for (const sequence of programme.modules) {
    const minutes = parseDurationToMinutes(sequence.duree);
    if (minutes == null) {
      missing.push(`${sequence.libelle} (${sequence.duree})`);
      continue;
    }
    totalMin += minutes;
  }

  const ok = missing.length === 0 && totalMin === expectedMin;
  if (!ok) failed = true;
  console.log(
    `${ref}\t${programme.modules.length}\t${totalMin}\t${expectedMin}\t${ok ? '✓' : '✗'}`,
  );
  if (missing.length > 0) {
    console.error(`  Durée illisible : ${missing.join(', ')}`);
  }
}

if (FICHES.length !== 10) {
  console.error(`Attendu 10 fiches, trouvé ${FICHES.length}.`);
  failed = true;
}

if (failed) {
  console.error(
    '\nÉcart de durée : la somme des séquences doit égaler la durée annoncée sur chaque fiche.',
  );
  process.exit(1);
}

console.log('\nSomme des séquences = durée annoncée sur les 10 fiches.');
