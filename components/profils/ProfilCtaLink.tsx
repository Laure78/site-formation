'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { trackProfilEvent, type ProfilGa4Event } from '@/lib/ga4-profils';

type ProfilCtaLinkProps = {
  href: string;
  event: ProfilGa4Event;
  profile: string;
  src: string;
  cta: string;
  className?: string;
  children: ReactNode;
};

export function ProfilCtaLink({
  href,
  event,
  profile,
  src,
  cta,
  className,
  children,
}: ProfilCtaLinkProps) {
  const external = href.startsWith('http') || href.endsWith('.pdf');

  const onClick = () => {
    trackProfilEvent(event, { profile, src, cta });
  };

  if (external) {
    return (
      <a href={href} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
