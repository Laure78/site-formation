import { notFound } from 'next/navigation';
import { KitFormateurViewer } from '@/components/kits-formateurs/KitFormateurViewer';
import { getKitFormateurById, getKitFormateurItemById } from '@/lib/kits-formateurs';
import { LINKS } from '@/lib/internal-links';

export const metadata = {
  title: 'Support kit formateur | Admin',
  robots: { index: false, follow: false },
};

export default async function AdminKitFormateurItemPage({
  params,
}: {
  params: Promise<{ kitId: string; itemId: string }>;
}) {
  const { kitId, itemId } = await params;
  const kit = getKitFormateurById(kitId);
  const item = getKitFormateurItemById(itemId);
  if (!kit || !item || item.kitId !== kit.id) notFound();
  return (
    <div className="p-6 lg:p-8">
      <KitFormateurViewer item={item} backHref={`${LINKS.adminKitsFormateurs}/${kit.id}`} />
    </div>
  );
}
