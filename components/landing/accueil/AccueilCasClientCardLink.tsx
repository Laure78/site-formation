'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { trackClicCasClient } from '@/lib/ga4-accueil-ux';

type Props = {
  href: string;
  slug: string;
  className?: string;
  children: ReactNode;
};

export function AccueilCasClientCardLink({ href, slug, className, children }: Props) {
  return (
    <Link
      href={href}
      className={className}
      onClick={() => trackClicCasClient(slug, 'accueil-cas-clients')}
    >
      {children}
    </Link>
  );
}
