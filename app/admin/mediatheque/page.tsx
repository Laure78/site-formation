import Link from 'next/link';
import { createAdminClient } from '@/lib/supabase/admin';
import { requireAdminAccess } from '@/lib/admin-access';
import { toProtectedCourseFileHref } from '@/lib/course-file-url';
import { notFound } from 'next/navigation';

export default async function MediathequePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; type?: string }>;
}) {
  const access = await requireAdminAccess();
  if (!access.ok) notFound();
  const sp = await searchParams;
  const q = (sp.q ?? '').trim().toLowerCase();
  const type = (sp.type ?? '').trim().toLowerCase();

  const admin = createAdminClient();
  const { data: resources, error } = await admin
    .from('lesson_resources')
    .select('id, title, file_url, file_type, file_size, created_at, lesson_id, lessons(title, module_id, modules(course_id, courses(title)))')
    .order('created_at', { ascending: false })
    .limit(400);

  const filtered = (resources ?? []).filter((r) => {
    if (type && String(r.file_type ?? '').toLowerCase() !== type && !String(r.file_url ?? '').toLowerCase().includes(`.${type}`)) {
      return false;
    }
    if (!q) return true;
    return `${r.title ?? ''} ${r.file_url ?? ''}`.toLowerCase().includes(q);
  });

  const types = [...new Set((resources ?? []).map((r) => r.file_type).filter(Boolean))] as string[];

  return (
    <div className="p-4 md:p-8">
      <h1 className="font-display text-2xl font-bold text-slate-900">Médiathèque</h1>
      <p className="mt-1 text-sm text-slate-600">
        Fichiers déjà rattachés aux leçons. L’ajout et le remplacement se font depuis l’éditeur de leçon.
      </p>
      <form className="mt-4 flex flex-wrap gap-2">
        <input
          name="q"
          defaultValue={sp.q ?? ''}
          placeholder="Rechercher un fichier"
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm"
        />
        <select name="type" defaultValue={type} className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
          <option value="">Tous les types</option>
          {types.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <button type="submit" className="rounded-lg bg-[#377CF3] px-3 py-2 text-sm font-semibold text-white">
          Filtrer
        </button>
      </form>
      {error ? (
        <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm">Donnée indisponible.</p>
      ) : filtered.length === 0 ? (
        <p className="mt-6 text-sm text-slate-500">Aucun fichier en médiathèque pour le moment.</p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-3 py-2">Fichier</th>
                <th className="px-3 py-2">Type</th>
                <th className="px-3 py-2">Leçon</th>
                <th className="px-3 py-2">Formation</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtered.map((r) => {
                const lesson = r.lessons as
                  | { title?: string; modules?: { course_id?: string; courses?: { title?: string } | { title?: string }[] } }
                  | null;
                const courseRel = lesson?.modules?.courses;
                const courseTitle = Array.isArray(courseRel) ? courseRel[0]?.title : courseRel?.title;
                return (
                  <tr key={r.id}>
                    <td className="px-3 py-2">
                      <a href={toProtectedCourseFileHref(r.file_url)} target="_blank" rel="noopener noreferrer" className="text-[#377CF3] hover:underline">
                        {r.title}
                      </a>
                    </td>
                    <td className="px-3 py-2 text-slate-600">{r.file_type ?? '—'}</td>
                    <td className="px-3 py-2">{lesson?.title ?? '—'}</td>
                    <td className="px-3 py-2">
                      {lesson?.modules?.course_id ? (
                        <Link href={`/admin/formations/${lesson.modules.course_id}`} className="hover:underline">
                          {courseTitle ?? 'Formation'}
                        </Link>
                      ) : (
                        '—'
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
