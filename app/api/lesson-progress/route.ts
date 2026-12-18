import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { NextResponse } from 'next/server';
import { userHasLessonAccess } from '@/lib/lms-access';

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Non authentifié' }, { status: 401 });

  const body = await request.json().catch(() => ({}));
  const lessonId = typeof body.lessonId === 'string' ? body.lessonId : '';
  const completed = Boolean(body.completed);
  if (!lessonId) return NextResponse.json({ error: 'lessonId requis' }, { status: 400 });

  const allowed = await userHasLessonAccess(supabase, user.id, lessonId);
  if (!allowed) {
    return NextResponse.json({ error: 'Accès refusé' }, { status: 403 });
  }

  // Après durcissement RLS : écritures progression / enrollment via service role
  // (contrôle d’accès déjà validé ci-dessus).
  const admin = createAdminClient();

  const { error: upsertError } = await admin.from('lesson_progress').upsert(
    {
      user_id: user.id,
      lesson_id: lessonId,
      completed,
      completed_at: completed ? new Date().toISOString() : null,
    },
    { onConflict: 'user_id,lesson_id' }
  );

  if (upsertError) {
    console.error('[lesson-progress]', upsertError.message);
    return NextResponse.json({ error: 'Enregistrement impossible' }, { status: 500 });
  }

  const { data: lesson } = await admin
    .from('lessons')
    .select('module_id')
    .eq('id', lessonId)
    .maybeSingle();
  if (!lesson) return NextResponse.json({ ok: true });

  const { data: module } = await admin
    .from('modules')
    .select('course_id')
    .eq('id', lesson.module_id)
    .maybeSingle();
  if (!module) return NextResponse.json({ ok: true });

  const { data: mods } = await admin
    .from('modules')
    .select('id')
    .eq('course_id', module.course_id);
  const modIds = (mods ?? []).map((m) => m.id);
  const { data: lessons } = await admin.from('lessons').select('id').in('module_id', modIds);
  const totalLessons = (lessons ?? []).length;
  if (totalLessons === 0) return NextResponse.json({ ok: true });

  const lessonIds = (lessons ?? []).map((l) => l.id);
  const { data: progress } = await admin
    .from('lesson_progress')
    .select('lesson_id')
    .eq('user_id', user.id)
    .eq('completed', true)
    .in('lesson_id', lessonIds);

  const completedCount = (progress ?? []).length;
  const percent = Math.round((completedCount / totalLessons) * 100);

  await admin
    .from('enrollments')
    .update({ progress_percent: percent })
    .eq('user_id', user.id)
    .eq('course_id', module.course_id);

  return NextResponse.json({ ok: true, progress_percent: percent });
}
