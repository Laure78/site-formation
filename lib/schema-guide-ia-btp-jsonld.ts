import {
  GUIDE_IA_BTP,
  GUIDE_IA_BTP_FAQ,
  GUIDE_IA_BTP_SCHEMA_NAME,
  GUIDE_IA_BTP_META_DESCRIPTION,
} from '@/lib/guide-ia-btp';
import { LINKS } from '@/lib/internal-links';
import { SCHEMA_PUBLIC_SITE_URL } from '@/lib/schema-constants';
import { siteOrganizationLogoAbsoluteUrl } from '@/lib/schema-site-proof';
import {
  SITE,
  SITE_PERSON_JOB_TITLE,
  buildSiteLayoutEducationalOrganizationNode,
  sitePersonSchemaSameAs,
  siteSchemaOrganizationId,
  siteSchemaPersonId,
} from '@/lib/site-config';

const ABOUT_TOPICS = [
  'Intelligence artificielle',
  'BTP',
  'ChatGPT',
  'Claude',
  "Appels d'offres",
  'Compte rendu de chantier',
  'Mémoire technique',
] as const;

/** JSON-LD `@graph` — Article, DigitalDocument, FAQPage, BreadcrumbList, Person, Organization. */
export function buildGuideIaBtpPageGraphJsonLd(): Record<string, unknown> {
  const base = SCHEMA_PUBLIC_SITE_URL.replace(/\/$/, '');
  const pageUrl = `${base}${GUIDE_IA_BTP.path}`;
  const pdfAbsolute = `${base}${GUIDE_IA_BTP.pdfPath}`;
  const imageAbsolute = `${base}${GUIDE_IA_BTP.ogPath}`;
  const orgId = siteSchemaOrganizationId(base);
  const personId = siteSchemaPersonId(base);
  const articleId = `${pageUrl}#article`;
  const documentId = `${pageUrl}#document`;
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
        name: 'Ressources',
        item: `${base}${LINKS.ressources}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Guide IA BTP',
        item: pageUrl,
      },
    ],
  };

  const articleNode = {
    '@type': 'Article',
    '@id': articleId,
    headline: GUIDE_IA_BTP_SCHEMA_NAME,
    description: GUIDE_IA_BTP_META_DESCRIPTION,
    datePublished: GUIDE_IA_BTP.datePublished,
    dateModified: GUIDE_IA_BTP.dateModified,
    inLanguage: 'fr-FR',
    author: { '@id': personId },
    publisher: { '@id': orgId },
    mainEntityOfPage: pageUrl,
    image: imageAbsolute,
    url: pageUrl,
  };

  const digitalDocumentNode = {
    '@type': 'DigitalDocument',
    '@id': documentId,
    name: GUIDE_IA_BTP.documentName,
    encodingFormat: 'application/pdf',
    url: pdfAbsolute,
    numberOfPages: GUIDE_IA_BTP.pages,
    inLanguage: 'fr-FR',
    isAccessibleForFree: true,
    datePublished: GUIDE_IA_BTP.datePublished,
    author: { '@id': personId },
    about: ABOUT_TOPICS.map((name) => ({ '@type': 'Thing', name })),
  };

  const faqNode = {
    '@type': 'FAQPage',
    '@id': faqId,
    mainEntity: GUIDE_IA_BTP_FAQ.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      articleNode,
      digitalDocumentNode,
      personNode,
      organizationNode,
      faqNode,
      breadcrumbNode,
    ],
  };
}
