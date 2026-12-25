'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { trackOutilGratuit } from '@/lib/ga4-accueil-ux';

type Props = {
  href: string;
  outilId: string;
  className?: string;
  children: ReactNode;
};

export function AccueilOutilGratuitLink({ href, outilId, className, children }: Props) {
  return (
    <Link href={href} className={className} onClick={() => trackOutilGratuit(outilId)}>
      {children}
    </Link>
  );
}
