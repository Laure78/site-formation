'use client';

import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { CtaVisio } from '@/components/CtaVisio';
import { CTA_RDV_LABEL } from '@/lib/cta-rdv-label';

export type HeaderPrimaryCtaProps = Omit<
  ComponentPropsWithoutRef<'a'>,
  'href' | 'children'
> & {
  /** `src` GA4 / query `?src=` pour le CTA RDV. */
  src?: string;
  /** @deprecated Alias `src`. */
  origin?: string;
  leadingAdornment?: ReactNode;
};

/** CTA header — variante compacte, libellé canonique → `/prendre-rdv`. */
export function HeaderPrimaryCta({
  className = '',
  src,
  origin,
  leadingAdornment,
  ...rest
}: HeaderPrimaryCtaProps) {
  const trackingSrc = (src ?? origin ?? 'header').trim() || 'header';

  return (
    <CtaVisio
      src={trackingSrc}
      variant="header"
      className={className || undefined}
      leadingAdornment={leadingAdornment}
      aria-label={CTA_RDV_LABEL}
      {...rest}
    />
  );
}
