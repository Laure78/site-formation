/**
 * JSON-LD — hub CollectionPage + fiches Article / FAQPage / BreadcrumbList.
 */
import {
  CAS_CLIENTS_HUB,
  casClientPath,
  getCasClientsOrdered,
  type CasClientFiche,
} from '@/lib/cas-clients';
import { ETUDES_DE_CAS_HUB_CARDS } from '@/lib/etudes-de-cas-hub';
import { LINKS } from '@/lib/internal-links';
import {
  SITE,
  SITE_PERSON_JOB_TITLE,
  siteSchemaOrganizationId,
} from '@/lib/site-config';
import { SCHEMA_PUBLIC_SITE_URL, schemaPersonNodeId } from '@/lib/schema-constants';
import { buildBreadcrumbListJsonLd } from '@/lib/seo';

const BASE = SCHEMA_PUBLIC_SITE_URL.replace(/\/$/, '');

export function buildCasClientsHubJsonLd(): Record<string, unknown> {
  const canonical = `${BASE}${LINKS.casClients}`;
  const fiches = getCasClientsOrdered();
  const ficheItems = fiches.map((fiche, idx) => ({
    '@type': 'ListItem' as const,
    position: idx + 1,
    url: `${BASE}${casClientPath(fiche.slug)}`,
    name: fiche.h1,
  }));
  const etudeItems = ETUDES_DE_CAS_HUB_CARDS.map((etude, idx) => ({
    '@type': 'ListItem' as const,
    position: fiches.length + idx + 1,
    url: `${BASE}${etude.href}`,
    name: etude.title,
  }));
  const itemListElement = [...ficheItems, ...etudeItems];

  const orgId = siteSchemaOrganizationId(BASE);

  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${canonical}#collection`,
    name: CAS_CLIENTS_HUB.schemaName,
    description: CAS_CLIENTS_HUB.metaDescription,
    url: canonical,
    inLanguage: 'fr-FR',
    isPartOf: { '@type': 'WebSite', name: 'laureolivie.fr', url: BASE },
    about: { '@type': 'EducationalOrganization', '@id': orgId },
    publisher: { '@type': 'EducationalOrganization', '@id': orgId },
    dateModified: CAS_CLIENTS_HUB.dateModified,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: itemListElement.length,
      itemListElement,
    },
  };
}

export function buildCasClientsHubBreadcrumbJsonLd(): Record<string, unknown> {
  return buildBreadcrumbListJsonLd([
    { name: 'Accueil', url: BASE },
    { name: 'Cas clients', url: `${BASE}${LINKS.casClients}` },
  ]);
}

export function buildCasClientArticleJsonLd(fiche: CasClientFiche): Record<string, unknown> {
  const url = `${BASE}${casClientPath(fiche.slug)}`;
  const orgId = siteSchemaOrganizationId(BASE);
  const personId = schemaPersonNodeId(BASE);

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: fiche.h1,
    description: fiche.metaDescription,
    url,
    inLanguage: 'fr-FR',
    datePublished: fiche.dateModified,
    dateModified: fiche.dateModified,
    author: {
      '@type': 'Person',
      '@id': personId,
      name: SITE.marque,
      jobTitle: SITE_PERSON_JOB_TITLE,
    },
    publisher: {
      '@type': 'EducationalOrganization',
      '@id': orgId,
      name: SITE.marque,
      legalName: SITE.raisonSociale,
      url: BASE,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  };
}

export function buildCasClientFaqJsonLd(fiche: CasClientFiche): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: fiche.faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildCasClientBreadcrumbJsonLd(fiche: CasClientFiche): Record<string, unknown> {
  const crumbLabel = fiche.premium?.breadcrumbLabel ?? fiche.hub.metier;
  return buildBreadcrumbListJsonLd([
    { name: 'Accueil', url: BASE },
    { name: 'Cas clients', url: `${BASE}${LINKS.casClients}` },
    { name: crumbLabel, url: `${BASE}${casClientPath(fiche.slug)}` },
  ]);
}
