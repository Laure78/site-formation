import { requireAdminAccess } from '@/lib/admin-access';
import MfaEnrollClient from './MfaEnrollClient';

export const metadata = {
  title: 'Double authentification | Admin',
};

export default async function AdminMfaPage() {
  const access = await requireAdminAccess();
  if (!access.ok) return null;

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="font-display text-2xl font-bold text-slate-900">Double authentification</h1>
      <p className="mt-2 text-sm text-slate-600">
        Optionnelle. Une fois un facteur vérifié, la connexion demandera le code. Procédure de
        récupération : documentation interne MFA, avant toute obligation.
      </p>
      <div className="mt-6">
        <MfaEnrollClient />
      </div>
    </div>
  );
}
