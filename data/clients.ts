/**
 * Logos clients — bandeau « Ils nous font confiance ».
 *
 * Source : `CLIENT_LOGOS_MARQUEE` (logos déjà publiés sur le site).
 * Un visuel n’apparaît qu’une fois (évite le doublon FFB).
 */

import { CLIENT_LOGOS_MARQUEE } from '@/lib/client-logos';

export type AccueilClientLogo = {
  id: string;
  name: string;
  alt: string;
  src: string;
  width: number;
  height: number;
  href?: string;
  linkTitle?: string;
};

function uniqueLogosBySrc(): AccueilClientLogo[] {
  const seenSrc = new Set<string>();
  const logos: AccueilClientLogo[] = [];

  for (const logo of CLIENT_LOGOS_MARQUEE) {
    if (seenSrc.has(logo.src)) continue;
    seenSrc.add(logo.src);
    logos.push({
      id: logo.id,
      name: logo.name,
      alt: logo.alt,
      src: logo.src,
      width: logo.width,
      height: logo.height,
      href: logo.href,
      linkTitle: logo.linkTitle,
    });
  }

  return logos;
}

export const clients: readonly AccueilClientLogo[] = uniqueLogosBySrc();
