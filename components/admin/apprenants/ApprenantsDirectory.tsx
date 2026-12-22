'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type { ApprenantListRow } from '@/lib/admin/apprenants-dashboard';
import { RenvoyerInvitationButton } from '@/app/admin/apprenants/RenvoyerInvitationButton';
import { bulkSetLearnerAccountStatusAction } from '@/app/admin/apprenants/actions';

type DirectoryRow = ApprenantListRow & {
  createdAt: string;
  lastActivityAt: string | null;
  accountStatus: string;
  neverConnected: boolean;
  formationCount: number;
  avgProgress: number;
};

export function ApprenantsDirectory({
  rows,
  courses,
}: {
  rows: DirectoryRow[];
  courses: { id: string; title: string }[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [selected, setSelected] = useState<string[]>([]);
  const [bulkMsg, setBulkMsg] = useState<string | null>(null);
  const [bulkBusy, setBulkBusy] = useState(false);

  const q = searchParams.get('q') ?? '';
  const statut = searchParams.get('statut') ?? 'tous';
  const formation = searchParams.get('formation') ?? '';
  const sort = searchParams.get('sort') ?? 'inscription';
  const dir = searchParams.get('dir') === 'asc' ? 'asc' : 'desc';
  const pageSize = Number(searchParams.get('pageSize') ?? '25') || 25;
  const page = Number(searchParams.get('page') ?? '1') || 1;

  function update(next: Record<string, string>) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [k, v] of Object.entries(next)) {
      if (!v) params.delete(k);
      else params.set(k, v);
    }
    router.push(`${pathname}?${params.toString()}`);
  }

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    let list = rows.filter((row) => {
      if (query) {
        const hay = `${row.name} ${row.email}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      if (statut === 'invites' && row.accountStatus !== 'invited') return false;
      if (statut === 'actifs' && row.accountStatus !== 'active') return false;
      if (statut === 'suspendus' && row.accountStatus !== 'disabled') return false;
      if (statut === 'jamais' && !row.neverConnected) return false;
      if (formation && !row.enrollments.some((e) => e.title === formation)) return false;
      return true;
    });
    list = list.slice().sort((a, b) => {
      const mul = dir === 'asc' ? 1 : -1;
      if (sort === 'nom') return a.name.localeCompare(b.name, 'fr') * mul;
      if (sort === 'connexion') return ((a.lastActivityAt ?? '') > (b.lastActivityAt ?? '') ? 1 : -1) * mul;
      if (sort === 'progression') return (a.avgProgress - b.avgProgress) * mul;
      if (sort === 'formations') return (a.formationCount - b.formationCount) * mul;
      return ((a.createdAt ?? '') > (b.createdAt ?? '') ? 1 : -1) * mul;
    });
    return list;
  }, [rows, q, statut, formation, sort, dir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(page, totalPages);
  const pageRows = filtered.slice((current - 1) * pageSize, current * pageSize);

  return (
    <div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
        <label className="flex-1 text-sm">
          Rechercher par email, prénom ou nom
          <input
            defaultValue={q}
            onBlur={(e) => update({ q: e.target.value, page: '1' })}
            onKeyDown={(e) => {
              if (e.key === 'Enter') update({ q: (e.target as HTMLInputElement).value, page: '1' });
            }}
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5"
            placeholder="Rechercher par email, prénom, nom, entreprise ou tag"
          />
        </label>
        <label className="text-sm">
          Statut
          <select
            value={statut}
            onChange={(e) => update({ statut: e.target.value, page: '1' })}
            className="mt-1 block rounded-xl border border-slate-200 px-3 py-2.5"
          >
            <option value="tous">Tous</option>
            <option value="invites">Invités</option>
            <option value="actifs">Actifs</option>
            <option value="jamais">Jamais connectés</option>
            <option value="suspendus">Suspendus</option>
          </select>
        </label>
        <label className="text-sm">
          Formation
          <select
            value={formation}
            onChange={(e) => update({ formation: e.target.value, page: '1' })}
            className="mt-1 block min-w-48 rounded-xl border border-slate-200 px-3 py-2.5"
          >
            <option value="">Toutes</option>
            {courses.map((c) => (
              <option key={c.id} value={c.title}>
                {c.title}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          Trier par
          <select
            value={sort}
            onChange={(e) => update({ sort: e.target.value })}
            className="mt-1 block rounded-xl border border-slate-200 px-3 py-2.5"
          >
            <option value="inscription">Date d’inscription</option>
            <option value="connexion">Dernière connexion</option>
            <option value="nom">Nom</option>
            <option value="progression">Progression</option>
            <option value="formations">Nombre de formations</option>
          </select>
        </label>
        <button
          type="button"
          className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
          onClick={() => update({ dir: dir === 'asc' ? 'desc' : 'asc' })}
        >
          {dir === 'asc' ? 'Croissant' : 'Décroissant'}
        </button>
        <button
          type="button"
          className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
          onClick={() => router.push(pathname)}
        >
          Réinitialiser
        </button>
      </div>

      <p className="mt-4 text-sm text-slate-600">
        Résultat : <strong>{filtered.length} apprenant{filtered.length > 1 ? 's' : ''}</strong>
      </p>

      {selected.length > 0 ? (
        <div className="mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm">
          <span>
            {selected.length} sélectionné{selected.length > 1 ? 's' : ''}.
          </span>
          <button
            type="button"
            className="text-[#377CF3]"
            onClick={() => setSelected(filtered.map((r) => r.id))}
          >
            Sélectionner les {filtered.length} résultats filtrés
          </button>
          <button
            type="button"
            disabled={bulkBusy}
            className="rounded-lg border border-slate-200 px-3 py-1.5"
            onClick={() => {
              if (!confirm(`Suspendre ${selected.length} compte(s) ?`)) return;
              setBulkBusy(true);
              void bulkSetLearnerAccountStatusAction(selected, 'disabled').then((res) => {
                setBulkBusy(false);
                if (!res.ok) setBulkMsg(res.error);
                else {
                  setBulkMsg(`${res.updated} compte(s) suspendu(s).`);
                  setSelected([]);
                  router.refresh();
                }
              });
            }}
          >
            Suspendre
          </button>
          <button
            type="button"
            disabled={bulkBusy}
            className="rounded-lg border border-slate-200 px-3 py-1.5"
            onClick={() => {
              if (!confirm(`Réactiver ${selected.length} compte(s) ?`)) return;
              setBulkBusy(true);
              void bulkSetLearnerAccountStatusAction(selected, 'active').then((res) => {
                setBulkBusy(false);
                if (!res.ok) setBulkMsg(res.error);
                else {
                  setBulkMsg(`${res.updated} compte(s) réactivé(s).`);
                  setSelected([]);
                  router.refresh();
                }
              });
            }}
          >
            Réactiver
          </button>
          <button type="button" className="text-[#377CF3]" onClick={() => setSelected([])}>
            Tout désélectionner
          </button>
        </div>
      ) : null}
      {bulkMsg ? (
        <p className="mt-2 text-sm text-slate-700" role="status">
          {bulkMsg}
        </p>
      ) : null}

      <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-3 py-3">
                <input
                  type="checkbox"
                  aria-label="Sélectionner la page"
                  checked={pageRows.length > 0 && pageRows.every((r) => selected.includes(r.id))}
                  onChange={(e) =>
                    setSelected(e.target.checked ? pageRows.map((r) => r.id) : [])
                  }
                />
              </th>
              <th className="px-3 py-3">Apprenant</th>
              <th className="px-3 py-3">Formations</th>
              <th className="px-3 py-3">Activité</th>
              <th className="px-3 py-3">Progression</th>
              <th className="px-3 py-3">Accès</th>
              <th className="px-3 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {pageRows.map((row) => (
              <tr key={row.id} className="align-top hover:bg-slate-50/60">
                <td className="px-3 py-3">
                  <input
                    type="checkbox"
                    checked={selected.includes(row.id)}
                    onChange={(e) =>
                      setSelected((prev) =>
                        e.target.checked ? [...prev, row.id] : prev.filter((id) => id !== row.id)
                      )
                    }
                    aria-label={`Sélectionner ${row.name}`}
                  />
                </td>
                <td className="px-3 py-3">
                  <Link href={`/admin/apprenants/${row.id}`} className="font-medium text-slate-900 hover:text-[#377CF3]">
                    {row.name}
                  </Link>
                  <p className="text-slate-600">{row.email}</p>
                </td>
                <td className="px-3 py-3">
                  <p>{row.formationCount} formation{row.formationCount > 1 ? 's' : ''}</p>
                  <p className="text-xs text-slate-500">
                    {row.enrollments.map((e) => e.title).slice(0, 2).join(' · ') || '—'}
                  </p>
                </td>
                <td className="px-3 py-3 text-slate-600">
                  <p>Inscrit le {row.createdLabel}</p>
                  <p title={row.lastActivityAt ?? undefined}>
                    {row.neverConnected ? 'Jamais connecté' : `Connecté ${row.lastActivityLabel}`}
                  </p>
                </td>
                <td className="px-3 py-3">
                  <div className="h-2 w-28 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full bg-[#377CF3]" style={{ width: `${row.avgProgress}%` }} />
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{row.avgProgress} %</p>
                </td>
                <td className="px-3 py-3">
                  <span className={`inline-flex rounded-full border px-2 py-0.5 text-xs ${row.access.color}`}>
                    {row.access.label}
                  </span>
                </td>
                <td className="px-3 py-3 text-right">
                  <Link href={`/admin/apprenants/${row.id}`} className="text-[#377CF3] hover:underline">
                    Consulter
                  </Link>
                  {row.showResend && row.pendingInvitation ? (
                    <div className="mt-2 flex justify-end">
                      <RenvoyerInvitationButton invitation={row.pendingInvitation} />
                    </div>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
        <button
          type="button"
          disabled={current <= 1}
          onClick={() => update({ page: String(current - 1) })}
          className="rounded-lg border border-slate-200 px-3 py-1.5 disabled:opacity-40"
        >
          Précédent
        </button>
        <span>
          Page {current} / {totalPages}
        </span>
        <button
          type="button"
          disabled={current >= totalPages}
          onClick={() => update({ page: String(current + 1) })}
          className="rounded-lg border border-slate-200 px-3 py-1.5 disabled:opacity-40"
        >
          Suivant
        </button>
        <select
          value={String(pageSize)}
          onChange={(e) => update({ pageSize: e.target.value, page: '1' })}
          className="rounded-lg border border-slate-200 px-2 py-1.5"
        >
          <option value="25">25</option>
          <option value="50">50</option>
          <option value="100">100</option>
        </select>
      </div>
    </div>
  );
}
