'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { CTA_RDV_ARIA_LABEL, CTA_RDV_LABEL } from '@/lib/cta-rdv-label';
import { trackClicVisio } from '@/lib/ga4-analytics';
import { ensureCalendlyPreconnect } from '@/lib/calendly-preconnect';
import { buildPrendreRdvHref } from '@/lib/prendre-rdv-href';
import { OFC_CTA_SECONDARY, OFC_LINK } from '@/lib/ofc-interaction-classes';

/** Primary : fond #377CF3, texte blanc, radius 8px (charte OFC). */
const CTA_VISIO_PRIMARY_CLASS =
  'inline-flex min-h-11 items-center justify-center rounded-[8px] bg-[#377CF3] px-8 py-3.5 text-base font-semibold text-white shadow-sm transition-[transform,background-color] duration-200 ease-out hover:bg-[#2f6bd4] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]';

/** Header / chrome — CTA principal, min 44px, radius 8px (charte OFC). */
const CTA_VISIO_HEADER_CLASS =
  'inline-flex h-11 min-h-11 min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[8px] bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-[background-color,transform,box-shadow] duration-200 ease-out hover:bg-[#2D66D6] hover:shadow-[0_8px_20px_-10px_rgba(55,124,243,0.55)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3] motion-reduce:transition-colors motion-reduce:active:scale-100';

/** Encadrés / fiches — bouton moyen, pas le primary page. */
const CTA_VISIO_COMPACT_CLASS =
  'inline-flex min-h-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-[8px] bg-[#377CF3] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-[background-color] duration-200 hover:bg-[#2f6bd4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]';

const VARIANT_CLASS: Record<'primary' | 'secondary' | 'inline' | 'header' | 'compact', string> = {
  primary: CTA_VISIO_PRIMARY_CLASS,
  secondary: OFC_CTA_SECONDARY,
  inline: OFC_LINK,
  header: CTA_VISIO_HEADER_CLASS,
  compact: CTA_VISIO_COMPACT_CLASS,
};

export type CtaVisioProps = Omit<
  ComponentPropsWithoutRef<'a'>,
  'href' | 'children' | 'data-cta'
> & {
  /** Emplacement de suivi — query `?src=` + GA4 `clic_visio.src`. */
  src: string;
  variant?: 'primary' | 'secondary' | 'inline' | 'header' | 'compact';
  /** @deprecated Alias de `src` — conservé pour migration depuis {@link CtaRdv}. */
  origin?: string;
  /** Icône ou élément affiché avant le libellé (ex. calendrier maquette). */
  leadingAdornment?: ReactNode;
};

/**
 * CTA visio unique — `/prendre-rdv`, libellé {@link CTA_RDV_LABEL}.
 */
export function CtaVisio({
  src,
  origin,
  variant = 'primary',
  className = '',
  leadingAdornment,
  onClick,
  onPointerEnter,
  onFocus,
  ...rest
}: CtaVisioProps) {
  const pathname = usePathname();
  const trackingSrc = (src || origin || 'unspecified').trim() || 'unspecified';
  const href = buildPrendreRdvHref(trackingSrc);
  const styleClass = VARIANT_CLASS[variant];
  const mergedClassName = [styleClass, className].filter(Boolean).join(' ');

  const handleClick: ComponentPropsWithoutRef<'a'>['onClick'] = (event) => {
    const pagePath =
      typeof window !== 'undefined' ? window.location.pathname : pathname || 'unknown';
    trackClicVisio(trackingSrc, pagePath);
    onClick?.(event);
  };

  const warmCalendlyNetwork = () => {
    ensureCalendlyPreconnect();
  };

  return (
    <Link
      href={href}
      data-cta="visio"
      className={mergedClassName || undefined}
      onClick={handleClick}
      onPointerEnter={(event) => {
        warmCalendlyNetwork();
        onPointerEnter?.(event);
      }}
      onFocus={(event) => {
        warmCalendlyNetwork();
        onFocus?.(event);
      }}
      prefetch
      aria-label={CTA_RDV_ARIA_LABEL}
      {...rest}
    >
      {leadingAdornment}
      {CTA_RDV_LABEL}
    </Link>
  );
}
