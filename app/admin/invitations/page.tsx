import Link from 'next/link';
import { requireAdminAccess } from '@/lib/admin-access';
import { loadInvitationCenter, type InvitationCenterTab } from '@/lib/admin/invitations-list';
import { invitationDisplayLabel } from '@/lib/invitation-status';
import { formatInvitationExpiryParis } from '@/lib/email/site-url';
import { InvitationRowActions } from '@/components/admin/invitations/InvitationRowActions';
import { LINKS } from '@/lib/internal-links';
import { resolveEmailMode, emailModeLabel } from '@/lib/email/mode';

export const metadata = {
  title: 'Invitations | Admin',
};

const TABS: { id: InvitationCenterTab; label: string }[] = [
  { id: 'toutes', label: 'Toutes' },
  { id: 'formateurs', label: 'Formateurs' },
  { id: 'apprenants', label: 'Apprenants' },
  { id: 'en-attente', label: 'En attente' },
  { id: 'acceptees', label: 'Acceptées' },
  { id: 'expirees', label: 'Expirées' },
  { id: 'revoquees', label: 'Révoquées' },
  { id: 'echecs', label: 'Échecs d’envoi' },
];

function parseTab(raw: string | undefined): InvitationCenterTab {
  return TABS.some((t) => t.id === raw) ? (raw as InvitationCenterTab) : 'toutes';
}

function formatShort(iso: string | null): string {
  if (!iso) return '—';
  return formatInvitationExpiryParis(iso);
}

export default async function AdminInvitationsPage({
  searchParams,
}: {
  searchParams: Promise<{ onglet?: string; q?: string; page?: string }>;
}) {
  const access = await requireAdminAccess();
  if (!access.ok) return null;

  const params = await searchParams;
  const tab = parseTab(params.onglet);
  const q = params.q?.trim() ?? '';
  const page = Number.parseInt(params.page ?? '1', 10) || 1;
  const result = await loadInvitationCenter({ tab, q, page });
  const mode = resolveEmailMode();

  return (
    <div className="mx-auto max-w-6xl p-4 md:p-8">
      <h1 className="font-display text-2xl font-bold text-slate-900">Invitations</h1>
      <p className="mt-1 text-sm text-slate-600">
        Suivi des invitations formateurs et apprenants. Une invitation n’est ni un compte, ni une
        inscription. {emailModeLabel(mode)}.
      </p>
      <p className="mt-2 text-sm">
        <Link href={LINKS.adminFormateurs} className="font-medium text-[#377CF3] hover:underline">
          Inviter un formateur
        </Link>
        {' · '}
        <Link href="/admin/apprenants" className="font-medium text-[#377CF3] hover:underline">
          Inviter des apprenants
        </Link>
        {' · '}
        <Link href={LINKS.adminInvitationsHistorique} className="font-medium text-[#377CF3] hover:underline">
          Historique des envois
        </Link>
      </p>

      <nav className="mt-6 flex flex-wrap gap-2" aria-label="Filtres des invitations">
        {TABS.map((item) => {
          const href = `/admin/invitations?onglet=${item.id}${q ? `&q=${encodeURIComponent(q)}` : ''}`;
          const active = tab === item.id;
          return (
            <Link
              key={item.id}
              href={href}
              className={`rounded-full px-3 py-1.5 text-sm font-medium ${
                active ? 'bg-[#377CF3] text-white' : 'bg-white text-slate-700 ring-1 ring-slate-200'
              }`}
              aria-current={active ? 'page' : undefined}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <form className="mt-4 flex flex-col gap-2 sm:flex-row" method="get">
        <input type="hidden" name="onglet" value={tab} />
        <label className="sr-only" htmlFor="invitation-search">
          Rechercher une invitation
        </label>
        <input
          id="invitation-search"
          name="q"
          defaultValue={q}
          placeholder="Nom, e-mail ou formation"
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm sm:max-w-sm"
        />
        <button
          type="submit"
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
        >
          Rechercher
        </button>
      </form>

      {!result.ok ? (
        <p className="mt-8 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950" role="status">
          Donnée indisponible. La liste des invitations n’a pas pu être chargée.
        </p>
      ) : (
        <>
          <p className="mt-4 text-sm text-slate-500">
            {result.total} invitation{result.total > 1 ? 's' : ''}
          </p>
          <div className="mt-3 hidden overflow-x-auto rounded-xl border border-slate-200 bg-white md:block">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-3 py-3">Nom</th>
                  <th className="px-3 py-3">E-mail</th>
                  <th className="px-3 py-3">Rôle</th>
                  <th className="px-3 py-3">Formation</th>
                  <th className="px-3 py-3">Entreprise</th>
                  <th className="px-3 py-3">Session</th>
                  <th className="px-3 py-3">Création</th>
                  <th className="px-3 py-3">Dernier envoi</th>
                  <th className="px-3 py-3">Expiration</th>
                  <th className="px-3 py-3">État</th>
                  <th className="px-3 py-3">Livraison</th>
                  <th className="px-3 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {result.rows.length === 0 ? (
                  <tr>
                    <td colSpan={12} className="px-3 py-8 text-center text-slate-500">
                      Aucune invitation pour ce filtre.
                    </td>
                  </tr>
                ) : (
                  result.rows.map((row) => (
                    <tr key={`${row.source}-${row.id}`} className="border-b border-slate-100">
                      <td className="px-3 py-3 font-medium text-slate-900">{row.name}</td>
                      <td className="px-3 py-3 text-slate-600">{row.email}</td>
                      <td className="px-3 py-3">{row.roleLabel}</td>
                      <td className="px-3 py-3">{row.formation}</td>
                      <td className="px-3 py-3">{row.company}</td>
                      <td className="px-3 py-3">{row.sessionLabel}</td>
                      <td className="px-3 py-3 text-slate-600">{formatShort(row.createdAt)}</td>
                      <td className="px-3 py-3 text-slate-600">{formatShort(row.lastSentAt)}</td>
                      <td className="px-3 py-3 text-slate-600">{formatShort(row.expiresAt)}</td>
                      <td className="px-3 py-3">{invitationDisplayLabel(row.displayStatus)}</td>
                      <td className="px-3 py-3 text-xs text-slate-600">{row.deliveryLabel}</td>
                      <td className="px-3 py-3">
                        <InvitationRowActions row={row} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <ul className="mt-3 space-y-3 md:hidden">
            {result.rows.map((row) => (
              <li key={`${row.source}-${row.id}`} className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="font-medium text-slate-900">{row.name}</p>
                <p className="break-all text-sm text-slate-600">{row.email}</p>
                <p className="mt-1 text-sm text-slate-500">
                  {row.roleLabel} · {invitationDisplayLabel(row.displayStatus)}
                </p>
                <p className="text-sm text-slate-500">{row.formation}</p>
                <div className="mt-3">
                  <InvitationRowActions row={row} />
                </div>
              </li>
            ))}
          </ul>

          {result.total > result.pageSize ? (
            <nav className="mt-4 flex items-center gap-3 text-sm" aria-label="Pagination des invitations">
              {result.page > 1 ? (
                <Link
                  href={`/admin/invitations?onglet=${tab}&page=${result.page - 1}${q ? `&q=${encodeURIComponent(q)}` : ''}`}
                  className="font-medium text-[#377CF3]"
                >
                  Page précédente
                </Link>
              ) : null}
              <span>
                Page {result.page} / {Math.max(1, Math.ceil(result.total / result.pageSize))}
              </span>
              {result.page * result.pageSize < result.total ? (
                <Link
                  href={`/admin/invitations?onglet=${tab}&page=${result.page + 1}${q ? `&q=${encodeURIComponent(q)}` : ''}`}
                  className="font-medium text-[#377CF3]"
                >
                  Page suivante
                </Link>
              ) : null}
            </nav>
          ) : null}
        </>
      )}
    </div>
  );
}
