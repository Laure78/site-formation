import type { SupabaseClient } from '@supabase/supabase-js';
import { ensureEnrollment } from '@/lib/ensure-enrollment';

/** Email du compte formateur / admin à inscrire automatiquement aux formations LMS. */
export const DEFAULT_LMS_ENROLL_EMAIL = 'contact@laureolivie.fr';

/**
 * Inscrit le compte Laure (ou un email fourni) à un cours.
 * Ne crée pas de compte — l’utilisateur doit déjà exister dans Auth.
 * N’écrase jamais une progression existante.
 */
export async function enrollUserByEmail(
  supabase: SupabaseClient,
  courseId: string,
  email: string = DEFAULT_LMS_ENROLL_EMAIL,
): Promise<{ ok: boolean; error?: string }> {
  const normalized = email.trim().toLowerCase();

  const { data: profile, error: profileErr } = await supabase
    .from('profiles')
    .select('id')
    .ilike('email', normalized)
    .limit(1)
    .maybeSingle();

  if (profileErr) {
    return { ok: false, error: profileErr.message };
  }

  const userId = profile?.id as string | undefined;

  if (!userId) {
    // Fallback : profils parfois sans email synchronisé — tenter via auth n’est pas possible côté client ;
    // le trigger SQL 032 / 046 couvre le cas service_role / insert courses.
    return { ok: false, error: `Aucun profil trouvé pour ${normalized}` };
  }

  const result = await ensureEnrollment(supabase, userId, courseId);
  if (!result.ok) return { ok: false, error: result.error };
  return { ok: true };
}

/**
 * Inscrit le compte par défaut sur toutes les formations existantes.
 * À utiliser avec un client service role (bypass RLS) ou une session admin.
 */
export async function enrollDefaultAdminOnAllCourses(
  supabase: SupabaseClient,
  email: string = DEFAULT_LMS_ENROLL_EMAIL,
): Promise<{ ok: boolean; enrolled: number; totalCourses: number; error?: string }> {
  const normalized = email.trim().toLowerCase();

  const { data: profile, error: profileErr } = await supabase
    .from('profiles')
    .select('id')
    .ilike('email', normalized)
    .limit(1)
    .maybeSingle();

  if (profileErr) {
    return { ok: false, enrolled: 0, totalCourses: 0, error: profileErr.message };
  }
  if (!profile?.id) {
    return {
      ok: false,
      enrolled: 0,
      totalCourses: 0,
      error: `Aucun profil trouvé pour ${normalized}`,
    };
  }

  const { data: courses, error: coursesErr } = await supabase.from('courses').select('id');
  if (coursesErr) {
    return { ok: false, enrolled: 0, totalCourses: 0, error: coursesErr.message };
  }

  const list = courses ?? [];
  if (list.length === 0) {
    return { ok: true, enrolled: 0, totalCourses: 0 };
  }

  let enrolled = 0;
  for (const c of list) {
    const result = await ensureEnrollment(supabase, profile.id, c.id);
    if (!result.ok) {
      return {
        ok: false,
        enrolled,
        totalCourses: list.length,
        error: result.error,
      };
    }
    if (result.created) enrolled += 1;
  }

  return { ok: true, enrolled, totalCourses: list.length };
}
