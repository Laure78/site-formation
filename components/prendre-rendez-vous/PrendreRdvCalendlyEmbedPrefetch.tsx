'use client';

import { useEffect } from 'react';

/** Prefetch l’URL embed exacte (UTM `?src=`) dès le montage client. */
export function PrendreRdvCalendlyEmbedPrefetch({ href }: { href: string }) {
  useEffect(() => {
    const selector = `link[rel="prefetch"][href="${CSS.escape(href)}"]`;
    if (document.querySelector(selector)) return;
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = href;
    link.as = 'document';
    document.head.appendChild(link);
  }, [href]);

  return null;
}