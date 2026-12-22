import { notFound } from 'next/navigation';
import { KitFormateurDetail } from '@/components/kits-formateurs/KitFormateurDetail';
import { requireExtranetTrainerAccess } from '@/lib/extranet-formateurs/access';
import { getKitFormateurById, getKitFormateurItems, requireKitsFormateursAccess } from '@/lib/kits-formateurs';
import { LINKS } from '@/lib/internal-links';

export const metadata = {
  title: 'Kit métier | Espace formateurs',
  robots: { index: false, follow: false },
};

export default async function EspaceFormateursKitDetailPage({
  params,
}: {
  params: Promise<{ kitId: string }>;
}) {
  const access = await requireExtranetTrainerAccess();
  if (!access.ok) return null;
  const kitsAccess = await requireKitsFormateursAccess();
  if (!kitsAccess.ok) notFound();
  const { kitId } = await params;
  const kit = getKitFormateurById(kitId);
  if (!kit) notFound();
  return (
    <KitFormateurDetail
      kit={kit}
      items={getKitFormateurItems(kit.id)}
      basePath={LINKS.espaceFormateursKits}
      fileBasePath={`${LINKS.espaceFormateursKits}/${kit.id}`}
    />
  );
}
