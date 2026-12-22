import Link from 'next/link';
import { requireAdminAccess } from '@/lib/admin-access';
import { searchAdminEntities } from '@/lib/admin/global-search';

const CATEGORY_LABEL: Record<string, string> = {
  apprenant: 'Apprenants',
  formateur: 'Formateurs',
  entreprise: 'Entreprises',
  formation: 'Formations',
  session: 'Sessions',
  document: 'Documents',
};

export default async function AdminSearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const access = await requireAdminAccess();
  if (!access.ok) return null;
  const { q = '' } = await searchParams;
  const hits = await searchAdminEntities(q);
  const groups = new Map<string, typeof hits>();
  for (const hit of hits) {
    const list = groups.get(hit.category) ?? [];
    list.push(hit);
    groups.set(hit.category, list);
  }

  return (
    <div className="p-4 md:p-8">
      <h1 className="font-display text-2xl font-bold text-slate-900">Recherche</h1>
      <p className="mt-1 text-sm text-slate-600">
        Apprenants, formateurs, entreprises, formations et sessions. Résultats limités à l’administration.
      </p>
      <form className="mt-6 flex max-w-xl gap-2" action="/admin/recherche" method="get">
        <label className="sr-only" htmlFor="admin-search-q">
          Terme de recherche
        </label>
        <input
          id="admin-search-q"
          name="q"
          defaultValue={q}
          minLength={2}
          placeholder="Nom, e-mail, référence…"
          className="min-h-11 flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm"
        />
        <button type="submit" className="rounded-xl bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white">
          Rechercher
        </button>
      </form>

      {q.trim().length > 0 && q.trim().length < 2 ? (
        <p className="mt-4 text-sm text-slate-600">Saisissez au moins 2 caractères.</p>
      ) : null}

      {q.trim().length >= 2 && hits.length === 0 ? (
        <p className="mt-6 text-sm text-slate-500">Aucun résultat pour « {q.trim()} ».</p>
      ) : null}

      <div className="mt-8 space-y-6">
        {[...groups.entries()].map(([category, items]) => (
          <section key={category}>
            <h2 className="font-display text-lg font-semibold text-slate-900">
              {CATEGORY_LABEL[category] ?? category}
            </h2>
            <ul className="mt-2 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
              {items.map((hit) => (
                <li key={`${hit.category}-${hit.id}`}>
                  <Link href={hit.href} className="block px-4 py-3 hover:bg-slate-50">
                    <p className="font-medium text-slate-900">{hit.title}</p>
                    <p className="text-sm text-slate-500">{hit.subtitle || '—'}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
