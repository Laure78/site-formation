'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

type CasClientRevealProps = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
};

/**
 * Apparition au scroll, une seule fois.
 * Sans JavaScript, le contenu reste visible (état initial opaque).
 */
export function CasClientReveal({ children, className = '', delayMs = 0 }: CasClientRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [phase, setPhase] = useState<'static' | 'pending' | 'visible'>('static');

  useEffect(() => {
    const node = ref.current;
    const prefersReduced =
      reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!node || prefersReduced) {
      setPhase('static');
      return;
    }

    const rect = node.getBoundingClientRect();
    const alreadyVisible = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
    if (alreadyVisible) {
      setPhase('visible');
      return;
    }

    setPhase('pending');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setPhase('visible');
          observer.disconnect();
        }
      },
      { threshold: 0.16 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const style: CSSProperties | undefined =
    phase === 'pending' || phase === 'visible'
      ? {
          opacity: phase === 'visible' ? 1 : 0,
          transform: phase === 'visible' ? 'translateY(0)' : 'translateY(16px)',
          transitionProperty: 'opacity, transform',
          transitionDuration: '400ms',
          transitionTimingFunction: 'ease-out',
          transitionDelay: `${delayMs}ms`,
        }
      : undefined;

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
