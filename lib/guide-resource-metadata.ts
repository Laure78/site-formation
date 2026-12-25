import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/seo';
import { getSiteGuide, siteMetadataGeoOther, type SiteGuideId } from '@/lib/site-config';
import { siteGuideShareOgAlt } from '@/lib/schema/guide';
import {
  assertMetaDescriptionLength,
  buildTitle,
  OG_SITE_NAME,
} from '@/utils/metadata';

const GUIDE_TITLE_SEGMENT: Record<SiteGuideId, string> = {
  claude: 'Guide Claude BTP gratuit : 10 prompts et tutoriels IA',
  chatgpt: 'Guide ChatGPT BTP : conducteur de travaux',
};

const GUIDE_META_DESCRIPTION: Record<SiteGuideId, string> = {
  claude:
    'Téléchargez gratuitement le guide Claude pour le BTP : 25 pages, 10 prompts métier, projets, skills et connecteurs pour les pros du chantier.',
  chatgpt:
    'Guide ChatGPT BTP gratuit (24 pages) : prompts, skills, plugins et mode Work pour le conducteur de travaux. 10 modèles — rendez-vous découverte gratuit OFC.',
};

function toIso8601Utc(date: string): string {
  return `${date}T12:00:00.000Z`;
}

function absoluteAsset(baseUrl: string, path: string): string {
  const base = baseUrl.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Métadonnées OG/Twitter des pages `/ressources/guide-*-btp` (JPEG + WebP 1200×630). */
export function buildGuideResourceMetadata(guideId: SiteGuideId): Metadata {
  const guide = getSiteGuide(guideId);
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, '');
  const canonical = `${baseUrl}${guide.path}`;
  const titleSegment = GUIDE_TITLE_SEGMENT[guideId];
  const htmlTitle = buildTitle(titleSegment);
  const description = GUIDE_META_DESCRIPTION[guideId];
  assertMetaDescriptionLength(description, guide.path);

  const ogAlt = siteGuideShareOgAlt(guide);
  const jpgUrl = absoluteAsset(baseUrl, guide.ogImageJpg);
  const webpUrl = absoluteAsset(baseUrl, guide.ogImageWebp);

  const publishedTime = toIso8601Utc(guide.datePublished);
  const modifiedTime = toIso8601Utc(guide.dateModified);

  return {
    title: { absolute: htmlTitle },
    description,
    openGraph: {
      type: 'article',
      url: canonical,
      siteName: OG_SITE_NAME,
      locale: 'fr_FR',
      title: htmlTitle,
      description,
      publishedTime,
      modifiedTime,
      authors: ['Laure Olivié'],
      section: 'Ressources IA BTP',
      images: [
        {
          url: jpgUrl,
          width: 1200,
          height: 630,
          alt: ogAlt,
          type: 'image/jpeg',
        },
        {
          url: webpUrl,
          width: 1200,
          height: 630,
          alt: ogAlt,
          type: 'image/webp',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: htmlTitle,
      description,
      images: [jpgUrl],
    },
    alternates: {
      canonical,
      languages: { 'fr-FR': canonical, 'x-default': canonical },
    },
    other: {
      ...siteMetadataGeoOther(),
      'article:author': 'Laure Olivié',
      'article:published_time': publishedTime,
      'article:modified_time': modifiedTime,
      'article:section': 'Ressources IA BTP',
    },
  };
}

export function guideResourceMetaDescription(guideId: SiteGuideId): string {
  return GUIDE_META_DESCRIPTION[guideId];
}