import { LINKS } from '@/lib/internal-links';
import { getFAQSchema } from '@/lib/seo';
import { SCHEMA_PUBLIC_SITE_URL } from '@/lib/schema-constants';
import {
  SITE,
  buildSiteLayoutEducationalOrganizationNode,
  sitePersonSchemaSameAs,
  siteSchemaOrganizationId,
  siteSchemaPersonId,
} from '@/lib/site-config';
import { siteOrganizationLogoAbsoluteUrl } from '@/lib/schema-site-proof';
import {
  RETOURS_FORMATIONS_HUB_PATH,
  RETOURS_FORMATIONS_HUB_SEO,
  getPublishedRetoursFormations,
} from '@/lib/retours-formations';
import { EDUBIM_FAQ, EDUBIM_HERO, EDUBIM_PATH } from '@/lib/retours-formations-edubim-content';

export function buildRetoursFormationsHubJsonLd(): Record<string, unknown> {
  const base = SCHEMA_PUBLIC_SITE_URL.replace(/\/$/, '');
  const pageUrl = `${base}${RETOURS_FORMATIONS_HUB_PATH}`;
  const published = getPublishedRetoursFormations();

  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${pageUrl}#collection`,
    name: 'Retours de formation et interventions IA BTP',
    description: RETOURS_FORMATIONS_HUB_SEO.description,
    url: pageUrl,
    inLanguage: 'fr-FR',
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
}

export function buildRetoursFormationsEstpJsonLd(description: string): Record<string, unknown> {
  const base = SCHEMA_PUBLIC_SITE_URL.replace(/\/$/, '');
  const pageUrl = `${base}${EDUBIM_PATH}`;
  const orgId = siteSchemaOrganizationId(base);
  const personId = siteSchemaPersonId(base);
  const webpageId = `${pageUrl}#webpage`;
  const articleId = `${pageUrl}#article`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;

  const organizationNode = buildSiteLayoutEducationalOrganizationNode(
    base,
    siteOrganizationLogoAbsoluteUrl(),
  );

  const personNode = {
    '@type': 'Person',
    '@id': personId,
    name: SITE.marque,
    url: `${base}${LINKS.aPropos}`,
    worksFor: { '@id': orgId },
    sameAs: [...sitePersonSchemaSameAs()],
  };

  const breadcrumbNode = {
    '@type': 'BreadcrumbList',
    '@id': breadcrumbId,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: base },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Retours de formation',
        item: `${base}${RETOURS_FORMATIONS_HUB_PATH}`,
      },
      { '@type': 'ListItem', position: 3, name: 'ESTP — EduBIM 2026', item: pageUrl },
    ],
  };

  const articleNode = {
    '@type': 'Article',
    '@id': articleId,
    headline: EDUBIM_HERO.h1,
    description,
    url: pageUrl,
    inLanguage: 'fr-FR',
    datePublished: '2026-12-02',
    dateModified: '2026-12-02',
    author: { '@id': personId },
    publisher: { '@id': orgId },
    image: `${base}/images/retours-formations/edubim-2026/og-estp-edubim-2026.webp`,
    mainEntityOfPage: { '@id': webpageId },
  };

  const webPageNode = {
    '@type': 'WebPage',
    '@id': webpageId,
    url: pageUrl,
    name: EDUBIM_HERO.h1,
    description,
    inLanguage: 'fr-FR',
    isPartOf: { '@type': 'WebSite', name: 'laureolivie.fr', url: `${base}/` },
    breadcrumb: { '@id': breadcrumbId },
    mainEntity: { '@id': articleId },
  };

  const faqSchema = getFAQSchema(EDUBIM_FAQ);

  const graph: Record<string, unknown>[] = [
    organizationNode,
    personNode,
    breadcrumbNode,
    webPageNode,
    articleNode,
  ];

  if (faqSchema) graph.push(faqSchema);

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}