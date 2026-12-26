import { redirect } from 'next/navigation';
import { MesOutilsIaAdminClient } from '@/app/admin/mes-outils-ia/MesOutilsIaAdminClient';
import { requireOrganisationAdminAccess } from '@/lib/admin-access';
import { listAllMesOutilsIa } from '@/lib/mes-outils-ia/store';

export const dynamic = 'force-dynamic';

export default async function AdminMesOutilsIaPage() {
  const access = await requireOrganisationAdminAccess();
  if (!access.ok) {
    if (access.reason === 'unauthenticated') {
      redirect('/auth/connexion?portal=admin&next=/admin/mes-outils-ia');
    }
    redirect('/admin?organisation=denied');
  }

  const { outils, source } = await listAllMesOutilsIa();
  return <MesOutilsIaAdminClient outils={outils} source={source} />;
}
