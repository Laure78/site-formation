import { KitsFormateursHub } from '@/components/kits-formateurs/KitsFormateursHub';
import { getKitsFormateursCatalog } from '@/lib/kits-formateurs';
import { LINKS } from '@/lib/internal-links';

export const metadata = {
  title: 'Kits formateurs | Admin',
  robots: { index: false, follow: false },
};

export default function AdminKitsFormateursPage() {
  const catalog = getKitsFormateursCatalog();
  return (
    <div className="p-6 lg:p-8">
      <KitsFormateursHub kits={catalog.kits} basePath={LINKS.adminKitsFormateurs} />
    </div>
  );
}
