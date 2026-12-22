import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { createClient } from '@/lib/supabase/server';
import { getProfile, isAccountActive } from '@/lib/auth';
import { ApprenantShell } from '@/components/espace-apprenant/ApprenantShell';
import { getApprenantFormations } from '@/lib/espace-apprenant-formations';
import { parseLessonDocument } from '@/lib/lms/lesson-document';
import { PromptBlockLearner } from '@/components/lms/blocks/PromptBlockLearner';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: 'Prompts IA',
};

export default async function ApprenantPromptsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/auth/connexion?next=/espace-apprenant/prompts');

  const profile = await getProfile(user.id);
  if (!isAccountActive(profile?.account_status)) {
    redirect('/auth/connexion?error=compte-inactif');
  }

  const formations = await getApprenantFormations(user.id);
  const courseIds = formations.map((f) => f.courseId).filter(Boolean);
  const firstName =
    profile?.full_name?.trim().split(/\s+/)[0] || user.email?.split('@')[0] || 'apprenant';

  const items: {
    courseTitle: string;
    lessonTitle: string;
    slug: string;
    data: Record<string, unknown>;
    id: string;
  }[] = [];

  if (courseIds.length > 0) {
    const { data: modules } = await supabase.from('modules').select('id, course_id, courses(title, slug)').in('course_id', courseIds);
    const moduleIds = (modules ?? []).map((m) => m.id);
    const { data: lessons } =
      moduleIds.length > 0
        ? await supabase.from('lessons').select('id, title, content_text, module_id').in('module_id', moduleIds)
        : { data: [] as { id: string; title: string; content_text: string | null; module_id: string }[] };

    const moduleById = new Map((modules ?? []).map((m) => [m.id, m]));
    for (const lesson of lessons ?? []) {
      const doc = parseLessonDocument(lesson.content_text);
      if (!doc) continue;
      const mod = moduleById.get(lesson.module_id);
      const courseRel = mod?.courses as { title?: string; slug?: string } | { title?: string; slug?: string }[] | null;
      const course = Array.isArray(courseRel) ? courseRel[0] : courseRel;
      for (const block of doc.publishedBlocks) {
        if (block.type !== 'prompt' || block.hidden) continue;
        items.push({
          id: `${lesson.id}-${block.id}`,
          courseTitle: course?.title ?? 'Formation',
          lessonTitle: lesson.title,
          slug: course?.slug ?? '',
          data: block.data,
        });
      }
    }
  }

  return (
    <ApprenantShell
      firstName={firstName}
      email={user.email}
      courses={formations.map((f) => ({ slug: f.slug, title: f.title })).filter((c) => c.slug)}
    >
      <div className="mx-auto max-w-4xl">
        <h1 className="font-display text-xl font-bold text-slate-900">Prompts IA</h1>
        <p className="mt-1 text-sm text-slate-500">
          Prompts publiés dans vos formations. Relisez et validez toujours le résultat produit par l’IA.
        </p>
        {items.length === 0 ? (
          <p className="mt-6 text-sm text-slate-500">Aucun prompt publié dans vos formations pour le moment.</p>
        ) : (
          <ul className="mt-6 space-y-4">
            {items.map((item) => (
              <li key={item.id}>
                <p className="mb-2 text-xs text-slate-500">
                  {item.courseTitle} — {item.lessonTitle}
                </p>
                <PromptBlockLearner data={item.data} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </ApprenantShell>
  );
}
