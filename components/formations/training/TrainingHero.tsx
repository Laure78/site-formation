import Link from 'next/link';
import type { ReactNode } from 'react';
import { Download } from 'lucide-react';
import { LINKS } from '@/lib/internal-links';
import { FormationHeroPhoto } from '@/components/formations/FormationHeroPhoto';
import { CataloguePriceBadge } from '@/components/formations/CataloguePriceBadge';
import { FormationHeroOutilsNote } from '@/components/formations/FormationHeroOutilsNote';
import { getFormationCatalogueByRef } from '@/lib/formations-catalogue-display';
import { OFC_CTA_PRIMARY, OFC_CTA_SECONDARY, OFC_LINK } from '@/lib/ofc-interaction-classes';
import { cn } from '@/lib/cn';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import { PublicHeroTitle } from '@/components/layout/PublicHeroTitle';
import {
  PUBLIC_HERO_ACTIONS,
  PUBLIC_HERO_COPY,
  PUBLIC_HERO_H1,
  PUBLIC_HERO_INNER,
  PUBLIC_HERO_LEAD,
} from '@/lib/public-hero-frame';

export type TrainingHeroBadge = {
  label: string;
  variant?: 'category' | 'level' | 'accent';
};

export type TrainingHeroCta = {
  href: string;
  label: string;
  download?: string | boolean;
  primary?: boolean;
};

export type TrainingHeroFactCard = {
  label: string;
  value: string;
};

type Props = {
  title: ReactNode;
  titleId?: string;
  subtitle?: string;
  /** Accroche courte (2–3 lignes). */
  lead?: ReactNode;
  badges?: TrainingHeroBadge[];
  /** Ligne meta : « 4 h · Présentiel · Île-de-France · 8 participants max. » */
  metaLine?: string;
  /** Mini-cartes clés (durée, niveau, format…). */
  factCards?: readonly TrainingHeroFactCard[];
  /** Tarif libre — sinon CataloguePriceBadge si catalogueRef. */
  priceSlot?: ReactNode;
  catalogueRef?: string;
  primaryCta?: TrainingHeroCta;
  secondaryCta?: TrainingHeroCta;
  /** Lien texte discret (parcours, échange projet). */
  textLink?: { href: string; label: string };
  media?: ReactNode;
  summaryTitle?: string;
  summaryItems?: string[];
  className?: string;
  backHref?: string;
  backLabel?: string;
  /** Note sous les CTA (financement, délai réponse). */
  ctaNote?: ReactNode;
  showQualiopiInfoLink?: boolean;
  /** Encadré session collective / intra sticky (desktop) — type fiche catalogue programme. */
  commercialAside?: ReactNode;
  /** Masquer les CTA hero sur lg quand l’encadré latéral les reprend. */
  hideHeroCtasFromLg?: boolean;
};

/**
 * Hero commun fiches formation — badges, H1, fact cards, tarif, 2 CTA + lien discret.
 */
export function TrainingHero({
  title,
  titleId = 'formation-h1',
  subtitle,
  lead,
  badges,
  metaLine,
  factCards,
  priceSlot,
  catalogueRef,
  primaryCta,
  secondaryCta,
  textLink,
  media,
  summaryTitle = 'En résumé',
  summaryItems,
  className,
  backHref = LINKS.formations,
  backLabel = 'Retour au catalogue',
  ctaNote,
  showQualiopiInfoLink = true,
  commercialAside,
  hideHeroCtasFromLg = false,
}: Props) {
  const catalogueEntry = catalogueRef ? getFormationCatalogueByRef(catalogueRef) : undefined;
  const resolvedMedia =
    media === null
      ? null
      : media ??
    (catalogueEntry ? (
      <FormationHeroPhoto
        src={catalogueEntry.visuel.src}
        alt={catalogueEntry.visuel.alt}
        width={catalogueEntry.visuel.width}
        height={catalogueEntry.visuel.height}
        title={
          'title' in catalogueEntry.visuel && typeof catalogueEntry.visuel.title === 'string'
            ? catalogueEntry.visuel.title
            : undefined
        }
        priority
      />
    ) : null);

  return (
    <PublicHeroFrame labelledBy={titleId} className={className}>
      <div className={PUBLIC_HERO_INNER}>
        <Link href={backHref} className={`${OFC_LINK} text-sm`}>
          {backLabel}
        </Link>

        <div
          className={cn(
            'mt-6 grid items-start gap-10',
            commercialAside
              ? 'lg:grid-cols-[minmax(0,1fr)_minmax(17.5rem,20rem)] lg:gap-8 xl:gap-10'
              : resolvedMedia || summaryItems?.length
                ? 'lg:grid-cols-[minmax(0,1.15fr)_minmax(260px,0.85fr)] lg:gap-12'
                : undefined,
          )}
        >
          <div className={PUBLIC_HERO_COPY}>
            {badges && badges.length > 0 ? (
              <ul className="flex flex-wrap gap-2" aria-label="Catégorie et niveau">
                {badges.map((b) => (
                  <li key={b.label}>
                    <span
                      className={cn(
                        'inline-flex rounded-full px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.12em]',
                        b.variant === 'accent'
                          ? 'bg-[#377CF3] text-white'
                          : b.variant === 'level'
                            ? 'bg-[#377CF3]/10 text-[#377CF3]'
                            : 'border border-slate-200 bg-slate-50 text-slate-700',
                      )}
                    >
                      {b.label}
                    </span>
                  </li>
                ))}
              </ul>
            ) : null}

            {typeof title === 'string' ? (
              <PublicHeroTitle id={titleId} title={title} />
            ) : (
              <h1 id={titleId} className={PUBLIC_HERO_H1}>
                {title}
              </h1>
            )}
            {textLink ? (
              <p className="mt-3 text-sm">
                <Link href={textLink.href} className={OFC_LINK}>
                  {textLink.label}
                </Link>
              </p>
            ) : null}
            {subtitle ? (
              <p className="mt-4 max-w-xl text-lg font-medium leading-snug text-slate-700">{subtitle}</p>
            ) : null}
            {lead ? (
              <div className={`${PUBLIC_HERO_LEAD} [&_a]:font-medium [&_a]:text-[#377CF3] [&_a]:hover:underline [&_strong]:font-semibold`}>
                {lead}
              </div>
            ) : null}

            {factCards && factCards.length > 0 ? (
              <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {factCards.map((card) => (
                  <li
                    key={card.label}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5"
                  >
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-slate-500">
                      {card.label}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold leading-snug text-slate-900">
                      {card.value}
                    </p>
                  </li>
                ))}
              </ul>
            ) : null}

            {metaLine && !(factCards && factCards.length > 0) ? (
              <p className="mt-5 text-sm font-medium text-slate-800">{metaLine}</p>
            ) : null}

            {priceSlot ? (
              <div className="mt-5">{priceSlot}</div>
            ) : catalogueEntry ? (
              <div className="mt-5">
                <CataloguePriceBadge
                  level={catalogueEntry.level}
                  duree={catalogueEntry.duree}
                  variant="hero"
                  labelOverride={catalogueEntry.tarifParcoursLabel}
                />
              </div>
            ) : null}

            {catalogueRef ? (
              <FormationHeroOutilsNote catalogueRef={catalogueRef} className="mt-5 max-w-xl" />
            ) : null}

            {(primaryCta || secondaryCta) && (
              <div
                className={cn(
                  PUBLIC_HERO_ACTIONS,
                  hideHeroCtasFromLg && commercialAside ? 'lg:hidden' : undefined,
                )}
              >
                {primaryCta ? (
                  <a
                    href={primaryCta.href}
                    {...(primaryCta.download
                      ? {
                          download:
                            typeof primaryCta.download === 'string'
                              ? primaryCta.download
                              : true,
                        }
                      : {})}
                    className={`${OFC_CTA_PRIMARY} inline-flex min-h-11 w-full items-center justify-center gap-2 px-6 py-3 sm:w-auto`}
                  >
                    {primaryCta.label}
                  </a>
                ) : null}
                {secondaryCta ? (
                  <a
                    href={secondaryCta.href}
                    {...(secondaryCta.download
                      ? {
                          download:
                            typeof secondaryCta.download === 'string'
                              ? secondaryCta.download
                              : true,
                        }
                      : {})}
                    className={`${OFC_CTA_SECONDARY} inline-flex min-h-11 w-full items-center justify-center gap-2 px-6 py-3 sm:w-auto`}
                  >
                    {secondaryCta.download ? (
                      <Download className="h-4 w-4 shrink-0" aria-hidden />
                    ) : null}
                    {secondaryCta.label}
                  </a>
                ) : null}
              </div>
            )}

            {ctaNote ? <div className="mt-3 text-sm text-slate-600">{ctaNote}</div> : null}

            {showQualiopiInfoLink && catalogueRef ? (
              <p className="mt-2 text-sm">
                <a href="#informations-pratiques" className={OFC_LINK}>
                  Informations réglementaires Qualiopi
                </a>
              </p>
            ) : null}

            {commercialAside && resolvedMedia ? (
              <div className="mt-8 max-w-xl lg:max-w-none">{resolvedMedia}</div>
            ) : null}
          </div>

          {commercialAside ? (
            <aside
              className="hidden min-w-0 lg:block"
              aria-label="Tarifs et inscription"
            >
              <div className="sticky top-[calc(var(--site-header-height)+0.75rem)] z-20 max-h-[calc(100dvh-var(--site-header-height)-1rem)] overflow-y-auto overscroll-contain pb-4">
                {commercialAside}
              </div>
            </aside>
          ) : null}

          {!commercialAside && (resolvedMedia || (summaryItems && summaryItems.length > 0)) && (
            <aside className="min-w-0 space-y-5">
              {resolvedMedia}
              {summaryItems && summaryItems.length > 0 ? (
                <div className="rounded-xl border border-slate-200/90 bg-slate-50/80 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#377CF3]">
                    {summaryTitle}
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                    {summaryItems.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#377CF3]"
                          aria-hidden
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </aside>
          )}
        </div>
      </div>
    </PublicHeroFrame>
  );
}
