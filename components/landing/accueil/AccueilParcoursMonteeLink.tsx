'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { trackParcoursMontee } from '@/lib/ga4-accueil-ux';

type Props = {
  href: string;
  etapeId: string;
  className?: string;
  children: ReactNode;
};

export function AccueilParcoursMonteeLink({ href, etapeId, className, children }: Props) {
  return (
    <Link href={href} className={className} onClick={() => trackParcoursMontee(etapeId)}>
      {children}
    </Link>
  );
}
