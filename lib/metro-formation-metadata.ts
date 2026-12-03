import type { Metadata } from 'next';
import type { PillarPagePath } from '@/lib/content-updated-at';
import { buildMetadata } from '@/lib/seo';
import type { ServiceArea } from '@/lib/service-areas';

/** Métadonnées SEO des pages `/formation-ia-btp-{ville}` — suffixe marque via `buildMetadata`. */
export function buildMetroFormationMetadata(area: ServiceArea): Metadata {
  const path = area.path as PillarPagePath;
  return buildMetadata({
    title: area.seo.metaTitle,
    description: area.seo.metaDescription,
    descriptionFinal: true,
    path,
    openGraphType: 'website',
    keywords: [...area.seo.keywords],
    image: {
      url: '/images/laure-olivie-formatrice-ia-btp-qualiopi.webp',
      width: 1200,
      height: 630,
      alt: area.seo.ogAlt,
    },
  });
}