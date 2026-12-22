import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { CourseViewer } from './CourseViewer';
import { SessionLogger } from '@/components/SessionLogger';
import { userHasCourseAccess } from '@/lib/lms-access';
import { getProfile, isAdmin } from '@/lib/auth';
import { publishedBlocksForLearner } from '@/lib/lms/lesson-document';
import { stripBlocksForLearner } from '@/lib/lms/blocks';

export default async function CoursPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ preview?: string; role?: string }>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/auth/connexion?next=/espace-apprenant');

  const { data: course } = await supabase
    .from('courses')
    .select('id, slug, title, description')
    .eq('slug', slug)
    .single();

  if (!course) notFound();

  const { data: enrollment } = await supabase
    .from('enrollments')
    .select('id, progress_percent')
    .eq('user_id', user.id)
    .eq('course_id', course.id)
    .maybeSingle();

  const hasAccess = await userHasCourseAccess(supabase, user.id, course.id);

  if (!hasAccess) {
    redirect(`/formations?course=${course.id}`);
  }

  const profile = await getProfile(user.id);
  const previewMode = sp.preview === '1' && Boolean(profile?.role && isAdmin(profile.role));

  const { data: modules } = await supabase
    .from('modules')
    .select(`
      id, title, order_index,
      lessons(id, title, type, order_index, duration_minutes, content_url, content_text)
    `)
    .eq('course_id', course.id)
    .order('order_index');

  const safeModules = (modules ?? []).map((m) => ({
    ...m,
    lessons: ((m.lessons ?? []) as {
      id: string;
      title: string;
      type: string;
      order_index: number;
      duration_minutes?: number;
      content_url?: string | null;
      content_text?: string | null;
    }[]).map((lesson) => {
      const published = publishedBlocksForLearner(lesson);
      if (!published) return { ...lesson, blocks: null };
      const trainerPreview = previewMode && sp.role === 'formateur';
      return {
        ...lesson,
        content_text: null,
        blocks: trainerPreview ? published.filter((b) => !b.hidden) : stripBlocksForLearner(published),
      };
    }),
  }));

  const lessonIds = safeModules.flatMap((m) => m.lessons.map((l) => l.id));
  const { data: resources } =
    lessonIds.length > 0
      ? await supabase
          .from('lesson_resources')
          .select('id, lesson_id, title, file_url, file_type, order_index')
          .in('lesson_id', lessonIds)
          .order('order_index')
      : { data: [] };

  const resourcesByLesson: Record<string, { id: string; title: string; file_url: string; file_type: string | null }[]> = {};
  for (const r of resources ?? []) {
    if (!resourcesByLesson[r.lesson_id]) resourcesByLesson[r.lesson_id] = [];
    resourcesByLesson[r.lesson_id].push({
      id: r.id,
      title: r.title,
      file_url: r.file_url,
      file_type: r.file_type,
    });
  }

  const { data: progress } = await supabase
    .from('lesson_progress')
    .select('lesson_id, completed')
    .eq('user_id', user.id);

  const completedIds = new Set((progress ?? []).filter((p) => p.completed).map((p) => p.lesson_id));

  const moduleIds = safeModules.map((m) => m.id);

  return (
    <div className="min-h-screen bg-slate-50">
      {previewMode ? (
        <div className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-sm text-amber-950">
          Mode prévisualisation — aucune progression n’est enregistrée.{' '}
          <a href={`/admin/formations/${course.id}`} className="font-semibold underline">
            Quitter l’aperçu
          </a>
        </div>
      ) : (
        <SessionLogger modulesConsulted={moduleIds} />
      )}
      <Suspense fallback={<p className="p-6 text-sm text-slate-500">Chargement du parcours…</p>}>
        <CourseViewer
          course={course}
          modules={safeModules}
          completedLessonIds={Array.from(completedIds)}
          enrollmentId={previewMode ? undefined : enrollment?.id}
          userId={user.id}
          progressPercent={enrollment?.progress_percent ?? 0}
          lessonResources={resourcesByLesson}
          previewMode={previewMode}
        />
      </Suspense>
    </div>
  );
}
