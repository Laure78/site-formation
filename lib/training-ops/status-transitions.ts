import type { TrainingSessionStatus } from '@/lib/training-ops/types';

/** Transitions autorisées. L’historique n’est jamais effacé lors d’un changement. */
export const SESSION_STATUS_TRANSITIONS: Record<
  TrainingSessionStatus,
  readonly TrainingSessionStatus[]
> = {
  brouillon: ['a_preparer', 'annulee'],
  a_preparer: ['brouillon', 'planifiee', 'confirmee', 'annulee'],
  planifiee: ['a_preparer', 'confirmee', 'annulee'],
  confirmee: ['planifiee', 'en_cours', 'annulee'],
  en_cours: ['terminee', 'annulee'],
  terminee: ['cloturee', 'en_cours'],
  cloturee: [],
  annulee: ['brouillon'],
};

export function allowedSessionStatusTargets(
  current: TrainingSessionStatus
): TrainingSessionStatus[] {
  return [current, ...SESSION_STATUS_TRANSITIONS[current]];
}

export function canTransitionSessionStatus(
  from: TrainingSessionStatus,
  to: TrainingSessionStatus
): boolean {
  if (from === to) return true;
  return SESSION_STATUS_TRANSITIONS[from].includes(to);
}

export function sessionStatusDisplayLabel(status: TrainingSessionStatus): string {
  if (status === 'terminee') return 'Terminée — à clôturer';
  if (status === 'a_preparer') return 'En préparation';
  return '';
}
