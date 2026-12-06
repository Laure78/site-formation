import type { GoogleReviewEntry } from '@/data/googleReviews';
import { GoogleReviewsGrid } from '@/components/avis-clients/GoogleReviewsGrid';
import { SCHEMA_GOOGLE_REVIEWS_VIEW_URL } from '@/lib/schema-constants';
import { OFC_CTA_SECONDARY } from '@/lib/ofc-interaction-classes';
import { ExternalLink } from 'lucide-react';

type GoogleReviewsEmbedProps = {
  reviews?: GoogleReviewEntry[];
  googleUrl?: string;
};

function GoogleReviewsEmptyFallback({ googleUrl }: { googleUrl: string }) {
  return (
    <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-slate-50 px-5 py-6" role="status">
      <p className="max-w-2xl text-slate-700">
        Les avis détaillés ne sont pas disponibles ici pour le moment. Consultez la fiche Google
        Business Profile d&apos;organisme de formation Laure Olivié pour lire les témoignages publics.
      </p>
      <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
        <a
          href={googleUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Voir tous les avis Google (ouvre un nouvel onglet)"
          className={`${OFC_CTA_SECONDARY} inline-flex items-center justify-center gap-2`}
        >
          Voir tous les avis sur Google
          <ExternalLink size={16} strokeWidth={1.5} aria-hidden="true" />
        </a>
        <p className="text-sm text-slate-500">
          Lien direct :{' '}
          <a
            href={googleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[var(--accent)] hover:underline"
          >
            fiche Laure Olivié sur Google
          </a>
        </p>
      </div>
    </div>
  );
}

/** Avis Google — grille responsive (pas de carrousel automatique). */
export function GoogleReviewsEmbed({
  reviews = [],
  googleUrl = SCHEMA_GOOGLE_REVIEWS_VIEW_URL,
}: GoogleReviewsEmbedProps) {
  if (reviews.length > 0) {
    return <GoogleReviewsGrid reviews={reviews} googleUrl={googleUrl} hideEmptyFallback />;
  }

  return <GoogleReviewsEmptyFallback googleUrl={googleUrl} />;
}