import Link from 'next/link';
import { createAdminClient } from '@/lib/supabase/admin';
import { requireAdminAccess } from '@/lib/admin-access';
import { notFound } from 'next/navigation';
import { parseLessonDocument } from '@/lib/lms/lesson-document';

export default async function PromptsLibraryPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; categorie?: string }>;
}) {
  const access = await requireAdminAccess();
  if (!access.ok) notFound();
  const sp = await searchParams;
  const q = (sp.q ?? '').trim().toLowerCase();
  const categorie = sp.categorie ?? '';

  const admin = createAdminClient();
  const { data: lessons, error } = await admin
    .from('lessons')
    .select('id, title, content_text, module_id, modules(course_id, title, courses(id, title))')
    .limit(1000);

  const items: {
    lessonId: string;
    lessonTitle: string;
    courseId: string;
    courseTitle: string;
    moduleId: string;
    blockId: string;
    title: string;
    category: string;
    prompt: string;
  }[] = [];

  for (const lesson of lessons ?? []) {
    const doc = parseLessonDocument(lesson.content_text);
    if (!doc) continue;
    const blocks = doc.draftBlocks.length ? doc.draftBlocks : doc.publishedBlocks;
    const mod = lesson.modules as
      | { course_id?: string; title?: string; courses?: { id?: string; title?: string } | { id?: string; title?: string }[] }
      | null;
    const course = Array.isArray(mod?.courses) ? mod?.courses[0] : mod?.courses;
    for (const block of blocks) {
      if (block.type !== 'prompt') continue;
      items.push({
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        courseId: course?.id ?? mod?.course_id ?? '',
        courseTitle: course?.title ?? 'Formation',
        moduleId: lesson.module_id,
        blockId: block.id,
        title: String(block.data.title ?? 'Prompt'),
        category: String(block.data.category ?? ''),
        prompt: String(block.data.prompt ?? ''),
      });
    }
  }

  const filtered = items.filter((item) => {
    if (categorie && item.category !== categorie) return false;
    if (!q) return true;
    return `${item.title} ${item.prompt} ${item.courseTitle}`.toLowerCase().includes(q);
  });

  const categories = [...new Set(items.map((i) => i.category).filter(Boolean))];

  return (
    <div className="p-4 md:p-8">
      <h1 className="font-display text-2xl font-bold text-slate-900">Bibliothèque de prompts</h1>
      <p className="mt-1 text-sm text-slate-600">
        Prompts issus des leçons. Créez-en un nouveau depuis l’éditeur pédagogique d’une leçon.
      </p>
      <form className="mt-4 flex flex-wrap gap-2">
        <input
          name="q"
          defaultValue={sp.q ?? ''}
          placeholder="Rechercher un prompt"
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
        />
        <select name="categorie" defaultValue={categorie} className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
          <option value="">Toutes les catégories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <button type="submit" className="rounded-lg bg-[#377CF3] px-3 py-2 text-sm font-semibold text-white">
          Filtrer
        </button>
      </form>

      {error ? (
        <p className="mt-4 text-sm text-amber-900">Donnée indisponible.</p>
      ) : filtered.length === 0 ? (
        <p className="mt-6 text-sm text-slate-500">Aucun prompt publié dans les leçons pour le moment.</p>
      ) : (
        <ul className="mt-6 space-y-3">
          {filtered.map((item) => (
            <li key={`${item.lessonId}-${item.blockId}`} className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500">{item.category || 'Sans catégorie'}</p>
              <p className="font-semibold text-slate-900">{item.title}</p>
              <p className="mt-1 line-clamp-3 whitespace-pre-wrap text-sm text-slate-600">{item.prompt}</p>
              <Link
                href={`/admin/formations/${item.courseId}/modules/${item.moduleId}/lecons/${item.lessonId}`}
                className="mt-2 inline-block text-sm text-[#377CF3] hover:underline"
              >
                Ouvrir dans {item.courseTitle} — {item.lessonTitle}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
