import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import { GoogleGLogo } from '@/components/avis-clients/GoogleGLogo';
import { StarRating } from '@/components/avis-clients/StarRating';
import type { AvisClientsAggregate } from '@/lib/google-reviews-page';
import {
  formatGoogleConsultationDateFr,
  type GoogleAggregateSource,
} from '@/lib/avis-clients-google-public';
import { formatRating } from '@/lib/google-reviews';
import { LINKS } from '@/lib/internal-links';
import { OFC_CTA_PRIMARY } from '@/lib/ofc-interaction-classes';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import {
  PUBLIC_HERO_COPY,
  PUBLIC_HERO_GRID,
  PUBLIC_HERO_H1,
  PUBLIC_HERO_INNER,
  PUBLIC_HERO_LEAD,
} from '@/lib/public-hero-frame';
import { MARQUE_COMMERCIALE } from '@/lib/marque-identite';
import { OFC_IDENTITE } from '@/lib/ofc-identite';

type AvisClientsHeroProps = {
  aggregate: AvisClientsAggregate;
  aggregateSource: GoogleAggregateSource;
  googleUrl: string;
};

export function AvisClientsHero({ aggregate, aggregateSource, googleUrl }: AvisClientsHeroProps) {
  const consultedLabel =
    aggregate.lastUpdated != null ? formatGoogleConsultationDateFr(aggregate.lastUpdated) : null;

  return (
    <PublicHeroFrame>
      <div className={PUBLIC_HERO_INNER}>
        <Reveal>
          <nav aria-label="Fil d'Ariane" className="text-sm text-slate-500">
            <Link href={LINKS.home} className="hover:text-[var(--accent)]">
              Accueil
            </Link>
            <span className="mx-2" aria-hidden>
              /
            </span>
            <span className="text-slate-700">Avis clients</span>
          </nav>
        </Reveal>

        <div className={`mt-8 ${PUBLIC_HERO_GRID}`}>
          <Reveal className={PUBLIC_HERO_COPY}>
            <h1 className={`${PUBLIC_HERO_H1} mt-0`}>
              <PublicHeroTitleText title="Des avis de professionnels. Des retours sur nos formations IA BTP." />
            </h1>
            <p className="mt-4 font-display text-3xl font-bold tracking-tight text-[#1e3a5f] md:text-4xl lg:text-[2.5rem] lg:leading-tight">
              Ils nous font confiance
            </p>

            <p className={PUBLIC_HERO_LEAD}>
              Découvrez les retours des professionnels accompagnés dans l&apos;intégration de
              l&apos;intelligence artificielle à leurs pratiques métiers.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_8px_30px_rgba(55,124,243,0.08)] md:p-8">
              <div className="flex items-center gap-2">
                <GoogleGLogo size={22} />
                <span className="text-sm font-semibold text-slate-700">Google</span>
              </div>
              <p className="mt-6 font-display text-5xl font-bold tracking-tight text-[#377CF3] md:text-6xl">
                {formatRating(aggregate.rating)}
                <span className="text-2xl font-bold text-slate-400 md:text-3xl">/5</span>
              </p>
              <StarRating rating={aggregate.rating} size={22} className="mt-4" />
              <p className="mt-4 text-lg font-semibold text-slate-900">
                {aggregate.total} avis Google
              </p>
              {consultedLabel ? (
                <p className="mt-2 text-sm text-slate-600">
                  {aggregateSource === 'places_api'
                    ? `Synchronisé via Google Places — ${consultedLabel}.`
                    : `Relevé sur la fiche publique — ${consultedLabel}.`}
                </p>
              ) : null}
              <a
                href={googleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${OFC_CTA_PRIMARY} mt-8 inline-flex w-full items-center justify-center gap-2 sm:w-auto`}
              >
                Consulter tous les avis Google
                <ExternalLink size={18} strokeWidth={1.5} aria-hidden />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </PublicHeroFrame>
  );
}