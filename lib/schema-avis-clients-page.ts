/**
 * JSON-LD — page `/avis-clients` (WebPage + BreadcrumbList, sans Review / AggregateRating).
 */
import {
  AVIS_CLIENTS_META_DESCRIPTION,
  AVIS_CLIENTS_META_TITLE,
  AVIS_CLIENTS_PATH,
} from '@/lib/avis-clients-page-config';
import { getBreadcrumbSchema, SITE_CONFIG } from '@/lib/seo';

const BASE = SITE_CONFIG.url.replace(/\/$/, '');
const CANONICAL = `${BASE}${AVIS_CLIENTS_PATH}`;

export function getAvisClientsPageJsonLd(): Record<string, unknown> {
  const breadcrumb = getBreadcrumbSchema([
    { name: 'Accueil', path: '/' },
    { name: 'Avis clients', path: AVIS_CLIENTS_PATH },
  ]);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${CANONICAL}#webpage`,
        url: CANONICAL,
        name: AVIS_CLIENTS_META_TITLE,
        description: AVIS_CLIENTS_META_DESCRIPTION,
        inLanguage: 'fr-FR',
        isPartOf: { '@id': `${BASE}/#website` },
        about: [
          { '@type': 'Thing', name: 'Formation IA BTP' },
          { '@type': 'Thing', name: 'Témoignages clients' },
          { '@type': 'Organization', name: 'OFC Création d\'Entreprise' },
        ],
      },
      breadcrumb,
    ],
  };
}