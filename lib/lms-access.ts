import type { SupabaseClient } from '@supabase/supabase-js';
import { isAccountActive, isAdmin, type UserRole } from '@/lib/auth';
import { trainerCanAccessCourseId } from '@/lib/trainer-course-access';

/**
 * Accès pédagogique à un cours :
 * inscription active, administrateur, ou formateur d’une session confiée.
 * Un formateur sans session n’ouvre aucun cours.
 */
export async function userHasCourseAccess(
  supabase: SupabaseClient,
  userId: string,
  courseId: string
): Promise<boolean> {
  const { data: profile } = await supabase
    .from('profiles')
    .select('role, account_status')
    .eq('id', userId)
    .maybeSingle();

  if (!profile || !isAccountActive(profile.account_status as string | null | undefined)) return false;

  const enrollmentQuery = await supabase
    .from('enrollments')
    .select('id, status')
    .eq('user_id', userId)
    .eq('course_id', courseId)
    .maybeSingle();

  let enrollment = enrollmentQuery.data as { id: string; status?: string } | null;
  if (enrollmentQuery.error) {
    const fallback = await supabase
      .from('enrollments')
      .select('id')
      .eq('user_id', userId)
      .eq('course_id', courseId)
      .maybeSingle();
    enrollment = fallback.data as { id: string } | null;
  }

  if (enrollment && enrollment.status !== 'cancelled') return true;

  const role = profile?.role as UserRole | undefined;
  if (role && isAdmin(role)) return true;
  if (role === 'formateur') return trainerCanAccessCourseId(userId, courseId);
  return false;
}

/** Accès via une leçon (résout le course_id). */
export async function userHasLessonAccess(
  supabase: SupabaseClient,
  userId: string,
  lessonId: string
): Promise<boolean> {
  const { data: lesson } = await supabase
    .from('lessons')
    .select('module_id')
    .eq('id', lessonId)
    .maybeSingle();
  if (!lesson) return false;

  const { data: mod } = await supabase
    .from('modules')
    .select('course_id')
    .eq('id', lesson.module_id)
    .maybeSingle();
  if (!mod) return false;

  return userHasCourseAccess(supabase, userId, mod.course_id);
}
