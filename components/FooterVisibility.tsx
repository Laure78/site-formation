'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { shouldShowPublicSiteChrome } from '@/lib/public-site-chrome';

/** Masque le footer public sur les espaces privés (admin, LMS, auth). */
export function FooterVisibility({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (!shouldShowPublicSiteChrome(pathname)) {
    return null;
  }
  return children;
}
