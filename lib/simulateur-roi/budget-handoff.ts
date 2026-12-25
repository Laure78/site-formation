/**
 * Reprise du budget du simulateur de coût — sessionStorage uniquement.
 * Aucun montant n’est placé dans l’URL.
 */

export const ROI_BUDGET_HANDOFF_KEY = 'ofc-roi-budget-handoff-centimes';

export function enregistrerBudgetPourRoi(centimes: number): void {
  if (typeof window === 'undefined') return;
  if (!Number.isFinite(centimes) || centimes < 0) return;
  window.sessionStorage.setItem(ROI_BUDGET_HANDOFF_KEY, String(Math.round(centimes)));
}

export function lireBudgetPourRoi(): number | null {
  if (typeof window === 'undefined') return null;
  const raw = window.sessionStorage.getItem(ROI_BUDGET_HANDOFF_KEY);
  if (!raw) return null;
  const value = Number(raw);
  if (!Number.isFinite(value) || value < 0) return null;
  return Math.round(value);
}

export function effacerBudgetPourRoi(): void {
  if (typeof window === 'undefined') return;
  window.sessionStorage.removeItem(ROI_BUDGET_HANDOFF_KEY);
}
