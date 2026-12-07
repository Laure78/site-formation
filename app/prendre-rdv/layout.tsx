import type { ReactNode } from 'react';
import { CALENDLY_PRECONNECT_ORIGINS } from '@/lib/calendly-preconnect';
import { buildPrendreRdvCalendlyIframeSrc } from '@/lib/prendre-rendez-vous-page-config';

/** Préconnexion + prefetch document embed — accélère l’iframe agenda. */
export default function PrendreRdvLayout({ children }: { children: ReactNode }) {
  const defaultEmbedPrefetch = buildPrendreRdvCalendlyIframeSrc();

  return (
    <>
      {CALENDLY_PRECONNECT_ORIGINS.map((href) => (
        <link
          key={href}
          rel="preconnect"
          href={href}
          {...(href.includes('assets.') ? { crossOrigin: 'anonymous' as const } : {})}
        />
      ))}
      <link rel="dns-prefetch" href="https://calendly.com" />
      <link rel="prefetch" href={defaultEmbedPrefetch} as="document" />
      {children}
    </>
  );
}