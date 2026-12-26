'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { shouldShowDocumentsBtpSection } from '@/lib/documents-btp-section-route';

/** Affiche la section documents BTP uniquement sur les pages vitrine OFC. */
export function DocumentsBtpSectionGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (!shouldShowDocumentsBtpSection(pathname)) return null;
  return children;
}
