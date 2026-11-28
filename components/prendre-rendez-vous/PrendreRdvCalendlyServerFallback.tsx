import { CALENDLY_URL } from '@/lib/constants';
import { SITE } from '@/lib/site-config';

/** Secours sans JS — lien Calendly direct + téléphone (source SITE). */
export function PrendreRdvCalendlyServerFallback({ className = '' }: { className?: string }) {
  return (
    <p className={`text-center text-sm text-slate-600 ${className}`.trim()}>
      <a
        href={CALENDLY_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-[var(--accent)] underline-offset-2 hover:underline"
      >
        Ouvrir l&apos;agenda dans un nouvel onglet
      </a>
      {' · '}
      <a
        href={`tel:${SITE.contact.telIntl}`}
        className="font-semibold text-[var(--accent)] underline-offset-2 hover:underline"
      >
        {SITE.contact.tel}
      </a>
    </p>
  );
}