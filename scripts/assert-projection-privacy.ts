import { hideIndividualResult, maskEmail, maskPersonName } from '../lib/projection-privacy';

function assert(cond: unknown, msg: string) {
  if (!cond) throw new Error(msg);
}

assert(maskPersonName('Alpha', '01', false) === 'Alpha 01', 'nom complet hors projection');
assert(maskPersonName('Alpha', '01', true) === 'Alpha 0.', 'nom masqué en projection');
assert(maskEmail('alpha01@example.test', true) === null, 'e-mail masqué');
assert(maskEmail('alpha01@example.test', false) === 'alpha01@example.test', 'e-mail visible hors projection');
assert(hideIndividualResult(12, true) === null, 'résultat individuel masqué');
assert(hideIndividualResult(12, false) === 12, 'résultat visible hors projection');

console.log('assert-projection-privacy: OK');
