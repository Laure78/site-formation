/**
 * Contrôles bloquants — acompte 30 % / solde 70 %.
 * Usage : `npx tsx scripts/assert-paiement-acompte.ts`
 */
import assert from 'node:assert/strict';
import {
  calculerAcompte,
  calculerSolde,
  ventilerAcompteSolde,
} from '../lib/paiement-acompte';
import { SITE_PAIEMENT, SITE_PAYMENT_COPY } from '../lib/site-config';

assert.equal(SITE_PAIEMENT.tauxAcompte, 0.3);
assert.equal(SITE_PAIEMENT.tauxSolde, 0.7);
assert.equal(SITE_PAIEMENT.tauxAcomptePourcent, 30);
assert.equal(SITE_PAIEMENT.tauxSoldePourcent, 70);
assert.equal(SITE_PAIEMENT.tauxAcompte + SITE_PAIEMENT.tauxSolde, 1);

const cas = [
  { total: 1000, acompte: 300, solde: 700 },
  { total: 1500, acompte: 450, solde: 1050 },
  { total: 2000, acompte: 600, solde: 1400 },
  { total: 3000, acompte: 900, solde: 2100 },
] as const;

for (const { total, acompte, solde } of cas) {
  const v = ventilerAcompteSolde(total);
  assert.equal(v.acompte, acompte, `${total} → acompte`);
  assert.equal(v.solde, solde, `${total} → solde`);
  assert.equal(v.acompte + v.solde, total, `${total} → somme`);
  assert.equal(calculerAcompte(total), acompte);
  assert.equal(calculerSolde(total), solde);
}

const centimes = [
  { total: 150.33, acompte: 45.1, solde: 105.23 },
  { total: 310.01, acompte: 93.0, solde: 217.01 },
  { total: 99.99, acompte: 30.0, solde: 69.99 },
  { total: 0.01, acompte: 0, solde: 0.01 },
  { total: 10.05, acompte: 3.02, solde: 7.03 },
  { total: 620, acompte: 186, solde: 434 },
  { total: 150, acompte: 45, solde: 105 },
  { total: 310, acompte: 93, solde: 217 },
] as const;

for (const { total, acompte, solde } of centimes) {
  const v = ventilerAcompteSolde(total);
  assert.equal(v.acompte, acompte, `${total} centimes → acompte`);
  assert.equal(v.solde, solde, `${total} centimes → solde`);
  assert.equal(Math.round((v.acompte + v.solde) * 100), Math.round(total * 100));
}

assert.match(SITE_PAYMENT_COPY.acompteSolde, /acompte de 30 %/);
assert.match(SITE_PAYMENT_COPY.acompteSolde, /solde de 70 %/);
assert.doesNotMatch(SITE_PAYMENT_COPY.acompteSolde, /100 % du prix/);
assert.doesNotMatch(SITE_PAYMENT_COPY.acompteSolde, /10 jours avant/);

console.log('assert-paiement-acompte : OK');
