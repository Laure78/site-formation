import { ExternalLink } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import { SCHEMA_GOOGLE_REVIEW_SUBMIT_URL } from '@/lib/schema-constants';
import { OFC_CTA_PRIMARY } from '@/lib/ofc-interaction-classes';
import { OFC_SEC, OFC_SECTION_INNER } from '@/lib/ofc-section-classes';

/** CTA compact — déposer un avis Google (lien officiel). */
export function AvisClientsLeaveReviewCta() {
  return (
    <section className={OFC_SEC.whiteCompact} aria-labelledby="laisser-avis-google-title">
      <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 md:flex-row md:items-center md:p-8">
            <div>
              <h2
                id="laisser-avis-google-title"
                className="font-display text-xl font-bold text-slate-900 md:text-2xl"
              >
                Vous avez participé à l&apos;une de nos formations&nbsp;?
              </h2>
              <p className="mt-2 text-sm text-slate-600 md:text-base">
                Votre retour sur Google aide les professionnels du BTP à choisir une formation adaptée.
              </p>
            </div>
            <a
              href={SCHEMA_GOOGLE_REVIEW_SUBMIT_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Laisser un avis Google (ouvre un nouvel onglet)"
              className={`${OFC_CTA_PRIMARY} inline-flex shrink-0 items-center justify-center gap-2`}
            >
              Laisser un avis Google
              <ExternalLink size={18} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}