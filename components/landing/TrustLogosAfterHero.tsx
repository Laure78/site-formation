'use client';

import { useLayoutEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import { TrustLogosBand } from '@/components/landing/TrustLogosBand';
import { isTrustLogosAfterHeroRoute } from '@/lib/trust-logos-placement';
import {
  findTrustLogosHeroAnchor,
  pageAlreadyHasTrustLogos,
  trustLogosSlotNeedsBleed,
} from '@/lib/trust-logos-hero-anchor';

/**
 * Place le bandeau logos sous le hero lorsqu’une page publique
 * ne l’a pas déjà rendu côté serveur.
 */
export function TrustLogosAfterHero() {
  const pathname = usePathname();
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  const show = isTrustLogosAfterHeroRoute(pathname);

  useLayoutEffect(() => {
    if (!show) {
      setSlot(null);
      return;
    }

    const main = document.getElementById('main-content');
    if (!main || pageAlreadyHasTrustLogos(main)) {
      setSlot(null);
      return;
    }

    const anchor = findTrustLogosHeroAnchor(main);
    if (!anchor) {
      setSlot(null);
      return;
    }

    const nextSlot = document.createElement('div');
    nextSlot.setAttribute('data-trust-logos-slot', '');
    if (trustLogosSlotNeedsBleed(anchor)) {
      nextSlot.className = 'relative left-1/2 w-screen -translate-x-1/2';
    }
    anchor.insertAdjacentElement('afterend', nextSlot);
    setSlot(nextSlot);

    return () => {
      nextSlot.remove();
      setSlot(null);
    };
  }, [pathname, show]);

  if (!show || !slot) return null;
  return createPortal(<TrustLogosBand />, slot);
}
