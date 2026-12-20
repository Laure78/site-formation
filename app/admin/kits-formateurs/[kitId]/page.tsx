import { notFound } from 'next/navigation';
import { KitFormateurDetail } from '@/components/kits-formateurs/KitFormateurDetail';
import { getKitFormateurById, getKitFormateurItems } from '@/lib/kits-formateurs';
import { LINKS } from '@/lib/internal-links';

export const metadata = {
  title: 'Kit formateur | Admin',
  robots: { index: false, follow: false },
};

export default async function AdminKitFormateurDetailPage({
  params,
}: {
  params: Promise<{ kitId: string }>;
}) {
  const { kitId } = await params;
  const kit = getKitFormateurById(kitId);
  if (!kit) notFound();
  return (
    <div className="p-6 lg:p-8">
      <KitFormateurDetail
        kit={kit}
        items={getKitFormateurItems(kit.id)}
        basePath={LINKS.adminKitsFormateurs}
        fileBasePath={`${LINKS.adminKitsFormateurs}/${kit.id}`}
      />
    </div>
  );
}
