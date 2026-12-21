/**
 * JSON-LD page ressource DOE — Article + BreadcrumbList + FAQPage + HowTo (tutoriel skill).
 */
import { LINKS } from '@/lib/internal-links';
import { DOE_H1, DOE_RESSOURCE_PATH, DOE_SCHEMA_NAME } from '@/lib/doe-ressource-landing-content';
import { SITE_CONFIG } from '@/lib/seo';
import type { TutoData } from '@/lib/tutos/types';

const SITE_BASE = SITE_CONFIG.url.replace(/\/$/, '');

function authorPersonNode() {
  return {
    '@type': 'Person',
    name: SITE_CONFIG.name,
    url: `${SITE_BASE}${LINKS.aPropos}`,
    affiliation: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
  };
}

export function buildDoeRessourcePageJsonLd(
  tuto: TutoData,
  metaDescription: string,
): Record<string, unknown> {
  const url = `${SITE_BASE}${DOE_RESSOURCE_PATH}`;
  const author = authorPersonNode();
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: DOE_SCHEMA_NAME,
      description: metaDescription,
      inLanguage: 'fr-FR',
      datePublished: tuto.publishedAt,
      dateModified: tuto.updatedAt,
      author,
      mainEntityOfPage: { '@type': 'WebPage', '@id': `${url}#webpage` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_BASE },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Ressources',
          item: `${SITE_BASE}${LINKS.ressources}`,
        },
        { '@type': 'ListItem', position: 3, name: DOE_SCHEMA_NAME, item: url },
      ],
    },
    {
      '@type': 'HowTo',
      '@id': `${url}#howto`,
      name: 'Créer un skill Claude pour constituer un DOE',
      description: metaDescription,
      inLanguage: 'fr-FR',
      totalTime: `PT${tuto.totalTimeMinutes}M`,
      author,
      step: tuto.steps.map((s) => ({
        '@type': 'HowToStep',
        position: s.number,
        name: s.title,
        text: s.intro?.trim() || s.title,
      })),
    },
  ];

  if (tuto.faq.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: tuto.faq.map((it) => {
        const answerText = [it.a, it.aDetail].filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
        return {
          '@type': 'Question',
          name: it.q,
          acceptedAnswer: { '@type': 'Answer', text: answerText },
        };
      }),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}