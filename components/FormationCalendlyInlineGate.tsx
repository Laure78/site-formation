'use client';

import { usePathname } from 'next/navigation';
import { CtaRdv } from '@/components/CtaRdv';
import { CTA_RDV_LABEL } from '@/lib/cta-rdv-label';
import { isFormationCalendlyInlinePath } from '@/lib/formation-calendly-path';

/**
 * Bandeau conversion avant le footer — pages formation & landings métier.
 * Redirige vers `/prendre-rdv` (Calendly réservé à cette page).
 */
export function FormationCalendlyInlineGate() {
  const pathname = usePathname();
  if (!isFormationCalendlyInlinePath(pathname)) return null;

  const isCatalogue = pathname === '/formations' || pathname === '/formations/';
  const origin = isCatalogue ? 'formations-reserver-session' : 'formation-inline-footer';

  return (
    <section
      className="border-t border-slate-200 bg-[#F2F2F2] py-12 md:py-16"
      aria-labelledby="formation-calendly-heading"
    >
      <div className="mx-auto max-w-5xl px-4 text-center">
        <h2
          id="formation-calendly-heading"
          className="font-display text-2xl font-bold tracking-tight text-slate-900 md:text-2xl"
        >
          {CTA_RDV_LABEL}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600 md:text-lg">
          Rendez-vous découverte de 30 minutes, en visioconférence si vous le souhaitez, pour cadrer
          votre besoin. Le catalogue IA BTP est en présentiel, en session collective ou dans vos locaux.
        </p>
        <div className="mt-8 flex justify-center">
          <CtaRdv src={origin} />
        </div>
      </div>
    </section>
  );
}
