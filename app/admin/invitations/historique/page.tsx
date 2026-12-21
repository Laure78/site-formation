import Link from 'next/link';
import { requireAdminAccess } from '@/lib/admin-access';
import { listOrgEmailHistory } from '@/lib/email/send-history';
import { emailModeLabel, resolveEmailMode } from '@/lib/email/mode';
import { formatInvitationExpiryParis } from '@/lib/email/site-url';
import { LINKS } from '@/lib/internal-links';

export const metadata = {
  title: 'Historique des envois | Admin',
};

export default async function AdminInvitationsHistoriquePage() {
  const access = await requireAdminAccess();
  if (!access.ok) return null;

  const rows = listOrgEmailHistory();

  return (
    <div className="mx-auto max-w-5xl p-4 md:p-8">
      <p className="text-sm">
        <Link href={LINKS.adminInvitations} className="font-medium text-[#377CF3] hover:underline">
          Retour aux invitations
        </Link>
      </p>
      <h1 className="mt-3 font-display text-2xl font-bold text-slate-900">Historique des envois</h1>
      <p className="mt-1 text-sm text-slate-600">
        {emailModeLabel(resolveEmailMode())}. Les adresses sont masquées. Un envoi simulé n’est jamais
        transmis au prestataire. « Accepté par le prestataire » ne signifie pas « livré ».
      </p>

      {rows.length === 0 ? (
        <p className="mt-8 rounded-xl border border-slate-200 bg-white px-4 py-6 text-sm text-slate-600">
          Aucun envoi enregistré depuis le démarrage de cette instance.
        </p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="min-w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-3 py-3">Date</th>
                <th className="px-3 py-3">Destinataire</th>
                <th className="px-3 py-3">Objet</th>
                <th className="px-3 py-3">Mode</th>
                <th className="px-3 py-3">Résultat</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={`${row.at}-${index}`} className="border-b border-slate-100">
                  <td className="px-3 py-3 text-slate-600">{formatInvitationExpiryParis(row.at)}</td>
                  <td className="px-3 py-3">{row.toMasked}</td>
                  <td className="px-3 py-3">{row.subject}</td>
                  <td className="px-3 py-3">{row.mode === 'simulate' ? 'Simulé' : 'Réel'}</td>
                  <td className="px-3 py-3">
                    {row.ok
                      ? row.mode === 'simulate'
                        ? 'Enregistré, non transmis'
                        : row.providerAccepted
                          ? 'Accepté par le prestataire'
                          : 'Traité'
                      : 'Échec'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
