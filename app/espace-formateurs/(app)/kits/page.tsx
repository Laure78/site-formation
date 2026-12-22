import { KitsFormateursHub } from '@/components/kits-formateurs/KitsFormateursHub';
import { requireExtranetTrainerAccess } from '@/lib/extranet-formateurs/access';
import { getKitsFormateursCatalog, requireKitsFormateursAccess } from '@/lib/kits-formateurs';
import { LINKS } from '@/lib/internal-links';

export const metadata = {
  title: 'Kits métiers | Espace formateurs',
  robots: { index: false, follow: false },
};

export default async function EspaceFormateursKitsPage() {
  const access = await requireExtranetTrainerAccess();
  if (!access.ok) return null;

  const kitsAccess = await requireKitsFormateursAccess();
  if (!kitsAccess.ok) {
    return (
      <div className="space-y-4">
        <h1 className="font-display text-2xl font-bold text-slate-900">Kits formateurs</h1>
        <p className="max-w-2xl text-sm text-slate-600">
          Les kits sont ouverts lorsqu’une session vous est confiée. Aucune session n’est
          actuellement attribuée à votre dossier.
        </p>
      </div>
    );
  }

  const catalog = getKitsFormateursCatalog();
  return <KitsFormateursHub kits={catalog.kits} basePath={LINKS.espaceFormateursKits} />;
}
