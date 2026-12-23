import { AoHubView } from '@/components/appels-offres/AoHubView';
import { PHOTOS } from '@/lib/photos';
import {
  AO_LIST_PAGE_SIZE,
  hubSnapshot,
  listAvisPaginated,
  parseAoDepartement,
  parseAoDepartements,
  parseAoFamille,
  parseAoPage,
  parseAoStatut,
  parseAoZone,
} from '@/lib/ao/queries';
import { parseAoMetierIds } from '@/lib/ao/metiers';
import { aoHubListHref, aoPathHub } from '@/lib/ao';
import type { AoSource } from '@/lib/ao/constants';
import { buildMetadata } from '@/lib/seo';

/**
 * Vues filtrées du hub (?q, ?famille, ?zone, ?departement(s), ?statut, ?page…).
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
  const departementsParam = first(sp.departements);
  const zoneParam = first(sp.zone);
  const statutParam = first(sp.statut);
  const pageParam = first(sp.page);
  const metiersParam = first(sp.metiers);
  const acheteur = first(sp.acheteur);
  const sourceRaw = first(sp.source);

  const famille = parseAoFamille(familleParam || 'travaux', 'travaux');
  const zoneExplicit = parseAoZone(zoneParam);
  const departements = parseAoDepartements(departementsParam);
  const departement = parseAoDepartement(departementParam);
  const statut = parseAoStatut(statutParam, 'en_cours');
  const pageRequested = parseAoPage(pageParam);
  const metiers = parseAoMetierIds(metiersParam);
  const source =
    sourceRaw === 'boamp' || sourceRaw === 'ted' || sourceRaw === 'decp'
      ? (sourceRaw as AoSource)
      : null;

  // Présélection IDF sauf filtres géo explicites (département(s) ou zone=france).
  const hasExplicitGeo =
    Boolean(zoneParam) || Boolean(departement) || departements.length > 0;
  const zone = zoneExplicit ?? (hasExplicitGeo ? null : 'idf');

  const [snap, list] = await Promise.all([
    hubSnapshot(),
    listAvisPaginated({
      q: q || undefined,
      famille,
      departement,
      departements: departements.length ? departements : undefined,
      zone,
      statut,
      metiers: metiers.length ? metiers : undefined,
      acheteur: acheteur || undefined,
      source,
      orderByLimite: statut === 'en_cours',
      page: pageRequested,
      pageSize: AO_LIST_PAGE_SIZE,
    }),
  ]);

  const listQuery = {
    q: q || undefined,
    famille: familleParam || 'travaux',
    departement,
    departements: departements.length ? departements : undefined,
    zone: zone || undefined,
    metiers: metiers.length ? metiers : undefined,
    acheteur: acheteur || undefined,
    source: source || undefined,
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
      famille={famille ?? 'all'}
      departement={departement}
      zone={zone}
      statut={statut}
      q={q}
      hasQueryParams
      prevHref={prevHref}
      nextHref={nextHref}
      initialDepartement={departement || ''}
      initialZone={zone || (departement || departements.length ? 'france' : 'idf')}
      initialMetiers={metiers}
      initialAcheteur={acheteur}
      initialSource={source || ''}
      initialDepartements={departements}
    />
  );
}
