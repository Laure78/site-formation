import 'server-only';

import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { getProfile, isAccountActive, isAdmin, type UserRole } from '@/lib/auth';
import { userHasLessonAccess } from '@/lib/lms-access';
import { courseSitePathFromRequestPath } from '@/lib/course-file-url';
import { isPublicCourseSiteFile } from '@/lib/course-files-public';

export type CourseFileAccess =
  | { ok: true; userId: string; staff: boolean }
  | { ok: false; status: 401 | 403 };

export async function requireCourseFileSession(): Promise<CourseFileAccess> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, status: 401 };

  const profile = await getProfile(user.id);
  if (!profile || !isAccountActive(profile.account_status)) {
    return { ok: false, status: 403 };
  }

  const role = profile.role as UserRole;
  // `staff` = administrateur seulement. Un formateur passe par l’inscription
  // ou une session confiée, comme pour l’ouverture du cours.
  return { ok: true, userId: user.id, staff: isAdmin(role) };
}

async function lessonIdsForSitePath(sitePath: string): Promise<string[]> {
  const admin = createAdminClient();
  const ids = new Set<string>();

  const { data: lessons } = await admin.from('lessons').select('id, content_url').eq('content_url', sitePath);
  for (const row of lessons ?? []) ids.add(row.id);

  const { data: lessonsLike } = await admin
    .from('lessons')
    .select('id, content_url')
    .like('content_url', `%${sitePath}`);
  for (const row of lessonsLike ?? []) {
    if (typeof row.content_url === 'string' && row.content_url.includes(sitePath)) ids.add(row.id);
  }

  const { data: resources } = await admin
    .from('lesson_resources')
    .select('lesson_id, file_url')
    .eq('file_url', sitePath);
  for (const row of resources ?? []) ids.add(row.lesson_id);

  const { data: resourcesLike } = await admin
    .from('lesson_resources')
    .select('lesson_id, file_url')
    .like('file_url', `%${sitePath}`);
  for (const row of resourcesLike ?? []) {
    if (typeof row.file_url === 'string' && row.file_url.includes(sitePath)) ids.add(row.lesson_id);
  }

  return [...ids];
}

export async function canReadPrivateCourseSiteFile(
  access: Extract<CourseFileAccess, { ok: true }>,
  relativePath: string
): Promise<boolean> {
  const sitePath = courseSitePathFromRequestPath(relativePath);
  if (!sitePath || isPublicCourseSiteFile(sitePath)) return false;
  if (access.staff) return true;

  const lessonIds = await lessonIdsForSitePath(sitePath);
  if (lessonIds.length === 0) return false;

  const supabase = await createClient();
  for (const lessonId of lessonIds) {
    if (await userHasLessonAccess(supabase, access.userId, lessonId)) return true;
  }
  return false;
}

export async function canReadCourseStoragePath(
  access: Extract<CourseFileAccess, { ok: true }>,
  objectPath: string
): Promise<boolean> {
  if (!objectPath || objectPath.includes('..') || objectPath.startsWith('/')) return false;
  if (access.staff) return true;

  if (objectPath.startsWith('travaux/')) {
    const ownerId = objectPath.split('/')[1];
    return ownerId === access.userId;
  }

  const apiPath = `/api/course-storage/${objectPath}`;
  const admin = createAdminClient();
  const candidates = [apiPath, objectPath];

  const lessonIds = new Set<string>();
  for (const candidate of candidates) {
    const { data: lessons } = await admin.from('lessons').select('id, content_url').eq('content_url', candidate);
    for (const row of lessons ?? []) lessonIds.add(row.id);
    const { data: resources } = await admin
      .from('lesson_resources')
      .select('lesson_id, file_url')
      .eq('file_url', candidate);
    for (const row of resources ?? []) lessonIds.add(row.lesson_id);
  }

  const { data: looseLessons } = await admin
    .from('lessons')
    .select('id, content_url')
    .like('content_url', `%${objectPath}`);
  for (const row of looseLessons ?? []) {
    if (typeof row.content_url === 'string' && row.content_url.includes(objectPath)) lessonIds.add(row.id);
  }
  const { data: looseResources } = await admin
    .from('lesson_resources')
    .select('lesson_id, file_url')
    .like('file_url', `%${objectPath}`);
  for (const row of looseResources ?? []) {
    if (typeof row.file_url === 'string' && row.file_url.includes(objectPath)) lessonIds.add(row.lesson_id);
  }

  if (lessonIds.size === 0) return false;
  const supabase = await createClient();
  for (const lessonId of lessonIds) {
    if (await userHasLessonAccess(supabase, access.userId, lessonId)) return true;
  }
  return false;
}

const MIME: Record<string, string> = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xls: 'application/vnd.ms-excel',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ppt: 'application/vnd.ms-powerpoint',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  csv: 'text/csv',
  txt: 'text/plain',
  md: 'text/markdown',
  zip: 'application/zip',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  html: 'text/html',
  epub: 'application/epub+zip',
  ods: 'application/vnd.oasis.opendocument.spreadsheet',
};

export function mimeForCourseFile(filePath: string): string {
  const ext = filePath.split('.').pop()?.toLowerCase() ?? '';
  return MIME[ext] ?? 'application/octet-stream';
}
