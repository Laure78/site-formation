'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { CTA_RDV_ARIA_LABEL, CTA_RDV_LABEL } from '@/lib/cta-rdv-label';
import { trackClicVisio } from '@/lib/ga4-analytics';
import { buildPrendreRdvHref } from '@/lib/prendre-rdv-href';
import { OFC_CTA_SECONDARY, OFC_LINK } from '@/lib/ofc-interaction-classes';
import { useBookingModal } from '@/components/booking/BookingModalProvider';

/** Primary : fond #377CF3, texte blanc, radius 8px (charte OFC). */
const CTA_VISIO_PRIMARY_CLASS =
  'inline-flex min-h-11 items-center justify-center rounded-[8px] bg-[#377CF3] px-8 py-3.5 text-base font-semibold text-white shadow-sm transition-[transform,background-color] duration-200 ease-out hover:bg-[#2f6bd4] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]';

/** Header / chrome — pilule 52px, ≥18,7px/600, blanc sur #377CF3 (WCAG AA grand texte). */
const CTA_VISIO_HEADER_CLASS =
  'site-header__rdv-cta inline-flex h-[52px] min-h-[52px] min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-ofc-blue px-[1.375rem] text-[19px] font-semibold leading-none text-white transition-[transform,box-shadow,filter] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(55,124,243,0.28)] hover:brightness-[0.92] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ofc-blue motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:brightness-100 motion-reduce:active:scale-100';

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
  /** Libellé visible — défaut {@link CTA_RDV_LABEL}. Réservé aux exceptions validées (ex. hero accueil). */
  label?: string;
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
  label,
  onClick,
  onPointerEnter,
  onFocus,
  ...rest
}: CtaVisioProps) {
  const pathname = usePathname();
  const bookingModal = useBookingModal();
  const trackingSrc = (src || origin || 'unspecified').trim() || 'unspecified';
  const href = buildPrendreRdvHref(trackingSrc);
  const styleClass = VARIANT_CLASS[variant];
  const mergedClassName = [styleClass, className].filter(Boolean).join(' ');
  const visibleLabel = label?.trim() || CTA_RDV_LABEL;
  const accessibleName = label?.trim() ? visibleLabel : CTA_RDV_ARIA_LABEL;

  const handleClick: ComponentPropsWithoutRef<'a'>['onClick'] = (event) => {
    const pagePath =
      typeof window !== 'undefined' ? window.location.pathname : pathname || 'unknown';
    trackClicVisio(trackingSrc, pagePath);
    onClick?.(event);
    if (
      bookingModal?.nativeReady &&
      !event.defaultPrevented &&
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey &&
      pathname !== '/prendre-rdv'
    ) {
      event.preventDefault();
      bookingModal.openBooking({ src: trackingSrc });
    }
  };

  return (
    <Link
      href={href}
      data-cta="visio"
      className={mergedClassName || undefined}
      onClick={handleClick}
      onPointerEnter={onPointerEnter}
      onFocus={onFocus}
      prefetch
      aria-label={accessibleName}
      {...rest}
    >
      {leadingAdornment}
      {visibleLabel}
    </Link>
  );
}
