import type { GoogleReviewEntry } from '@/data/googleReviews';
import { GoogleReviewsGrid } from '@/components/avis-clients/GoogleReviewsGrid';
import { GoogleGLogo } from '@/components/avis-clients/GoogleGLogo';
import { Reveal } from '@/components/motion/Reveal';
import { SCHEMA_GOOGLE_REVIEW_SUBMIT_URL, SCHEMA_GOOGLE_REVIEWS_VIEW_URL } from '@/lib/schema-constants';
import { OFC_CTA_PRIMARY, OFC_CTA_SECONDARY } from '@/lib/ofc-interaction-classes';
import { OFC_SEC, OFC_SECTION_INNER } from '@/lib/ofc-section-classes';
import { ExternalLink } from 'lucide-react';

type AvisClientsTestimonialsSectionProps = {
  reviews: GoogleReviewEntry[];
  googleUrl: string;
};

export function AvisClientsTestimonialsSection({
  reviews,
  googleUrl = SCHEMA_GOOGLE_REVIEWS_VIEW_URL,
}: AvisClientsTestimonialsSectionProps) {
  return (
    <section className={OFC_SEC.white} aria-labelledby="temoignages-clients-title">
      <div className={OFC_SECTION_INNER}>
        <Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <h2
              id="temoignages-clients-title"
              className="font-display text-2xl font-bold text-slate-900 md:text-2xl"
            >
              Ils partagent leur expérience
            </h2>
            <span className="hidden h-6 w-px bg-slate-200 sm:inline" aria-hidden />
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <GoogleGLogo size={18} />
              <span>Avis Google</span>
            </div>
          </div>
          <p className="mt-4 max-w-3xl text-slate-600 md:text-lg">
            Extraits de témoignages publiés sur Google, cités fidèlement lorsque la republication est
            autorisée. Pour l&apos;historique complet, consultez la fiche officielle.
          </p>
        </Reveal>

        <div className="mt-10">
          <GoogleReviewsGrid reviews={reviews} googleUrl={googleUrl} />
        </div>

        {reviews.length > 0 ? (
          <Reveal className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={googleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${OFC_CTA_PRIMARY} inline-flex items-center justify-center gap-2`}
            >
              Voir tous les avis Google
              <ExternalLink size={18} aria-hidden />
            </a>
            <a
              href={SCHEMA_GOOGLE_REVIEW_SUBMIT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${OFC_CTA_SECONDARY} inline-flex items-center justify-center gap-2`}
            >
              Laisser un avis Google
              <ExternalLink size={18} aria-hidden />
            </a>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}