'use client';

import { useCallback, useState } from 'react';
import type { GoogleReviewEntry } from '@/data/googleReviews';
import { GoogleReviewCard } from '@/components/avis-clients/GoogleReviewCard';
import { SCHEMA_GOOGLE_REVIEWS_VIEW_URL } from '@/lib/schema-constants';
import { OFC_CTA_SECONDARY } from '@/lib/ofc-interaction-classes';
import { ExternalLink } from 'lucide-react';

/** Affiche 6 à 9 avis au chargement (Places API renvoie au plus ~5 avis). */
const PAGE_SIZE = 9;

type GoogleReviewsGridProps = {
  reviews: GoogleReviewEntry[];
  /** Ne pas afficher le fallback « avis indisponibles » (section Google dédiée). */
  hideEmptyFallback?: boolean;
  googleUrl?: string;
};

export function GoogleReviewsGrid({
  reviews,
  hideEmptyFallback = false,
  googleUrl = SCHEMA_GOOGLE_REVIEWS_VIEW_URL,
}: GoogleReviewsGridProps) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const shown = reviews.slice(0, visibleCount);
  const hasMore = visibleCount < reviews.length;

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, reviews.length));
  }, [reviews.length]);

  if (reviews.length === 0) {
    if (hideEmptyFallback) return null;
    return (
      <div
        className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm md:p-10"
        role="status"
      >
        <p className="max-w-2xl text-slate-700">
          Les extraits détaillés de témoignages Google ne sont pas encore publiés sur cette page
          (accès API Places en cours de rétablissement ou validation des droits de republication).
          En attendant, tous les avis publics restent consultables sur la fiche Google Business
          Profile.
        </p>
        <a
          href={googleUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${OFC_CTA_SECONDARY} mt-6 inline-flex items-center gap-2`}
        >
          Consulter tous les avis sur Google
          <ExternalLink size={16} strokeWidth={1.5} aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((review) => (
          <div key={review.id}>
            <GoogleReviewCard review={review} />
          </div>
        ))}
      </div>

      {hasMore ? (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={loadMore}
            className={`${OFC_CTA_SECONDARY} inline-flex min-h-11 items-center gap-2 px-8`}
          >
            Afficher plus d&apos;avis ↓
          </button>
        </div>
      ) : null}
    </>
  );
}
