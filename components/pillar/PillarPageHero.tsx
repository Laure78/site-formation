import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, Award, Calendar } from 'lucide-react';
import { ContentUpdatedLine } from '@/components/seo/ContentUpdatedLine';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import { PublicHeroTitle } from '@/components/layout/PublicHeroTitle';
import {
  OFC_CTA_PRIMARY,
  OFC_CTA_PRIMARY_PILL,
  OFC_CTA_SECONDARY,
} from '@/lib/ofc-interaction-classes';
import {
  PUBLIC_HERO_ACTIONS,
  PUBLIC_HERO_COPY,
  PUBLIC_HERO_EYEBROW,
  PUBLIC_HERO_GRID,
  PUBLIC_HERO_IMAGE_FRAME,
  PUBLIC_HERO_INNER,
  PUBLIC_HERO_LEAD,
  PUBLIC_HERO_MEDIA,
} from '@/lib/public-hero-frame';

export type PillarHeroCta = {
  href: string;
  label: string;
  /** `true` : lien absolu / nouvel onglet (Calendly). `false` : navigation interne (`Link`). */
  external?: boolean;
};

export type PillarPageHeroProps = {
  variant: 'immersive' | 'splitImage';
  /**
   * Conservé pour compatibilité d’API. Le cadre visuel est désormais celui de `/cas-clients`.
   */
  surface?: 'brand' | 'muted';
  /** Image de fond plein écran — ignorée au profit du visuel latéral lorsqu’il existe. */
  backgroundImageSrc?: string;
  backgroundImageAlt?: string;
  eyebrow: string;
  title: string;
  titleId: string;
  /** Date de mise à jour figée (YYYY-MM-DD) — affichée sous le H1. */
  contentUpdatedAt?: string;
  /** Résumé factuel « En bref » juste sous le H1 (citation IA / GEO). */
  enBref?: ReactNode;
  subtitle?: ReactNode;
  metaLine?: string;
  tags?: readonly string[];
  credibilityLine?: ReactNode;
  primaryCta: PillarHeroCta;
  secondaryCta?: PillarHeroCta;
  /** Colonne droite — portrait ou visuel page */
  sideImage?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption?: string;
    /** Badge Qualiopi superposé — désactiver si le visuel l’intègre déjà */
    qualiopiBadge?: boolean;
    objectFit?: 'cover' | 'contain';
    /** Affiche circulaire (ex. visuels tutos / guides) */
    circular?: boolean;
    /** Entrée + léger flottement au chargement (ex. page À propos). */
    animated?: boolean;
  };
  /** Colonne droite — remplace `sideImage` si fourni (ex. vidéo promo formations). */
  sideVisual?: ReactNode;
  /** Décalage progressif du texte hero au chargement (ex. page À propos). */
  entranceAnimation?: boolean;
  /** Ligne de pied sous la ligne crédibilité (ex. page Claude) */
  bottomNote?: ReactNode;
  /** Hero moins haut, titres plus contenus (ex. page financement Constructys) */
  layoutDensity?: 'default' | 'compact';
  /** Boutons arrondis type pilule (ex. hero financement Constructys) */
  ctaShape?: 'default' | 'pill';
};

/**
 * Hero page pilier — cadre graphique du bandeau `/cas-clients`.
 */
export function PillarPageHero({
  variant,
  eyebrow,
  title,
  titleId,
  contentUpdatedAt,
  enBref,
  subtitle,
  metaLine,
  tags,
  credibilityLine,
  primaryCta,
  secondaryCta,
  sideImage,
  sideVisual,
  bottomNote,
  entranceAnimation = false,
  ctaShape = 'default',
}: PillarPageHeroProps) {
  const pill = ctaShape === 'pill';

  const primaryBtnClass = pill
    ? `${OFC_CTA_PRIMARY_PILL} gap-2 px-5 py-2.5 text-sm md:px-6`
    : `${OFC_CTA_PRIMARY} inline-flex items-center justify-center gap-2`;

  const secondaryBtnClass = pill
    ? 'inline-flex items-center justify-center rounded-full border-2 border-[#377CF3] bg-white px-5 py-2.5 text-sm font-semibold text-[#377CF3] transition hover:bg-[#EFF6FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3] md:px-6'
    : `${OFC_CTA_SECONDARY} inline-flex items-center justify-center`;

  const primaryEl =
    primaryCta.external === false ? (
      <Link href={primaryCta.href} className={primaryBtnClass}>
        {primaryCta.label}
        <ArrowRight className="h-4 w-4 shrink-0 opacity-90" aria-hidden />
      </Link>
    ) : (
      <a
        href={primaryCta.href}
        target="_blank"
        rel="noopener noreferrer"
        className={primaryBtnClass}
      >
        <Calendar className="h-5 w-5 shrink-0" aria-hidden />
        {primaryCta.label}
        <ArrowRight className="h-4 w-4 shrink-0 opacity-90" aria-hidden />
      </a>
    );

  const secondaryEl =
    secondaryCta &&
    (secondaryCta.external === true ? (
      <a href={secondaryCta.href} target="_blank" rel="noopener noreferrer" className={secondaryBtnClass}>
        {secondaryCta.label}
      </a>
    ) : (
      <Link href={secondaryCta.href} className={secondaryBtnClass}>
        {secondaryCta.label}
      </Link>
    ));

  const contentBlock = (
    <>
      <p className={PUBLIC_HERO_EYEBROW}>{eyebrow}</p>

      <PublicHeroTitle id={titleId} title={title} />

      {contentUpdatedAt ? (
        <ContentUpdatedLine date={contentUpdatedAt} className="mt-2.5 text-sm text-slate-500" />
      ) : null}

      {enBref ? <div className="mt-5 max-w-2xl">{enBref}</div> : null}

      {subtitle ? <div className={PUBLIC_HERO_LEAD}>{subtitle}</div> : null}

      {metaLine ? <p className="mt-2.5 text-sm text-slate-500">{metaLine}</p> : null}

      {tags && tags.length > 0 ? (
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Thématiques de la page">
          {tags.map((tag) => (
            <li key={tag}>
              <span className="inline-flex rounded-full border border-slate-200/90 bg-white px-3 py-1.5 text-xs font-medium text-[#475569] shadow-[0_1px_2px_rgba(15,23,42,0.06)]">
                #{tag}
              </span>
            </li>
          ))}
        </ul>
      ) : null}

      <div className={PUBLIC_HERO_ACTIONS}>
        {primaryEl}
        {secondaryEl}
      </div>

      {credibilityLine ? (
        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[#DCE4EF]/90 pt-5 text-sm text-[#475569]">
          {credibilityLine}
        </div>
      ) : null}

      {bottomNote ? (
        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-[#64748B]">{bottomNote}</p>
      ) : null}
    </>
  );

  const hasMedia = variant !== 'immersive' && Boolean(sideVisual || sideImage);

  return (
    <PublicHeroFrame labelledBy={titleId}>
      <div className={PUBLIC_HERO_INNER}>
        {hasMedia ? (
          <div className={PUBLIC_HERO_GRID}>
            <div className={`${PUBLIC_HERO_COPY}${entranceAnimation ? ' a-propos-hero-content' : ''}`}>
              {contentBlock}
            </div>
            {sideVisual ? (
              <figure className={PUBLIC_HERO_MEDIA}>{sideVisual}</figure>
            ) : sideImage ? (
              <figure className={PUBLIC_HERO_MEDIA}>
                <div
                  className={`${
                    sideImage.circular
                      ? 'ofc-no-media-zoom overflow-hidden rounded-full shadow-[0_20px_50px_-24px_rgba(9,35,77,0.35)] ring-1 ring-[#DCE4EF]/80'
                      : `${PUBLIC_HERO_IMAGE_FRAME}${
                          sideImage.objectFit === 'contain' ? ' ofc-no-media-zoom' : ''
                        }`
                  }${sideImage.animated ? ' a-propos-hero-portrait' : ''}`}
                >
                  <Image
                    src={sideImage.src}
                    alt={sideImage.alt}
                    width={sideImage.width}
                    height={sideImage.height}
                    className={`h-auto w-full ${
                      sideImage.objectFit === 'contain' || sideImage.circular
                        ? 'object-contain'
                        : 'ofc-media-zoom object-cover'
                    }`}
                    sizes="(max-width: 1024px) 90vw, 480px"
                    priority
                    quality={75}
                  />
                  {sideImage.qualiopiBadge !== false && !sideImage.circular ? (
                    <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white/95 px-3 py-2 shadow-md">
                      <Award className="h-4 w-4 shrink-0 text-[#377CF3]" aria-hidden strokeWidth={2} />
                      <span className="text-[11px] font-bold uppercase tracking-wide text-[#377CF3] md:text-xs">Qualiopi</span>
                    </div>
                  ) : null}
                </div>
                {sideImage.caption ? (
                  <figcaption className="mt-3 text-center text-xs leading-relaxed text-[#64748B] lg:text-left">
                    {sideImage.caption}
                  </figcaption>
                ) : null}
              </figure>
            ) : null}
          </div>
        ) : (
          <div className={`${PUBLIC_HERO_COPY} max-w-4xl`}>{contentBlock}</div>
        )}
      </div>
    </PublicHeroFrame>
  );
}
