import { Calendar } from 'lucide-react';
import { CalendlyBookingServerIntro } from '@/components/calendly/CalendlyBookingServerIntro';
import { ContactPageCalendlyWidget } from '@/components/contact/ContactPageCalendlyWidget';
import {
  CONTACT_CALENDLY_EN_BREF,
  CONTACT_CALENDLY_INLINE_HINT,
  CONTACT_CALENDLY_INLINE_TITLE,
} from '@/lib/contact-page-config';

/** Colonne agenda — intro SSR + widget client (page Contact). */
export function ContactPageCalendlyAside() {
  return (
    <section
      id="contact-rdv"
      aria-labelledby="contact-rdv-title"
      className="scroll-mt-[calc(var(--site-header-height,4rem)+0.5rem)] min-w-0"
    >
      <div className="mb-3 flex items-start gap-2.5">
        <span
          className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#377CF3]/10 text-[#377CF3]"
          aria-hidden
        >
          <Calendar className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <CalendlyBookingServerIntro
            titleId="contact-rdv-title"
            title={CONTACT_CALENDLY_INLINE_TITLE}
            enBref={CONTACT_CALENDLY_EN_BREF}
          />
          <p className="mt-1 text-xs font-medium text-ofc-ink-subtle">{CONTACT_CALENDLY_INLINE_HINT}</p>
        </div>
      </div>

      <ContactPageCalendlyWidget />
    </section>
  );
}