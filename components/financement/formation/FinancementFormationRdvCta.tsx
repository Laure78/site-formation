'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ComponentPropsWithoutRef } from 'react';
import { trackClicVisio } from '@/lib/ga4-analytics';
import { buildPrendreRdvHref } from '@/lib/prendre-rdv-href';
import { FC_CTA_PRIMARY } from '@/lib/financement-constructys-ui';

/** Libellé CTA page financement — rendez-vous découverte (hors tarif formation). */
export const FINANCEMENT_FORMATION_CTA_LABEL =
  'Réserver un rendez-vous découverte gratuit' as const;

type Props = Omit<ComponentPropsWithoutRef<'a'>, 'href' | 'children'> & {
  className?: string;
};

export function FinancementFormationRdvCta({ className = '', onClick, ...rest }: Props) {
  const pathname = usePathname();
  const href = buildPrendreRdvHref('financement');
  const mergedClassName = [FC_CTA_PRIMARY, className].filter(Boolean).join(' ');

  const handleClick: ComponentPropsWithoutRef<'a'>['onClick'] = (event) => {
    const pagePath =
      typeof window !== 'undefined' ? window.location.pathname : pathname || 'unknown';
    trackClicVisio('financement', pagePath);
    onClick?.(event);
  };

  return (
    <Link
      href={href}
      data-cta="visio"
      className={mergedClassName || undefined}
      onClick={handleClick}
      {...rest}
    >
      {FINANCEMENT_FORMATION_CTA_LABEL}
    </Link>
  );
}