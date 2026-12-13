'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import type { ComponentPropsWithoutRef } from 'react';
import { contactDevisHrefFromSearchParams } from '@/lib/contact-href';
import { trackContactCtaClick } from '@/lib/ga4-analytics';

type Props = Omit<ComponentPropsWithoutRef<typeof Link>, 'href'> & {
  track?: 'devis' | 'path_devis';
};

/** Lien « Demander un devis » sur /contact — conserve formation, objet et champs (même URL). */
export function ContactPreserveDevisLink({
  track = 'devis',
  onClick,
  children,
  ...rest
}: Props) {
  const searchParams = useSearchParams();
  const href = contactDevisHrefFromSearchParams(searchParams);

  return (
    <Link
      href={href}
      onClick={(event) => {
        trackContactCtaClick(track);
        onClick?.(event);
      }}
      {...rest}
    >
      {children}
    </Link>
  );
}
