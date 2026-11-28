import { LINKS } from '@/lib/internal-links';
import { SCHEMA_PUBLIC_SITE_URL } from '@/lib/schema-constants';
import {
  SITE,
  SITE_PERSON_JOB_TITLE,
  buildSiteLayoutEducationalOrganizationNode,
  formatSiteGuideDateFr,
  getSiteGuide,
  sitePersonSchemaSameAs,
  siteSchemaOrganizationId,
  siteSchemaPersonId,
  type SiteGuideEntry,
  type SiteGuideId,
} from '@/lib/site-config';
import { siteOrganizationLogoAbsoluteUrl } from '@/lib/schema-site-proof';

export type GuideFaqItem = { readonly question: string; readonly answer: string };

export type BuildGuidePageGraphParams = {
  readonly guideId: SiteGuideId;
  readonly headline: string;
  readonly description: string;
  readonly faq: readonly GuideFaqItem[];
};

const GUIDE_ABOUT: Record<SiteGuideId, readonly string[]> = {
  claude: ['Claude', 'BTP', 'conducteur de travaux'],
  chatgpt: ['ChatGPT', 'BTP', 'conducteur de travaux'],
};

/** JSON-LD `@graph` — WebPage, Article, LearningResource, FAQPage, BreadcrumbList, Person, Organization. */
export function buildGuidePageGraphJsonLd(params: BuildGuidePageGraphParams): Record<string, unknown> {
  const guide = getSiteGuide(params.guideId);
  const base = SCHEMA_PUBLIC_SITE_URL.replace(/\/$/, '');
  const pageUrl = `${base}${guide.path}`;
  const pdfAbsolute = `${base}${guide.pdfPath}`;
  const imageAbsolute = `${base}${guide.ogImageJpg}`;
  const websiteId = `${base}/#website`;
  const orgId = siteSchemaOrganizationId(base);
  const personId = siteSchemaPersonId(base);
  const webpageId = `${pageUrl}#webpage`;
  const articleId = `${pageUrl}#article`;
  const faqId = `${pageUrl}#faq`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;

  const organizationNode = buildSiteLayoutEducationalOrganizationNode(
    base,
    siteOrganizationLogoAbsoluteUrl(),
  );

  const personNode = {
    '@type': 'Person',
    '@id': personId,
    name: SITE.marque,
    jobTitle: SITE_PERSON_JOB_TITLE,
    url: `${base}/a-propos`,
    worksFor: { '@id': orgId },
    sameAs: [...sitePersonSchemaSameAs()],
  };

  const breadcrumbNode = {
    '@type': 'BreadcrumbList',
    '@id': breadcrumbId,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: base },
      { '@type': 'ListItem', position: 2, name: 'Ressources', item: `${base}${LINKS.ressources}` },
      {
        '@type': 'ListItem',
        position: 3,
        name: guide.title,
        item: pageUrl,
      },
    ],
  };

  const webPageNode = {
    '@type': 'WebPage',
    '@id': webpageId,
    url: pageUrl,
    name: params.headline,
    description: params.description,
    inLanguage: 'fr-FR',
    isPartOf: { '@id': websiteId },
    breadcrumb: { '@id': breadcrumbId },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: imageAbsolute,
      width: 1200,
      height: 630,
    },
    datePublished: guide.datePublished,
    dateModified: guide.dateModified,
  };

  const articleLearningNode = {
    '@type': ['Article', 'LearningResource'],
    '@id': articleId,
    headline: params.headline,
    name: guide.title,
    description: params.description,
    url: pageUrl,
    inLanguage: 'fr-FR',
    datePublished: guide.datePublished,
    dateModified: guide.dateModified,
    image: imageAbsolute,
    author: { '@id': personId },
    publisher: { '@id': orgId },
    mainEntityOfPage: { '@type': 'WebPage', '@id': webpageId },
    isAccessibleForFree: true,
    learningResourceType: 'Guide',
    educationalLevel: 'Débutant',
    version: guide.version,
    about: GUIDE_ABOUT[params.guideId].map((name) => ({ '@type': 'Thing', name })),
    audience: {
      '@type': 'Audience',
      audienceType: 'Conducteurs de travaux et PME du BTP',
    },
    encoding: {
      '@type': 'MediaObject',
      contentUrl: pdfAbsolute,
      encodingFormat: 'application/pdf',
      name: `${guide.title} — ${guide.version}`,
    },
  };

  const faqNode = {
    '@type': 'FAQPage',
    '@id': faqId,
    mainEntity: params.faq.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationNode,
      personNode,
      webPageNode,
      articleLearningNode,
      faqNode,
      breadcrumbNode,
    ],
  };
}

/** Nom de fichier PDF pour GA4 / attribut download. */
export function siteGuidePdfFileName(guide: SiteGuideEntry): string {
  return guide.pdfPath.split('/').pop() ?? 'guide.pdf';
}

export function siteGuideOgAlt(guide: SiteGuideEntry): string {
  const baseAlt = `${guide.title} : couverture PDF gratuit, conducteur de travaux BTP`;
  return baseAlt.length <= 125 ? baseAlt : baseAlt.slice(0, 122) + '…';
}

/** Alt partage lien (Open Graph / Twitter) — spec guides V9. */
export function siteGuideShareOgAlt(guide: SiteGuideEntry): string {
  const alt = `Couverture du guide gratuit ${guide.title} pour les conducteurs de travaux`;
  return alt.length <= 125 ? alt : alt.slice(0, 122) + '…';
}

/** @deprecated Préférer la ligne auteur dans GuidePage. */
export function siteGuideAuthorLine(guide: SiteGuideEntry): string {
  return `Par ${SITE.marque} et l’équipe ${SITE.raisonSociale} · Mis à jour le ${formatSiteGuideDateFr(guide.dateModified)} · ${guide.pages} pages · ${guide.version}`;
}