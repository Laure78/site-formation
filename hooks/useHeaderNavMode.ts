'use client';

import { useEffect, useState, type RefObject } from 'react';

export type HeaderNavMode = 'desktop' | 'compact';

const COMPACT_BELOW_PX = 720;
const OVERFLOW_TOLERANCE_PX = 4;
const VIEWPORT_EDGE_PX = 4;

/**
 * Choisit desktop vs hamburger selon la place réelle (logo, rubriques, CTA),
 * pas uniquement un breakpoint Tailwind. SSR / sans JS : le CSS 1024 px reste le repli.
 */
export function useHeaderNavMode(
  headerRef: RefObject<HTMLElement | null>,
  navRef: RefObject<HTMLElement | null>,
  remeasureKey?: string,
): HeaderNavMode | null {
  const [mode, setMode] = useState<HeaderNavMode | null>(null);

  useEffect(() => {
    const header = headerRef.current;
    const nav = navRef.current;
    if (!header || !nav) return;

    const measure = () => {
      const width = window.innerWidth;
      if (width < COMPACT_BELOW_PX) {
        setMode('compact');
        return;
      }

      const row = header.querySelector<HTMLElement>('.site-header__main-row');
      const slot = header.querySelector<HTMLElement>('.site-header__nav-slot');
      const inner = header.querySelector<HTMLElement>('.site-header__inner');
      if (!row || !slot || !inner) return;

      const prevHeaderMode = header.getAttribute('data-header-mode');
      header.setAttribute('data-header-mode', 'desktop');

      const navFits = nav.scrollWidth <= Math.max(slot.clientWidth, 1) + OVERFLOW_TOLERANCE_PX;
      const rowFits = row.scrollWidth <= row.clientWidth + OVERFLOW_TOLERANCE_PX;
      const innerFits =
        inner.scrollWidth <= inner.clientWidth + OVERFLOW_TOLERANCE_PX &&
        inner.getBoundingClientRect().right <= window.innerWidth - VIEWPORT_EDGE_PX &&
        inner.getBoundingClientRect().left >= VIEWPORT_EDGE_PX;
      const cta = header.querySelector<HTMLElement>(
        '.site-header__desktop-only-actions .site-header__rdv-cta',
      );
      const ctaBox = cta?.getBoundingClientRect();
      const innerBox = inner.getBoundingClientRect();
      const ctaVisible = Boolean(
        ctaBox &&
          ctaBox.width > 0 &&
          ctaBox.right <= Math.min(window.innerWidth, innerBox.right) - VIEWPORT_EDGE_PX &&
          ctaBox.left >= VIEWPORT_EDGE_PX,
      );

      if (prevHeaderMode) header.setAttribute('data-header-mode', prevHeaderMode);
      else header.removeAttribute('data-header-mode');

      setMode(navFits && rowFits && innerFits && ctaVisible ? 'desktop' : 'compact');
    };

    const schedule = () => {
      requestAnimationFrame(measure);
    };

    schedule();
    void document.fonts?.ready.then(schedule);

    const ro = new ResizeObserver(schedule);
    ro.observe(header);
    if (nav) ro.observe(nav);
    window.addEventListener('resize', schedule);
    window.addEventListener('orientationchange', schedule);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', schedule);
      window.removeEventListener('orientationchange', schedule);
    };
  }, [headerRef, navRef, remeasureKey]);

  return mode;
}
