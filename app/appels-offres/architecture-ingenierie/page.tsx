import { AoFamillePage } from '@/components/appels-offres/AoFamillePage';
import { formatDateFr, listAvis } from '@/lib/ao/queries';
import { AO_REVALIDATE_SECONDS, aoPathFamille } from '@/lib/ao';
import { buildMetadata } from '@/lib/seo';

export const revalidate = AO_REVALIDATE_SECONDS;

export async function generateMetadata() {
  const avis = await listAvis({ famille: 'archi_inge', statut: 'en_cours', limit: 500 });
  const maj = avis[0]?.maj_le || avis[0]?.date_publication;
  const description = `${avis.length} appels d'offres architecture et ingénierie en cours (CPV 71). Mise à jour ${formatDateFr(maj)}. Visio découverte.`;
  return buildMetadata({
    title: "AO maîtrise d'œuvre en cours",
    description: description.slice(0, 160),
    descriptionFinal: true,
    path: aoPathFamille('archi_inge'),
    openGraphType: 'website',
  });
}

export default function Page() {
  return <AoFamillePage famille="archi_inge" />;
}
