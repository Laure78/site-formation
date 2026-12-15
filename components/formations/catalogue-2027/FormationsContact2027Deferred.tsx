'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const FormationsContact2027 = dynamic(
  () =>
    import('@/components/formations/catalogue-2027/FormationsContact2027').then((mod) => ({
      default: mod.FormationsContact2027,
    })),
  {
    ssr: false,
    loading: () => (
      <section
        id="contact-catalogue"
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.75rem)] min-h-[28rem] rounded-2xl border border-[#E2E8F0] bg-[#FAFBFC]"
        aria-busy="true"
        aria-label="Formulaire de contact en cours de chargement"
      />
    ),
  },
);

type Props = {
  formationHint?: string | null;
};

/**
 * Formulaire catalogue sous le fold — hydratation différée (idle / viewport)
 * pour réduire le TBT initial de `/formations` (ContactForm ~585 lignes).
 */
export function FormationsContact2027Deferred({ formationHint = null }: Props) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const enable = () => {
      if (!cancelled) setReady(true);
    };

    const target = document.getElementById('contact-catalogue-anchor');
    if (target && typeof IntersectionObserver !== 'undefined') {
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            enable();
            io.disconnect();
          }
        },
        { rootMargin: '240px 0px' },
      );
      io.observe(target);
      const idleId =
        typeof window.requestIdleCallback === 'function'
          ? window.requestIdleCallback(enable, { timeout: 6000 })
          : undefined;
      const timer = idleId === undefined ? window.setTimeout(enable, 2800) : undefined;
      return () => {
        cancelled = true;
        io.disconnect();
        if (idleId !== undefined) window.cancelIdleCallback(idleId);
        if (timer !== undefined) window.clearTimeout(timer);
      };
    }

    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(enable, { timeout: 4500 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(id);
      };
    }

    const timer = window.setTimeout(enable, 1800);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div id="contact-catalogue-anchor">
      {ready ? (
        <FormationsContact2027 formationHint={formationHint} />
      ) : (
        <section
          id="contact-catalogue"
          className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.75rem)] min-h-[28rem] rounded-2xl border border-[#E2E8F0] bg-[#FAFBFC]"
          aria-busy="true"
          aria-label="Formulaire de contact en cours de chargement"
        />
      )}
    </div>
  );
}
