import type { SupabaseClient } from '@supabase/supabase-js';
import { isAccountActive, isStaffRole, type UserRole } from '@/lib/auth';

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isUuid(value: string): boolean {
  return UUID_RE.test(value);
}

/**
 * Un apprenant ne peut ouvrir un DM que vers le staff ou un pair
 * inscrit au même cours. Le staff peut écrire à un compte actif.
 */
export async function canOpenDirectConversation(
  admin: SupabaseClient,
  requester: { id: string; role: UserRole | string | null | undefined },
  otherUserId: string
): Promise<boolean> {
  if (!isUuid(otherUserId) || otherUserId === requester.id) return false;

  const { data: other } = await admin
    .from('profiles')
    .select('id, role, account_status')
    .eq('id', otherUserId)
    .maybeSingle();

  if (!other || !isAccountActive(other.account_status as string | null | undefined)) {
    return false;
  }

  const requesterStaff = isStaffRole((requester.role ?? 'apprenant') as UserRole);
  const otherStaff = isStaffRole((other.role ?? 'apprenant') as UserRole);
  if (requesterStaff || otherStaff) return true;

  const { data: mine } = await admin
    .from('enrollments')
    .select('course_id')
    .eq('user_id', requester.id);
  const myCourses = new Set((mine ?? []).map((row) => row.course_id as string));
  if (myCourses.size === 0) return false;

  const { data: theirs } = await admin
    .from('enrollments')
    .select('course_id')
    .eq('user_id', otherUserId);
  return (theirs ?? []).some((row) => myCourses.has(row.course_id as string));
}
