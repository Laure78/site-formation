import type { SupabaseClient } from '@supabase/supabase-js';

/**
 * MFA TOTP : préparée, jamais obligatoire tant qu’aucun facteur n’est vérifié.
 * Si un facteur existe, la session doit atteindre aal2.
 */
export async function sessionNeedsMfaChallenge(
  supabase: SupabaseClient
): Promise<boolean> {
  const { data, error } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  if (error || !data) return false;
  return data.nextLevel === 'aal2' && data.currentLevel !== 'aal2';
}

export function mfaChallengePath(nextPath: string): string {
  const next = nextPath.startsWith('/') ? nextPath : '/espace-apprenant';
  return `/auth/mfa?next=${encodeURIComponent(next)}`;
}
