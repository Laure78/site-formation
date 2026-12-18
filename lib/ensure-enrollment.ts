import type { SupabaseClient } from '@supabase/supabase-js';

/**
 * Garantit une inscription active sans écraser la progression existante.
 * À utiliser avec un client service role (ou staff) — pas le client anon apprenant
 * une fois la migration 084 appliquée.
 */
export async function ensureEnrollment(
  admin: SupabaseClient,
  userId: string,
  courseId: string
): Promise<{ ok: true; created: boolean } | { ok: false; error: string }> {
  const { data: existing, error: selErr } = await admin
    .from('enrollments')
    .select('id')
    .eq('user_id', userId)
    .eq('course_id', courseId)
    .maybeSingle();

  if (selErr) return { ok: false, error: selErr.message };
  if (existing) return { ok: true, created: false };

  const { error: insErr } = await admin.from('enrollments').insert({
    user_id: userId,
    course_id: courseId,
    progress_percent: 0,
    status: 'active',
  });

  if (insErr) {
    // Course unique : une course concurrente a peut-être déjà créé la ligne
    if (insErr.code === '23505') return { ok: true, created: false };
    return { ok: false, error: insErr.message };
  }

  return { ok: true, created: true };
}
