/**
 * Auto-inscription à un cours : refusée.
 * L’accès LMS vient d’une invitation / inscription déjà créée côté administration.
 */
export function canSelfEnrollInFreeCourse(): boolean {
  return false;
}

export type EnrollFreeDecision =
  | { action: 'login' }
  | { action: 'deny' }
  | { action: 'redirect-course' };

export function decideEnrollFreeAccess(input: {
  authenticated: boolean;
  accountActive: boolean;
  alreadyEnrolled: boolean;
}): EnrollFreeDecision {
  if (!input.authenticated) return { action: 'login' };
  if (!input.accountActive) return { action: 'deny' };
  if (input.alreadyEnrolled) return { action: 'redirect-course' };
  return { action: 'deny' };
}
