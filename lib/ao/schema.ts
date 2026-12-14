import { SCHEMA_PUBLIC_SITE_URL } from '@/lib/schema-constants';
import { buildSchemaOrganizationReference } from '@/lib/site-config';
import type { AoAvisRow } from '@/lib/ao/queries';
import { avisPublicId, aoPathAvis } from '@/lib/ao/routes';

const BASE = SCHEMA_PUBLIC_SITE_URL.replace(/\/$/, '');
const ORG_REF = buildSchemaOrganizationReference(BASE);

export function buildAoCollectionJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  items: AoAvisRow[];
  breadcrumbs: { name: string; path: string }[];
}) {
  const pageUrl = `${BASE}${opts.path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#collection`,
        name: opts.name,
        description: opts.description,
        url: pageUrl,
        isPartOf: { '@id': `${BASE}/#website` },
        publisher: ORG_REF,
      },
      {
        '@type': 'ItemList',
        '@id': `${pageUrl}#itemlist`,
        numberOfItems: opts.items.length,
        itemListElement: opts.items.map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: `${BASE}${aoPathAvis(avisPublicId(item))}`,
          name: item.titre,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: opts.breadcrumbs.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: b.name,
          item: `${BASE}${b.path}`,
        })),
      },
    ],
  };
}

/**
 * JSON-LD fiche avis : BreadcrumbList (requis) + WebPage (type schema.org standard).
 * Pas de type inventé (pas de « Tender » / « CallForTenders » hors vocabulaire).
 */
export function buildAoAvisWebPageJsonLd(opts: {
  titre: string;
  path: string;
  description: string;
  dateModified?: string | null;
  breadcrumbs: { name: string; path: string }[];
}) {
  const pageUrl = `${BASE}${opts.path}`;
  const breadcrumb = {
    '@type': 'BreadcrumbList' as const,
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: opts.breadcrumbs.map((b, i) => ({
      '@type': 'ListItem' as const,
      position: i + 1,
      name: b.name,
      item: `${BASE}${b.path}`,
    })),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        name: opts.titre,
        description: opts.description,
        url: pageUrl,
        dateModified: opts.dateModified || undefined,
        isPartOf: { '@id': `${BASE}/#website` },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
        publisher: ORG_REF,
      },
      breadcrumb,
    ],
  };
}

export function buildAoSourcesDatasetJsonLd(opts: {
  dateModified?: string | null;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: 'Veille appels d’offres travaux et maîtrise d’œuvre — Laure Olivié',
    description:
      'Agrégation indicative d’avis de marchés publics CPV 45 et 71 à partir du BOAMP, de TED et des DECP.',
    url: `${BASE}/appels-offres/sources`,
    creator: [
      { '@type': 'Organization', name: 'DILA — BOAMP' },
      { '@type': 'Organization', name: 'Office des publications de l’UE — TED' },
      { '@type': 'Organization', name: 'data.gouv.fr — DECP' },
    ],
    license: [
      'https://www.etalab.gouv.fr/licence-ouverte-open-licence/',
      'https://www.data.gouv.fr/fr/licences/lov2/',
    ],
    dateModified: opts.dateModified || undefined,
    spatialCoverage: {
      '@type': 'Place',
      name: 'France',
    },
    publisher: ORG_REF,
  };
}
