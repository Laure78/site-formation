import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock, MapPin, Users } from 'lucide-react';
import { CasClientCardCategoryIcon } from '@/components/cas-clients/CasClientHubIcons';
import type { CasClientHubCardView } from '@/lib/cas-clients-hub-presentation';
import { OFC_CARD, OFC_CARD_ARROW, OFC_LINK } from '@/lib/ofc-interaction-classes';

type Props = {
  card: CasClientHubCardView;
  /** Priorité LCP uniquement sur la 1ʳᵉ carte visible. */
  priority?: boolean;
};

export function CasClientHubCard({ card, priority = false }: Props) {
  const ctaLabel = `Découvrir le cas client ${card.secteur}`;
  const hasStructured = Boolean(card.problematique) || Boolean(card.resultat);

  return (
    <article className={`${OFC_CARD} ofc-editorial-card ofc-card--interactive group flex h-full flex-col overflow-hidden p-0`}>
      <Link
        href={card.href}
        className="flex flex-1 flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
        aria-label={ctaLabel}
      >
        <div className="ofc-media-frame relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
          <Image
            src={card.photo.src}
            alt={card.photo.alt}
            title={card.photo.title}
            width={card.photo.width}
            height={card.photo.height}
            className="ofc-media-zoom h-full w-full object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
            quality={75}
            priority={priority}
          />
          <span className="absolute left-3 top-3 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-2 rounded-[8px] border border-white/70 bg-white/95 px-2.5 py-1.5 text-[#377CF3] shadow-sm">
            <CasClientCardCategoryIcon icon={card.icon} className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate text-[0.7rem] font-semibold uppercase tracking-wide text-[#0B1220]">
              {card.secteur}
            </span>
          </span>
        </div>

        <div className="flex flex-1 flex-col px-5 pb-4 pt-4">
          <h3 className="font-display text-[1.05rem] font-bold leading-snug text-[#0B1220] md:text-[1.1rem]">
            {card.title}
          </h3>
          {card.localisation ? (
            <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#377CF3]" aria-hidden strokeWidth={1.75} />
              {card.localisation}
            </p>
          ) : null}

          {hasStructured ? (
            <dl className="mt-3 space-y-2.5 text-sm leading-snug text-[#475569]">
              {card.problematique ? (
                <div>
                  <dt className="text-[0.7rem] font-semibold uppercase tracking-wide text-[#377CF3]">
                    Problème
                  </dt>
                  <dd className="mt-0.5">{card.problematique}</dd>
                </div>
              ) : null}
              {card.resultat ? (
                <div>
                  <dt className="text-[0.7rem] font-semibold uppercase tracking-wide text-[#377CF3]">
                    {card.resultatLabel}
                  </dt>
                  <dd className="mt-0.5 font-bold text-[#0B1220]">{card.resultat}</dd>
                </div>
              ) : null}
              {card.formatLabel ? (
                <div>
                  <dt className="text-[0.7rem] font-semibold uppercase tracking-wide text-[#377CF3]">
                    Format
                  </dt>
                  <dd className="mt-0.5">{card.formatLabel}</dd>
                </div>
              ) : null}
            </dl>
          ) : (
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">{card.contexte}</p>
          )}
        </div>
      </Link>

      <div className="mt-auto border-t border-[#DCE4EF]/90 px-5 pb-5 pt-4">
        {card.formationHref && card.formationLabel ? (
          <p className="mb-3 text-sm">
            <span className="text-[0.7rem] font-semibold uppercase tracking-wide text-[#377CF3]">
              Formation suivie
            </span>
            <br />
            <Link href={card.formationHref} className={`${OFC_LINK} font-semibold`}>
              {card.formationLabel}
            </Link>
          </p>
        ) : null}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[#475569]">
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-[#377CF3]" aria-hidden strokeWidth={1.75} />
            {card.modalite}
          </span>
          {card.dureeLabel ? (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#377CF3]" aria-hidden strokeWidth={1.75} />
              {card.dureeLabel}
            </span>
          ) : null}
          <Link
            href={card.href}
            className="ml-auto inline-flex items-center gap-1 text-sm font-semibold text-[#377CF3]"
          >
            Découvrir le cas client
            <ArrowRight className={`${OFC_CARD_ARROW} h-4 w-4`} aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}
