import { redirect } from 'next/navigation';
import { requireOrganisationAdminAccess } from '@/lib/admin-access';
import { MES_OUTILS_IA_LOGIN_HREF, MES_OUTILS_IA_PATH } from '@/lib/mes-outils-ia/paths';

/** Vérifie côté serveur que l’utilisateur est le propriétaire autorisé. */
export async function requireMesOutilsIaOwner() {
  const access = await requireOrganisationAdminAccess();
  if (!access.ok) {
    if (access.reason === 'unauthenticated') {
      redirect(MES_OUTILS_IA_LOGIN_HREF);
    }
    redirect('/espace-apprenant?outils=denied');
  }
  return access;
}

export { MES_OUTILS_IA_PATH };
