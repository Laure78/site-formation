import type { GoogleReviewEntry } from '@/data/googleReviews';
import { GoogleReviewsGrid } from '@/components/avis-clients/GoogleReviewsGrid';
import { Reveal } from '@/components/motion/Reveal';
import { SCHEMA_GOOGLE_REVIEWS_VIEW_URL } from '@/lib/schema-constants';
import { OFC_CTA_PRIMARY } from '@/lib/ofc-interaction-classes';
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
          <h2
            id="temoignages-clients-title"
            className="font-display text-2xl font-bold text-slate-900 md:text-2xl"
          >
            Ils partagent leur expérience de nos formations IA BTP
          </h2>
          <p className="mt-4 max-w-3xl text-slate-600 md:text-lg">
            Extraits de témoignages publiés sur Google ou recueillis avec accord explicite de leurs
            auteurs. Pour le détail et l&apos;historique complet, consultez la fiche Google.
          </p>
        </Reveal>

        <div className="mt-10">
          <GoogleReviewsGrid reviews={reviews} googleUrl={googleUrl} />
        </div>

        {reviews.length > 0 ? (
          <Reveal className="mt-10">
            <a
              href={googleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${OFC_CTA_PRIMARY} inline-flex items-center gap-2`}
            >
              Voir tous les avis Google
              <ExternalLink size={18} aria-hidden />
            </a>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}