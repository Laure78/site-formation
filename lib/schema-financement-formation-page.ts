/**
 * JSON-LD @graph — page `/financement-formation` (WebPage, FAQPage, BreadcrumbList).
 */
import {
  FAQ_FINANCEMENT_FORMATION_PAGE,
  FINANCEMENT_FORMATION_DATE_MODIFIED,
  FINANCEMENT_FORMATION_META_DESCRIPTION,
  FINANCEMENT_FORMATION_META_TITLE,
  FINANCEMENT_FORMATION_PATH,
} from '@/lib/financement-formation-page-config';
import { getBreadcrumbSchema, getFAQSchema, SITE_CONFIG } from '@/lib/seo';

const BASE = SITE_CONFIG.url.replace(/\/$/, '');
const CANONICAL = `${BASE}${FINANCEMENT_FORMATION_PATH}`;

export function getFinancementFormationPageJsonLd(): Record<string, unknown> {
  const faq = getFAQSchema(FAQ_FINANCEMENT_FORMATION_PAGE);
  const breadcrumb = getBreadcrumbSchema([
    { name: 'Accueil', path: '/' },
    { name: 'Financement', path: FINANCEMENT_FORMATION_PATH },
  ]);

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebPage',
      '@id': `${CANONICAL}#webpage`,
      url: CANONICAL,
      name: `${FINANCEMENT_FORMATION_META_TITLE} | Laure Olivié`,
      description: FINANCEMENT_FORMATION_META_DESCRIPTION,
      inLanguage: 'fr-FR',
      dateModified: FINANCEMENT_FORMATION_DATE_MODIFIED,
      isPartOf: { '@id': `${BASE}/#website` },
      about: [
        { '@type': 'Thing', name: 'Financement formation professionnelle' },
        { '@type': 'Thing', name: 'Formation IA BTP' },
        { '@type': 'Thing', name: 'OPCO Constructys' },
        { '@type': 'Thing', name: 'OPCO Atlas' },
        { '@type': 'Thing', name: 'OPCO EP' },
      ],
      mainEntity: { '@id': `${CANONICAL}#faq` },
    },
    breadcrumb,
  ];

  if (faq) {
    graph.push({ ...faq, '@id': `${CANONICAL}#faq` });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}