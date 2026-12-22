import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { userHasLessonAccess } from '@/lib/lms-access';
import { publishedBlocksForLearner } from '@/lib/lms/lesson-document';

type AnswerIn = { questionId: string; selectedIndex: number };

/** POST /api/quiz/submit — score calculé serveur ; questions via service role. */
export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Non authentifié' }, { status: 401 });

  const body = await request.json().catch(() => ({}));
  const { lessonId, blockId, answers } = body as {
    lessonId?: string;
    blockId?: string;
    answers?: AnswerIn[];
  };
  if (!lessonId || !Array.isArray(answers)) {
    return NextResponse.json({ error: 'lessonId et answers requis' }, { status: 400 });
  }

  const allowed = await userHasLessonAccess(supabase, user.id, lessonId);
  if (!allowed) {
    return NextResponse.json({ error: 'Accès refusé' }, { status: 403 });
  }

  const admin = createAdminClient();
  const { data: lesson } = await admin
    .from('lessons')
    .select('module_id, type, content_text, content_url, title')
    .eq('id', lessonId)
    .maybeSingle();
  if (!lesson) return NextResponse.json({ error: 'Leçon introuvable' }, { status: 404 });

  const { data: module } = await admin
    .from('modules')
    .select('course_id')
    .eq('id', lesson.module_id)
    .maybeSingle();
  if (!module) return NextResponse.json({ error: 'Module introuvable' }, { status: 404 });

  const deduped = new Map<string, number>();
  for (const a of answers) {
    if (!a?.questionId || typeof a.selectedIndex !== 'number') continue;
    if (!Number.isInteger(a.selectedIndex) || a.selectedIndex < 0) continue;
    deduped.set(a.questionId, a.selectedIndex);
  }

  let questionsMap = new Map<string, { id: string; correct_index: number }>();
  let passPercent = 70;

  if (blockId) {
    const blocks = publishedBlocksForLearner(lesson) ?? [];
    const quiz = blocks.find((b) => b.id === blockId && b.type === 'quiz');
    const questions = Array.isArray(quiz?.data.questions) ? quiz.data.questions : [];
    passPercent = Number(quiz?.data.passPercent ?? 70) || 70;
    for (const q of questions) {
      if (!q || typeof q !== 'object') continue;
      const rec = q as Record<string, unknown>;
      const id = String(rec.id ?? '');
      if (!id) continue;
      questionsMap.set(id, { id, correct_index: Number(rec.correctIndex ?? -1) });
    }
  } else {
    const { data: questions } = await admin
      .from('quiz_questions')
      .select('id, correct_index')
      .eq('lesson_id', lessonId);
    questionsMap = new Map((questions ?? []).map((q) => [q.id, q]));
  }

  let correctCount = 0;
  const total = questionsMap.size;

  for (const [questionId, selectedIndex] of deduped) {
    const q = questionsMap.get(questionId);
    if (q && selectedIndex === q.correct_index) correctCount += 1;
  }

  const scorePercent = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const passed = scorePercent >= passPercent;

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

    const { data: mods } = await admin.from('modules').select('id').eq('course_id', module.course_id);
    const modIds = (mods ?? []).map((m) => m.id);
    const { data: allLessons } = await admin.from('lessons').select('id').in('module_id', modIds);
    const totalLessons = (allLessons ?? []).length;
    const lessonIds = (allLessons ?? []).map((l) => l.id);
    const { data: progress } = await admin
      .from('lesson_progress')
      .select('lesson_id')
      .eq('user_id', user.id)
      .eq('completed', true)
      .in('lesson_id', lessonIds);
    const completedCount = (progress ?? []).length;
    const percent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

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
