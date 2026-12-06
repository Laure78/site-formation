import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { QualiopiBadge } from '@/components/QualiopiLogo';
import { StarRating } from '@/components/avis-clients/StarRating';
import { Reveal } from '@/components/motion/Reveal';
import type { AvisClientsAggregate } from '@/lib/google-reviews-page';
import {
  formatGoogleConsultationDateFr,
  type GoogleAggregateSource,
} from '@/lib/avis-clients-google-public';
import { formatRating } from '@/lib/google-reviews';
import { LINKS } from '@/lib/internal-links';
import {
  OFC_CTA_PRIMARY,
  OFC_CTA_SECONDARY,
  OFC_TYPE_HERO,
  OFC_TYPE_LABEL,
  OFC_TYPE_LEAD,
} from '@/lib/ofc-interaction-classes';
import { OFC_SEC, OFC_SECTION_INNER } from '@/lib/ofc-section-classes';
import { MARQUE_COMMERCIALE } from '@/lib/marque-identite';
import { OFC_IDENTITE } from '@/lib/ofc-identite';

type AvisClientsHeroProps = {
  aggregate: AvisClientsAggregate;
  aggregateSource: GoogleAggregateSource;
  googleUrl: string;
};

export function AvisClientsHero({ aggregate, aggregateSource, googleUrl }: AvisClientsHeroProps) {
  const consultedLabel =
    aggregate.lastUpdated != null
      ? formatGoogleConsultationDateFr(aggregate.lastUpdated)
      : null;

  return (
    <section className={OFC_SEC.heroWhite}>
      <div className={OFC_SECTION_INNER}>
        <Reveal>
          <p className={OFC_TYPE_LABEL}>TÉMOIGNAGES CLIENTS</p>
          <h1 className={`${OFC_TYPE_HERO} mt-3`}>Avis clients sur nos formations IA BTP</h1>

          <div className="mt-6 max-w-3xl rounded-2xl border border-[#377CF3]/20 bg-[#F2F2F2] p-5 md:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#377CF3]">En bref</p>
            <p className="mt-3 text-base leading-relaxed text-slate-700 md:text-lg">
              {MARQUE_COMMERCIALE} est la marque commerciale d&apos;{OFC_IDENTITE.raisonSociale}.
              Cette page présente une sélection de retours publics sur nos formations IA pour le BTP
              (présentiel, Île-de-France) — distincte des{' '}
              <Link
                href={LINKS.indicateursResultats}
                className="font-medium text-[var(--accent)] hover:underline"
              >
                indicateurs de satisfaction Qualiopi
              </Link>
              .
            </p>
          </div>

          <p className={`${OFC_TYPE_LEAD} mt-6 max-w-3xl text-slate-600`}>
            Découvrez les retours d&apos;expérience des professionnels du bâtiment, des travaux publics et
            de la maîtrise d&apos;œuvre accompagnés dans l&apos;intégration de l&apos;intelligence artificielle.
          </p>
        </Reveal>

        <Reveal className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="inline-flex max-w-md flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Note Google Business Profile
            </p>
            <StarRating rating={aggregate.rating} size={20} />
            <p className="text-lg font-bold text-[var(--accent)]">
              {formatRating(aggregate.rating)}/5 sur Google
            </p>
            <p className="text-sm text-slate-600">{aggregate.total} avis publics au total sur la fiche</p>
            {consultedLabel ? (
              <p className="text-xs text-slate-500">
                {aggregateSource === 'places_api'
                  ? `Données synchronisées via Google Places — mise à jour ${consultedLabel}.`
                  : `Consultation manuelle de la fiche Google — ${consultedLabel}.`}
              </p>
            ) : null}
            <a
              href={googleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[var(--accent)] hover:underline"
            >
              Consulter tous les avis Google
              <ExternalLink className="ml-1 inline" size={14} aria-hidden />
            </a>
          </div>

          <div className="flex flex-col gap-4">
            <QualiopiBadge />
            <p className="max-w-sm text-sm text-slate-600">
              Organisme de formation certifié Qualiopi —{' '}
              <Link href={LINKS.qualiopi} className="font-medium text-[var(--accent)] hover:underline">
                certification Qualiopi
              </Link>
              .
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href={LINKS.formations} className={`${OFC_CTA_PRIMARY} inline-flex justify-center`}>
                Découvrir nos formations
              </Link>
              <a
                href={googleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${OFC_CTA_SECONDARY} inline-flex items-center justify-center gap-2`}
              >
                Consulter tous les avis Google
                <ExternalLink size={16} aria-hidden />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}