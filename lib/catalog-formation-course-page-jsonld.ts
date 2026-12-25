/**
 * JSON-LD Course + Offer pour les fiches catalogue (BTP-01, IA appels d’offres, BTP-04, etc.) (Script next/script).
 */

import {
  FORMATIONS_CATALOG_SCHEMA,
  type FormationCatalogEntry,
} from '@/lib/schema-course-formations';
import {
  SCHEMA_LINKEDIN_PROFILE_URL,
  SCHEMA_PERSON_LAURE,
  SCHEMA_PUBLIC_SITE_URL,
} from '@/lib/schema-constants';
import { SITE, siteProviderIdentifierSchema, siteSchemaOrganizationId } from '@/lib/site-config';
import {
  FORMATION_COURSE_OFFER_CATEGORY,
  buildFormationFicheCourseJsonLd,
} from '@/lib/schema-formation-course-jsonld';
import { tarifHtDepuisBadgeCatalogue } from '@/lib/tarifs-sessions';

export function getFormationCatalogEntryByPath(
  path: FormationCatalogEntry['path']
): FormationCatalogEntry | undefined {
  return FORMATIONS_CATALOG_SCHEMA.find((e) => e.path === path);
}

/** Schéma aligné fiche (description = meta / chapô si fournie). */
export function buildCatalogFormationCoursePageSchema(
  entry: FormationCatalogEntry,
  pageDescription?: string
): Record<string, unknown> {
  const base = SCHEMA_PUBLIC_SITE_URL.replace(/\/$/, '');
  const description = pageDescription?.trim() || entry.description;
  const courseUrl = `${base}${entry.path}`;

  const offer: Record<string, unknown> = {
    '@type': 'Offer',
    priceCurrency: 'EUR',
    category: FORMATION_COURSE_OFFER_CATEGORY,
    availability: 'https://schema.org/InStock',
    validFrom: '2026-01-01',
    url: courseUrl,
  };
  offer.price = String(tarifHtDepuisBadgeCatalogue(entry.level));

  return {
    ...buildFormationFicheCourseJsonLd({
      name: entry.name,
      description,
      path: entry.path,
      courseCode: entry.ref,
      educationalLevel: entry.level === 'DÉBUTANT' ? 'Fondamentaux' : 'Perfectionnement',
      teaches: entry.teaches,
      organizationId: siteSchemaOrganizationId(base),
      instructorName: SCHEMA_PERSON_LAURE.name,
    }),
    provider: {
      '@type': 'Organization',
      '@id': siteSchemaOrganizationId(base),
      name: SITE.raisonSociale,
      url: base,
      identifier: (() => {
        const id = siteProviderIdentifierSchema();
        return { '@type': 'PropertyValue', name: id.name, value: id.value };
      })(),
      sameAs: [SCHEMA_LINKEDIN_PROFILE_URL],
    },
    instructor: {
      '@type': 'Person',
      name: SCHEMA_PERSON_LAURE.name,
      jobTitle: SCHEMA_PERSON_LAURE.jobTitle,
      url: `${base}/a-propos`,
    },
    offers: offer,
  };
}
