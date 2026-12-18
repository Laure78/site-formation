/**
 * Données carte pour l’index `/blog` (liste redesign).
 * Dérive extrait, temps de lecture et type de contenu depuis `BlogArticle`.
 */

import {
  BLOG_CATEGORIES,
  estimateWordCountFromArticle,
  getArticleCategory,
  type BlogArticle,
  type BlogCategoryId,
} from '@/lib/blog';
import { getBlogArticleCanonicalPath } from '@/lib/blog-article-path';

export type BlogContentTypeLabel = 'Guide.' | 'Article.' | 'Newsletter.';

export type BlogCardData = {
  slug: string;
  href: string;
  title: string;
  excerpt: string;
  date: string;
  dateLabel: string;
  categoryId: BlogCategoryId;
  categoryLabel: string;
  readingTimeLabel: string;
  contentTypeLabel: BlogContentTypeLabel;
};

function pad2(n: number): string {
  return n.toString().padStart(2, '0');
}

/** Format « ÉDITION DU JJ.MM.AAAA » (mono, majuscules). */
export function formatBlogEditionDate(isoDate: string): string {
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return 'ÉDITION DU —';
  return `ÉDITION DU ${pad2(d.getDate())}.${pad2(d.getMonth() + 1)}.${d.getFullYear()}`;
}

export function resolveBlogReadingTimeLabel(article: BlogArticle): string {
  if (article.readingTime?.trim()) {
    const raw = article.readingTime.trim();
    if (/min/i.test(raw)) return raw.replace(/\s*de lecture\s*$/i, '').trim();
    return raw;
  }
  const words = estimateWordCountFromArticle(article);
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min`;
}

export function resolveBlogContentTypeLabel(article: BlogArticle): BlogContentTypeLabel {
  const hay = `${article.slug} ${article.title}`.toLowerCase();
  if (/\bnewsletter\b|\blettre\b/.test(hay)) return 'Newsletter.';
  if (/\bguide\b/.test(hay)) return 'Guide.';
  const words = estimateWordCountFromArticle(article);
  const minutes = article.readingTime
    ? Number.parseInt(article.readingTime, 10) || Math.max(1, Math.round(words / 200))
    : Math.max(1, Math.round(words / 200));
  if (minutes >= 10) return 'Guide.';
  return 'Article.';
}

export function toBlogCardData(article: BlogArticle): BlogCardData {
  const categoryId = getArticleCategory(article.slug);
  return {
    slug: article.slug,
    href: getBlogArticleCanonicalPath(article),
    title: article.title,
    excerpt: (article.cardDescription?.trim() || article.description).trim(),
    date: article.date,
    dateLabel: formatBlogEditionDate(article.date),
    categoryId,
    categoryLabel: BLOG_CATEGORIES[categoryId],
    readingTimeLabel: resolveBlogReadingTimeLabel(article),
    contentTypeLabel: resolveBlogContentTypeLabel(article),
  };
}

/** Liste triée (date desc) — à appeler côté serveur. */
export function buildBlogIndexCards(articles: BlogArticle[]): BlogCardData[] {
  return articles
    .slice()
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .map(toBlogCardData);
}

export function getBlogCategoryFilterOptions(
  cards: BlogCardData[]
): { id: BlogCategoryId; label: string; count: number }[] {
  const counts = new Map<BlogCategoryId, number>();
  for (const card of cards) {
    counts.set(card.categoryId, (counts.get(card.categoryId) ?? 0) + 1);
  }
  return (Object.keys(BLOG_CATEGORIES) as BlogCategoryId[])
    .map((id) => ({
      id,
      label: BLOG_CATEGORIES[id],
      count: counts.get(id) ?? 0,
    }))
    .filter((c) => c.count > 0);
}
