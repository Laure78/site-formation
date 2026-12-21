import { getFAQSchema } from '@/lib/seo';
import { SCHEMA_PUBLIC_SITE_URL } from '@/lib/schema-constants';
import {
  SITE,
  siteSchemaOrganizationId,
  siteSchemaPersonId,
} from '@/lib/site-config';
import {
  RETOURS_FORMATIONS_HUB_PATH,
  RETOURS_FORMATIONS_HUB_SEO,
  getPublishedRetoursFormations,
  getRetourFormationBySlug,
} from '@/lib/retours-formations';
import {
  EDUBIM_FAQ,
  EDUBIM_HERO,
  EDUBIM_PATH,
  EDUBIM_SCHEMA_ABOUT,
  EDUBIM_SCHEMA_MENTIONS,
} from '@/lib/retours-formations-edubim-content';

const ESTP_SLUG = 'estp-edubim-2026';

export function buildRetoursFormationsHubJsonLd(): Record<string, unknown> {
  const base = SCHEMA_PUBLIC_SITE_URL.replace(/\/$/, '');
  const pageUrl = `${base}${RETOURS_FORMATIONS_HUB_PATH}`;
  const collectionId = `${pageUrl}#collection`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const orgId = siteSchemaOrganizationId(base);
  const published = getPublishedRetoursFormations();

  const breadcrumbNode = {
    '@type': 'BreadcrumbList',
    '@id': breadcrumbId,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: base },
      { '@type': 'ListItem', position: 2, name: 'Retours de formation', item: pageUrl },
    ],
  };

  const collectionPage = {
    '@type': 'CollectionPage',
    '@id': collectionId,
    name: 'Retours de formation et interventions IA BTP',
    description: RETOURS_FORMATIONS_HUB_SEO.description,
    url: pageUrl,
    inLanguage: 'fr-FR',
    isPartOf: { '@type': 'WebSite', name: 'laureolivie.fr', url: `${base}/` },
    publisher: { '@id': orgId },
    breadcrumb: { '@id': breadcrumbId },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: published.length,
      itemListElement: published.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${base}${item.href}`,
        name: item.title,
      })),
    },
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [breadcrumbNode, collectionPage],
  };
}

export function buildRetoursFormationsEstpJsonLd(metaDescription: string): Record<string, unknown> {
  const entry = getRetourFormationBySlug(ESTP_SLUG);
  const datePublished = entry?.datePublishedIso ?? '2026-12-02';
  const dateModified = entry?.dateModifiedIso ?? datePublished;

  const base = SCHEMA_PUBLIC_SITE_URL.replace(/\/$/, '');
  const pageUrl = `${base}${EDUBIM_PATH}`;
  const hubUrl = `${base}${RETOURS_FORMATIONS_HUB_PATH}`;
  const orgId = siteSchemaOrganizationId(base);
  const personId = siteSchemaPersonId(base);
  const webpageId = `${pageUrl}#webpage`;
  const articleId = `${pageUrl}#article`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const hubCollectionId = `${hubUrl}#collection`;
  const imageUrl = `${base}/images/retours-formations/edubim-2026/og-estp-edubim-2026.webp`;

  const breadcrumbNode = {
    '@type': 'BreadcrumbList',
    '@id': breadcrumbId,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: base },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Retours de formation',
        item: hubUrl,
      },
      { '@type': 'ListItem', position: 3, name: 'ESTP — EduBIM 2026', item: pageUrl },
    ],
  };

  const articleNode = {
    '@type': 'Article',
    '@id': articleId,
    headline: EDUBIM_HERO.schemaName,
    description: metaDescription,
    url: pageUrl,
    inLanguage: 'fr-FR',
    datePublished,
    dateModified,
    author: { '@id': personId, name: SITE.marque },
    publisher: { '@id': orgId, name: SITE.raisonSociale },
    image: imageUrl,
    mainEntityOfPage: { '@id': webpageId },
    isPartOf: { '@id': hubCollectionId },
    about: EDUBIM_SCHEMA_ABOUT,
    mentions: EDUBIM_SCHEMA_MENTIONS,
  };

  const webPageNode = {
    '@type': 'WebPage',
    '@id': webpageId,
    url: pageUrl,
    name: EDUBIM_HERO.schemaName,
    description: metaDescription,
    inLanguage: 'fr-FR',
    isPartOf: { '@type': 'WebSite', name: 'laureolivie.fr', url: `${base}/` },
    breadcrumb: { '@id': breadcrumbId },
    mainEntity: { '@id': articleId },
  };

  const faqSchema = getFAQSchema(EDUBIM_FAQ);

  const graph: Record<string, unknown>[] = [breadcrumbNode, webPageNode, articleNode];
  if (faqSchema) graph.push(faqSchema);

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}