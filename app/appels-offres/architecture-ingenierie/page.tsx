import { AoFamillePage } from '@/components/appels-offres/AoFamillePage';
import { countAvis, listAvis } from '@/lib/ao/queries';
import { aoPathFamille } from '@/lib/ao';
import { buildAoListeMetaDescription } from '@/lib/ao/avis-metadata';
import { PHOTOS } from '@/lib/photos';
import { buildMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const [count, avis] = await Promise.all([
    countAvis({
      famille: 'archi_inge',
      statut: 'en_cours',
      collapseListingDuplicates: true,
    }),
    listAvis({ famille: 'archi_inge', statut: 'en_cours', limit: 1 }),
  ]);
  const maj = avis[0]?.maj_le || avis[0]?.date_publication;
  const description = buildAoListeMetaDescription({
    count,
    famille: 'archi_inge',
    scopeLabel: 'France (CPV 71)',
    maj,
  });
  return buildMetadata({
    title: "AO maîtrise d'œuvre en cours",
    description,
    descriptionFinal: true,
    path: aoPathFamille('archi_inge'),
    openGraphType: 'website',
    image: {
      url: PHOTOS.veilleAoArchiInge2026.src,
      width: PHOTOS.veilleAoArchiInge2026.width,
      height: PHOTOS.veilleAoArchiInge2026.height,
      alt: PHOTOS.veilleAoArchiInge2026.alt,
    },
  });
}

export default function Page() {
  return <AoFamillePage famille="archi_inge" />;
}
