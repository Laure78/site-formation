import { AoFamillePage } from '@/components/appels-offres/AoFamillePage';
import { countAvis, listAvis } from '@/lib/ao/queries';
import { aoPathFamille } from '@/lib/ao';
import { buildAoListeMetaDescription } from '@/lib/ao/avis-metadata';
import { PHOTOS } from '@/lib/photos';
import { buildMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const [count, avis] = await Promise.all([
    countAvis({ famille: 'travaux', statut: 'en_cours', collapseListingDuplicates: true }),
    listAvis({ famille: 'travaux', statut: 'en_cours', limit: 1 }),
  ]);
  const maj = avis[0]?.maj_le || avis[0]?.date_publication;
  const description = buildAoListeMetaDescription({
    count,
    famille: 'travaux',
    scopeLabel: 'France (CPV 45)',
    maj,
  });
  return buildMetadata({
    title: "AO travaux BTP en cours",
    description,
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
