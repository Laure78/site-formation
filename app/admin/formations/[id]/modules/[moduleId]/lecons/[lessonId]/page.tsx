import { notFound } from 'next/navigation';
import { createAdminClient } from '@/lib/supabase/admin';
import { requireAdminAccess } from '@/lib/admin-access';
import { LessonBlockEditor } from '@/components/admin/lms/LessonBlockEditor';
import { documentFromLesson } from '@/lib/lms/lesson-document';

export default async function ModifierLeconPage({
  params,
}: {
  params: Promise<{ id: string; moduleId: string; lessonId: string }>;
}) {
  const access = await requireAdminAccess();
  if (!access.ok) notFound();

  const { id: courseId, moduleId, lessonId } = await params;
  const admin = createAdminClient();

  const { data: course } = await admin
    .from('courses')
    .select('id, title, slug')
    .eq('id', courseId)
    .maybeSingle();
  if (!course) notFound();

  const { data: lesson } = await admin
    .from('lessons')
    .select('id, module_id, title, type, content_text, content_url, duration_minutes')
    .eq('id', lessonId)
    .maybeSingle();
  if (!lesson || lesson.module_id !== moduleId) notFound();

  const { data: modules } = await admin
    .from('modules')
    .select('id, title, order_index, lessons(id, title, order_index, module_id)')
    .eq('course_id', courseId)
    .order('order_index');

  const doc = documentFromLesson(lesson);

  return (
    <LessonBlockEditor
      courseId={course.id}
      courseTitle={course.title}
      courseSlug={course.slug}
      moduleId={moduleId}
      lessonId={lesson.id}
      initialTitle={lesson.title}
      initialDuration={lesson.duration_minutes}
      initialBlocks={doc.draftBlocks}
      initialUpdatedAt={doc.updatedAt}
      versions={doc.versions}
      modules={(modules ?? []).map((m) => ({
        id: m.id,
        title: m.title,
        lessons: (
          (m.lessons as { id: string; title: string; order_index?: number; module_id?: string }[]) ?? []
        )
          .slice()
          .sort((a, b) => (a.order_index ?? 0) - (b.order_index ?? 0))
          .map((l) => ({ id: l.id, title: l.title, moduleId: m.id })),
      }))}
    />
  );
}
