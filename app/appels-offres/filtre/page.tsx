import { AoHubView } from '@/components/appels-offres/AoHubView';
import { PHOTOS } from '@/lib/photos';
import {
  AO_LIST_PAGE_SIZE,
  hubSnapshot,
  listAvisPaginated,
  parseAoFamille,
  parseAoPage,
  parseAoStatut,
} from '@/lib/ao/queries';
import { aoHubListHref, aoPathHub } from '@/lib/ao';
import { buildMetadata } from '@/lib/seo';

/**
 * Vues filtrées du hub (?q, ?famille, ?departement, ?statut, ?page).
 * Atteinte via rewrite middleware depuis /appels-offres?… — reste dynamique.
 */
export const dynamic = 'force-dynamic';
export const revalidate = 0;

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function first(v: string | string[] | undefined): string {
  if (Array.isArray(v)) return v[0] || '';
  return v || '';
}

const AO_HUB_TITLE =
  "Appels d'offres BTP et MOE en Île-de-France | Laure Olivié" as const;

const AO_HUB_DESCRIPTION =
  "Trouvez les appels d'offres publics du BTP et de la maîtrise d'œuvre en Île-de-France. Consultez les marchés et préparez vos réponses avec l'IA." as const;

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
    robots: { index: false, follow: true },
    image: {
      url: PHOTOS.veilleAoEquipePlans2026.src,
      width: PHOTOS.veilleAoEquipePlans2026.width,
      height: PHOTOS.veilleAoEquipePlans2026.height,
      alt: PHOTOS.veilleAoEquipePlans2026.alt,
    },
  });
}

export default async function AppelsOffresFiltrePage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;
  const q = first(sp.q);
  const familleParam = first(sp.famille);
  const departementParam = first(sp.departement);
  const statutParam = first(sp.statut);
  const pageParam = first(sp.page);

  const famille = parseAoFamille(familleParam, 'travaux') ?? 'travaux';
  const departement = departementParam || null;
  const statut = parseAoStatut(statutParam, 'en_cours');
  const pageRequested = parseAoPage(pageParam);

  // snap + liste : corpus Data Cache (tag avis) puis filtre en mémoire.
  const [snap, list] = await Promise.all([
    hubSnapshot(),
    listAvisPaginated({
      q: q || undefined,
      famille,
      departement,
      statut,
      orderByLimite: statut === 'en_cours',
      page: pageRequested,
      pageSize: AO_LIST_PAGE_SIZE,
    }),
  ]);

  const listQuery = {
    q: q || undefined,
    famille: familleParam || undefined,
    departement,
    statut: statutParam || undefined,
  };
  const prevHref =
    list.page > 1 ? aoHubListHref({ ...listQuery, page: list.page - 1 }) : null;
  const nextHref =
    list.page < list.pageCount
      ? aoHubListHref({ ...listQuery, page: list.page + 1 })
      : null;

  return (
    <AoHubView
      snap={snap}
      list={list}
      famille={famille}
      departement={departement}
      statut={statut}
      q={q}
      hasQueryParams
      prevHref={prevHref}
      nextHref={nextHref}
      initialDepartement={departement || ''}
    />
  );
}
