import { KitsFormateursHub } from '@/components/kits-formateurs/KitsFormateursHub';
import { requireExtranetTrainerAccess } from '@/lib/extranet-formateurs/access';
import { getKitsFormateursCatalog } from '@/lib/kits-formateurs';
import { LINKS } from '@/lib/internal-links';

export const metadata = {
  title: 'Kits métiers | Espace formateurs',
  robots: { index: false, follow: false },
};

export default async function EspaceFormateursKitsPage() {
  const access = await requireExtranetTrainerAccess();
  if (!access.ok) return null;
  const catalog = getKitsFormateursCatalog();
  return <KitsFormateursHub kits={catalog.kits} basePath={LINKS.espaceFormateursKits} />;
}
