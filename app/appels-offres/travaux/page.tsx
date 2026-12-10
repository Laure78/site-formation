import { AoFamillePage } from '@/components/appels-offres/AoFamillePage';
import { formatDateFr, listAvis } from '@/lib/ao/queries';
import { aoPathFamille } from '@/lib/ao';
import { PHOTOS } from '@/lib/photos';
import { buildMetadata } from '@/lib/seo';

export const revalidate = 43200; // 12 h ISR

export async function generateMetadata() {
  const avis = await listAvis({ famille: 'travaux', statut: 'en_cours', limit: 500 });
  const maj = avis[0]?.maj_le || avis[0]?.date_publication;
  const description = `${avis.length} appels d'offres travaux BTP en cours (CPV 45). Mise à jour ${formatDateFr(maj)}. Visio découverte gratuite.`;
  return buildMetadata({
    title: "AO travaux BTP en cours",
    description: description.slice(0, 160),
    descriptionFinal: true,
    path: aoPathFamille('travaux'),
    openGraphType: 'website',
    image: {
      url: PHOTOS.veilleAoTravaux2026.src,
      width: PHOTOS.veilleAoTravaux2026.width,
      height: PHOTOS.veilleAoTravaux2026.height,
      alt: PHOTOS.veilleAoTravaux2026.alt,
    },
  });
}

export default function Page() {
  return <AoFamillePage famille="travaux" />;
}
