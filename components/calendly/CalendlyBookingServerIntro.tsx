import { CALENDLY_URL } from '@/lib/constants';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';

type CalendlyBookingServerIntroProps = {
  title: string;
  enBref: string;
  titleId: string;
  className?: string;
  /** Libellé du lien direct Calendly (sans JavaScript). */
  directLinkLabel?: string;
};

/**
 * Contenu agenda Calendly rendu côté serveur — H2, En bref, lien direct.
 * Le widget reste chargé dans un composant client en dessous.
 */
export function CalendlyBookingServerIntro({
  title,
  enBref,
  titleId,
  className = '',
  directLinkLabel = 'Réserver un créneau sur Calendly (lien direct)',
}: CalendlyBookingServerIntroProps) {
  return (
    <div className={className}>
      <h2
        id={titleId}
        className="font-display text-lg font-bold leading-snug text-slate-900 sm:text-xl"
      >
        {title}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        <strong className="font-semibold text-slate-800">En bref.</strong> {enBref}
      </p>
      <p className="mt-2 text-sm">
        <a
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`${OFC_LINK} font-semibold`}
        >
          {directLinkLabel}
        </a>
      </p>
    </div>
  );
}