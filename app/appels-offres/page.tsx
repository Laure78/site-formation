import { AoHubView, AO_HUB_H1 } from '@/components/appels-offres/AoHubView';
import { PHOTOS } from '@/lib/photos';
import {
  AO_LIST_PAGE_SIZE,
  hubSnapshot,
  listAvisPaginated,
} from '@/lib/ao/queries';
import { aoHubListHref, aoPathHub } from '@/lib/ao';
import { buildMetadata } from '@/lib/seo';

/**
 * Hub AO par défaut — ISR (pas de searchParams → pas de DYNAMIC).
 * Périmètre : travaux en cours, **Île-de-France** (zone=idf implicite).
 * Les vues filtrées (?q=, ?page=, …) sont réécrites vers /appels-offres/filtre.
 */
/** Statuts et compteurs recalculés à la requête (échéance ≠ simple TTL). */
export const dynamic = 'force-dynamic';

const AO_HUB_TITLE =
  "Appels d'offres BTP et MOE en Île-de-France | Laure Olivié" as const;

const AO_HUB_DESCRIPTION =
  "Trouvez les appels d'offres publics du BTP et de la maîtrise d'œuvre en Île-de-France. Consultez les marchés ouverts et préparez vos réponses avec l'IA." as const;

export async function generateMetadata() {
  return buildMetadata({
    title: AO_HUB_TITLE,
    titleAbsolute: AO_HUB_TITLE,
    description: AO_HUB_DESCRIPTION,
    descriptionFinal: true,
    path: aoPathHub(),
    openGraphType: 'website',
    openGraphTitle: AO_HUB_TITLE,
    openGraphDescription: AO_HUB_DESCRIPTION,
    image: {
      url: PHOTOS.veilleAoEquipePlans2026.src,
      width: PHOTOS.veilleAoEquipePlans2026.width,
      height: PHOTOS.veilleAoEquipePlans2026.height,
      alt: PHOTOS.veilleAoEquipePlans2026.alt,
    },
  });
}

export default async function AppelsOffresHubPage() {
  const [snap, list] = await Promise.all([
    hubSnapshot(),
    listAvisPaginated({
      famille: 'travaux',
      statut: 'en_cours',
      zone: 'idf',
      orderByLimite: true,
      page: 1,
      pageSize: AO_LIST_PAGE_SIZE,
    }),
  ]);

  return (
    <AoHubView
      snap={snap}
      list={list}
      famille="travaux"
      departement={null}
      zone="idf"
      statut="en_cours"
      q=""
      hasQueryParams={false}
      prevHref={null}
      nextHref={
        list.pageCount > 1
          ? aoHubListHref({ famille: 'travaux', zone: 'idf', page: 2 })
          : null
      }
      initialDepartement=""
      initialZone="idf"
    />
  );
}

// Réexport pour tests / imports éventuels
export { AO_HUB_H1 };
