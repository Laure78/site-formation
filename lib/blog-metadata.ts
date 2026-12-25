import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { joinTitleSegments } from '@/utils/metadata';
import { computeBlogListing } from '@/lib/blog-index-query';
import {
  blogCategoryListingHref,
  blogIndexListingHref,
} from '@/lib/blog-index-urls';
import type { BlogCategoryId } from '@/lib/blog';

/** Meta description index blog — 140–160 car., phrase complète. */
const DESC =
  "Articles IA pour le BTP : devis, CCTP, DCE, appels d'offres, ChatGPT, Constructys. Guides pratiques Laure Olivié (OFC), Qualiopi, présentiel Île-de-France.";

const OG = {
  url: '/og/og-blog-formation-ia-btp.png',
  width: 1200,
  height: 630,
  alt: 'Blog formation IA BTP — conseils ChatGPT et Claude pour le chantier',
} as const;

/** Pages liste blog indexables (index, follow) — page 1 uniquement. */
const BLOG_LISTING_ROBOTS: Metadata['robots'] = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    'max-snippet': -1,
    'max-image-preview': 'large',
    'max-video-preview': -1,
  },
};

/** Pagination `/blog/page/[n]` (n ≥ 2) — hors index, liens suivis. */
const BLOG_PAGINATION_ROBOTS: Metadata['robots'] = {
  index: false,
  follow: true,
};

function withPagination(
  meta: Metadata,
  pageNum: number,
  totalPages: number,
  hrefForPage: (page: number) => string
): Metadata {
  if (totalPages <= 1) return meta;
  const pagination: NonNullable<Metadata['pagination']> = {};
  if (pageNum > 1) pagination.previous = hrefForPage(pageNum - 1);
  if (pageNum < totalPages) pagination.next = hrefForPage(pageNum + 1);
  if (!pagination.previous && !pagination.next) return meta;
  return { ...meta, pagination };
}

/**
 * Métadonnées index `/blog` et `/blog/page/N`.
 * - canonical auto-référencé via `path` (jamais forcé vers `/blog` sur les pages ≥ 2)
 * - title paginé via `joinTitleSegments` + `buildBrandedTitle` (≤ 60 car.)
 * - robots : index,follow sur `/blog` ; noindex,follow sur `/blog/page/N` (N ≥ 2)
 * - `pagination.previous` / `pagination.next` → `<link rel="prev|next">`
 */
export function getBlogIndexMetadata(path: string, pageNum: number): Metadata {
  const isFirst = pageNum <= 1;
  /** Segment seul — `createPageMetadata` ajoute « | Laure Olivié » (budget ≤ 45 car.). */
  const shortTitle = isFirst
    ? 'Blog IA pour le BTP — guides et cas d\'usage'
    : joinTitleSegments('Blog IA BTP', `page ${pageNum}`);

  const { totalPages } = computeBlogListing({
    page: 1,
    categoryId: null,
    q: null,
    excludeFeatured: true,
  });

  const meta = createPageMetadata({
    title: shortTitle,
    description: DESC,
    descriptionFinal: true,
    path,
    keywords: null,
    appendAuthorSuffix: false,
    image: OG,
    robots: isFirst ? BLOG_LISTING_ROBOTS : BLOG_PAGINATION_ROBOTS,
  });

  return withPagination(meta, pageNum, totalPages, blogIndexListingHref);
}

export function getBlogCategoryMetadata(
  path: string,
  pageNum: number,
  categoryLabel: string,
  categoryId: BlogCategoryId
): Metadata {
  const isFirst = pageNum <= 1;
  const shortTitle = isFirst
    ? joinTitleSegments('Articles IA BTP', categoryLabel)
    : joinTitleSegments('Blog IA BTP', categoryLabel, `p.${pageNum}`);

  const { totalPages } = computeBlogListing({
    page: 1,
    categoryId,
    q: null,
    excludeFeatured: false,
  });

  /** Descriptions manuelles 140–160 car. — mot-clé en tête + CTA éditorial. */
  const categoryDescriptions: Record<BlogCategoryId, string> = {
    chatgpt:
      'ChatGPT et bonnes pratiques BTP : fiabilité, RGPD, DTU et premiers pas IA. Guides Laure Olivié (OFC), Qualiopi, présentiel Île-de-France. Rendez-vous découverte gratuit.',
    devis:
      'IA devis et chiffrage BTP : comparer offres, structurer un devis, contrôler les totaux. Guides Laure Olivié (OFC), Qualiopi, présentiel Île-de-France.',
    'appels-offres':
      "IA appels d'offres BTP : mémoire technique, CCTP, plans d'exécution et DCE. Guides Laure Olivié (OFC), Qualiopi, présentiel Île-de-France. Visio.",
    financement:
      "Financer une formation IA : Constructys, OPCO Atlas, session collective ou intra. Étapes Laure Olivié, Qualiopi, présentiel Île-de-France. Visio.",
    metiers:
      'IA par métier BTP : conducteur de travaux, MOE, AMO, entreprises spécialisées. Guides Laure Olivié (OFC), Qualiopi, présentiel Île-de-France.',
    rh: 'RH et recrutement BTP avec l’IA : offres d’emploi, annonces et sourcing. Guides Laure Olivié (OFC) pour les PME du bâtiment, Qualiopi, présentiel IDF.',
    productivite:
      'Productivité BTP avec l’IA : mails, Excel, relances, DOE et échéances. Guides Laure Olivié (OFC), Qualiopi, présentiel Île-de-France. Rendez-vous découverte gratuit.',
    management:
      'IA et management BTP : adoption, dirigeants et retours d’équipes. Articles Laure Olivié, Qualiopi, présentiel Île-de-France. Rendez-vous découverte.',
  };

  const categoryDescription = categoryDescriptions[categoryId];

  const meta = createPageMetadata({
    title: shortTitle,
    description: categoryDescription,
    descriptionFinal: true,
    path,
    keywords: null,
    appendAuthorSuffix: false,
    image: OG,
    robots: BLOG_LISTING_ROBOTS,
  });

  return withPagination(meta, pageNum, totalPages, (p) =>
    blogCategoryListingHref(categoryId, p)
  );
}
