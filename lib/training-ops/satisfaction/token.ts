import { hashInvitationToken } from '@/lib/invitation-token';
import type { SupabaseClient } from '@supabase/supabase-js';

const TOKEN_MAX_LEN = 80;
export const SATISFACTION_TOKEN_TTL_DAYS = 90;

export function hashSatisfactionToken(token: string): string {
  return hashInvitationToken(token);
}

export function satisfactionTokenExpiresAt(from: Date = new Date()): Date {
  const d = new Date(from);
  d.setDate(d.getDate() + SATISFACTION_TOKEN_TTL_DAYS);
  return d;
}

type SatisfactionTokenRow = {
  id: string;
  questionnaire_status: string;
  questionnaire_completed_at?: string | null;
  questionnaire_first_sent_at?: string | null;
  access_token_expires_at?: string | null;
  participant?: unknown;
};

function isExpired(row: SatisfactionTokenRow): boolean {
  const raw = row.access_token_expires_at;
  if (!raw) return false;
  return new Date(raw).getTime() < Date.now();
}

/**
 * Résout une fiche satisfaction par jeton.
 * Cherche d’abord le hash (après 093), puis le jeton en clair (transition).
 */
export async function findSatisfactionByAccessToken(
  supabase: SupabaseClient,
  token: string,
  select: string
): Promise<SatisfactionTokenRow | null> {
  if (!token || token.length > TOKEN_MAX_LEN) return null;

  const hash = hashSatisfactionToken(token);
  const hashed = await supabase
    .from('training_participant_satisfaction')
    .select(select)
    .eq('access_token_hash', hash)
    .maybeSingle();

  let row = (!hashed.error && hashed.data ? hashed.data : null) as SatisfactionTokenRow | null;

  if (!row) {
    const plain = await supabase
      .from('training_participant_satisfaction')
      .select(select)
      .eq('access_token', token)
      .maybeSingle();
    row = (plain.data ?? null) as SatisfactionTokenRow | null;
  }

  if (!row) return null;
  if (isExpired(row)) return null;
  return row;
}
