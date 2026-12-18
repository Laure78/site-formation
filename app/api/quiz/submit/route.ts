import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';

type AnswerIn = { questionId: string; selectedIndex: number };

/** POST /api/quiz/submit — score calculé serveur ; questions via service role. */
export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Non authentifié' }, { status: 401 });

  const body = await request.json().catch(() => ({}));
  const { lessonId, answers } = body as {
    lessonId?: string;
    answers?: AnswerIn[];
  };
  if (!lessonId || !Array.isArray(answers)) {
    return NextResponse.json({ error: 'lessonId et answers requis' }, { status: 400 });
  }

  const { data: lesson } = await supabase
    .from('lessons')
    .select('module_id')
    .eq('id', lessonId)
    .maybeSingle();
  if (!lesson) return NextResponse.json({ error: 'Leçon introuvable' }, { status: 404 });

  const { data: module } = await supabase
    .from('modules')
    .select('course_id')
    .eq('id', lesson.module_id)
    .maybeSingle();
  if (!module) return NextResponse.json({ error: 'Module introuvable' }, { status: 404 });

  const { data: enrollment } = await supabase
    .from('enrollments')
    .select('id')
    .eq('user_id', user.id)
    .eq('course_id', module.course_id)
    .maybeSingle();
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .maybeSingle();
  const isStaff = profile?.role === 'admin' || profile?.role === 'formateur';
  if (!enrollment && !isStaff) {
    return NextResponse.json({ error: 'Accès refusé' }, { status: 403 });
  }

  // Dédupliquer : une réponse par question (la dernière gagne)
  const deduped = new Map<string, number>();
  for (const a of answers) {
    if (!a?.questionId || typeof a.selectedIndex !== 'number') continue;
    if (!Number.isInteger(a.selectedIndex) || a.selectedIndex < 0) continue;
    deduped.set(a.questionId, a.selectedIndex);
  }

  const admin = createAdminClient();
  const { data: questions } = await admin
    .from('quiz_questions')
    .select('id, correct_index')
    .eq('lesson_id', lessonId);

  const questionsMap = new Map((questions ?? []).map((q) => [q.id, q]));
  let correctCount = 0;
  const total = questionsMap.size;

  for (const [questionId, selectedIndex] of deduped) {
    const q = questionsMap.get(questionId);
    if (q && selectedIndex === q.correct_index) correctCount += 1;
  }

  const scorePercent = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const passed = scorePercent >= 70;

  await admin.from('quiz_attempts').insert({
    user_id: user.id,
    lesson_id: lessonId,
    score_percent: scorePercent,
    total_questions: total,
    correct_count: correctCount,
  });

  if (passed) {
    await admin.from('lesson_progress').upsert(
      {
        user_id: user.id,
        lesson_id: lessonId,
        completed: true,
        completed_at: new Date().toISOString(),
      },
      { onConflict: 'user_id,lesson_id' }
    );

    const { data: mods } = await admin
      .from('modules')
      .select('id')
      .eq('course_id', module.course_id);
    const modIds = (mods ?? []).map((m) => m.id);
    const { data: allLessons } = await admin
      .from('lessons')
      .select('id')
      .in('module_id', modIds);
    const totalLessons = (allLessons ?? []).length;
    const lessonIds = (allLessons ?? []).map((l) => l.id);
    const { data: progress } = await admin
      .from('lesson_progress')
      .select('lesson_id')
      .eq('user_id', user.id)
      .eq('completed', true)
      .in('lesson_id', lessonIds);
    const completedCount = (progress ?? []).length;
    const percent =
      totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

    await admin
      .from('enrollments')
      .update({ progress_percent: percent })
      .eq('user_id', user.id)
      .eq('course_id', module.course_id);
  }

  return NextResponse.json({
    ok: true,
    scorePercent,
    correctCount,
    total,
    passed,
  });
}
