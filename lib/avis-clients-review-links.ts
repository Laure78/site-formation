import type { GoogleReviewEntry } from '@/data/googleReviews';
import { SCHEMA_GOOGLE_REVIEWS_VIEW_URL } from '@/lib/schema-constants';

const AGGREGATOR_HOSTS = ['centre.contact'] as const;

function isIndividualGoogleReviewUrl(url: string): boolean {
  try {
    const host = new URL(url).hostname.replace(/^www\./, '');
    return !AGGREGATOR_HOSTS.some((blocked) => host === blocked || host.endsWith(`.${blocked}`));
  } catch {
    return false;
  }
}

/** Lien officiel vers l’avis ou, à défaut, la fiche Google Business Profile. */
export function resolveGoogleReviewSourceLink(review: GoogleReviewEntry): {
  href: string;
  label: string;
} {
  const candidate =
    review.sourceReviewUrl?.trim() ||
    review.authorUrl?.trim() ||
    '';

  if (candidate && isIndividualGoogleReviewUrl(candidate)) {
    return { href: candidate, label: 'Voir sur Google' };
  }

  return {
    href: SCHEMA_GOOGLE_REVIEWS_VIEW_URL,
    label: 'Voir la fiche Google',
  };
}