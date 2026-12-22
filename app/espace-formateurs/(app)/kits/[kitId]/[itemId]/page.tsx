import { notFound } from 'next/navigation';
import { KitFormateurViewer } from '@/components/kits-formateurs/KitFormateurViewer';
import { requireExtranetTrainerAccess } from '@/lib/extranet-formateurs/access';
import { getKitFormateurById, getKitFormateurItemById, requireKitsFormateursAccess } from '@/lib/kits-formateurs';
import { LINKS } from '@/lib/internal-links';

export const metadata = {
  title: 'Support kit métier | Espace formateurs',
  robots: { index: false, follow: false },
};

export default async function EspaceFormateursKitItemPage({
  params,
}: {
  params: Promise<{ kitId: string; itemId: string }>;
}) {
  const access = await requireExtranetTrainerAccess();
  if (!access.ok) return null;
  const kitsAccess = await requireKitsFormateursAccess();
  if (!kitsAccess.ok) notFound();
  const { kitId, itemId } = await params;
  const kit = getKitFormateurById(kitId);
  const item = getKitFormateurItemById(itemId);
  if (!kit || !item || item.kitId !== kit.id) notFound();
  return <KitFormateurViewer item={item} backHref={`${LINKS.espaceFormateursKits}/${kit.id}`} />;
}
