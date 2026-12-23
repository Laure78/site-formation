/**
 * Calculs d’acompte / solde — taux unique `SITE_PAIEMENT` dans `lib/site-config.ts`.
 * Montants de référence = prix facturé (formations catalogue : HT, TVA exonérée).
 * Arrondi au centime : acompte = round(total × taux) ; solde = total − acompte.
 */

import { SITE_PAIEMENT } from '@/lib/site-config';

export type VentilationAcompteSolde = {
  readonly montantTotal: number;
  readonly acompte: number;
  readonly solde: number;
  readonly tauxAcompte: number;
  readonly tauxSolde: number;
};

function assertMontantValide(montant: number): void {
  if (!Number.isFinite(montant) || montant < 0) {
    throw new Error('Le montant de référence doit être un nombre fini positif ou nul.');
  }
}

/** Convertit un montant en centimes (arrondi au centime). */
export function montantEnCentimes(montant: number): number {
  assertMontantValide(montant);
  return Math.round(montant * 100);
}

export function centimesEnMontant(centimes: number): number {
  return centimes / 100;
}

/**
 * Acompte = montant de référence × taux, arrondi au centime.
 * Le solde se déduit ensuite pour que acompte + solde = total.
 */
export function calculerAcompte(montantReference: number, tauxAcompte = SITE_PAIEMENT.tauxAcompte): number {
  if (!Number.isFinite(tauxAcompte) || tauxAcompte < 0 || tauxAcompte > 1) {
    throw new Error('Le taux d’acompte doit être compris entre 0 et 1.');
  }
  const totalCentimes = montantEnCentimes(montantReference);
  return centimesEnMontant(Math.round(totalCentimes * tauxAcompte));
}

export function calculerSolde(montantTotal: number, acompte = calculerAcompte(montantTotal)): number {
  const totalCentimes = montantEnCentimes(montantTotal);
  const acompteCentimes = montantEnCentimes(acompte);
  if (acompteCentimes > totalCentimes) {
    throw new Error('L’acompte ne peut pas dépasser le montant total.');
  }
  return centimesEnMontant(totalCentimes - acompteCentimes);
}

export function ventilerAcompteSolde(montantTotal: number): VentilationAcompteSolde {
  const acompte = calculerAcompte(montantTotal);
  const solde = calculerSolde(montantTotal, acompte);
  return {
    montantTotal: centimesEnMontant(montantEnCentimes(montantTotal)),
    acompte,
    solde,
    tauxAcompte: SITE_PAIEMENT.tauxAcompte,
    tauxSolde: SITE_PAIEMENT.tauxSolde,
  };
}
