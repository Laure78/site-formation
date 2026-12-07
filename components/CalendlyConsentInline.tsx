'use client';

import type { CSSProperties } from 'react';
import { useEffect, useSyncExternalStore } from 'react';
import {
  CALENDLY_BOOKING_URL,
  buildCalendlyInlineIframeUrl,
  buildCalendlyUrlWithUtm,
} from '@/lib/calendly';
import { useCookieConsent } from '@/hooks/useCookieConsent';
import { writeCookieConsent } from '@/lib/cookie-consent';
import { ensureCalendlyPreconnect } from '@/lib/calendly-preconnect';
import { CalendlyWidgetSkeleton } from '@/components/calendly/CalendlyWidgetSkeleton';
import { CALENDLY_INLINE_DEFAULT_HEIGHT_PX } from '@/lib/calendly-embed-config';

/**
 * Agenda Calendly inline (iframe) — après consentement cookies.
 * L’iframe est plus fiable que widget.js (pas de course au chargement du script).
 */
export function CalendlyConsentInline({
  campaign = 'prendre-rendez-vous-page',
  utmContent,
  heightPx = CALENDLY_INLINE_DEFAULT_HEIGHT_PX,
  containerStyle,
  iframeSrc: iframeSrcProp,
  bookingUrl: bookingUrlProp,
  prioritizeLoad = false,
}: {
  campaign?: string;
  /** Emplacement CTA d’origine (`?src=` sur `/prendre-rdv`). */
  utmContent?: string;
  heightPx?: number;
  /** Hauteur viewport ou autre — évite une barre de défilement sur le conteneur parent. */
  containerStyle?: CSSProperties;
  /** URLs pré-calculées côté serveur — évite recalcul et permet prefetch aligné. */
  iframeSrc?: string;
  bookingUrl?: string;
  /** `fetchPriority="high"` sur l’iframe (page agenda hero). */
  prioritizeLoad?: boolean;
}) {
  const frameStyle: CSSProperties = {
    minWidth: 320,
    height: heightPx,
    ...containerStyle,
  };
  const consent = useCookieConsent();
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!isClient) return;
    if (consent === 'accepted' || consent === null) {
      ensureCalendlyPreconnect();
    }
  }, [isClient, consent]);

  const bookingUrl =
    bookingUrlProp ??
    buildCalendlyUrlWithUtm({
      baseUrl: CALENDLY_BOOKING_URL,
      utmSource: 'site',
      utmMedium: 'cta',
      utmCampaign: campaign,
      utmContent,
    });
  const iframeSrc = iframeSrcProp ?? buildCalendlyInlineIframeUrl(bookingUrl);

  if (!isClient) {
    return (
      <CalendlyWidgetSkeleton heightPx={heightPx} containerStyle={frameStyle} />
    );
  }

  if (consent !== 'accepted') {
    return (
      <div
        className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center"
        style={{ minHeight: frameStyle.height ?? heightPx }}
      >
        <p className="text-slate-700">
          Pour afficher l’agenda Calendly, acceptez les cookies et services tiers.
        </p>
        <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => writeCookieConsent('accepted')}
            className="rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Accepter et afficher l’agenda
          </button>
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-[var(--accent)] hover:underline"
            data-calendly
            data-cta-position="inline"
          >
            Ouvrir Calendly dans un nouvel onglet
          </a>
        </div>
      </div>
    );
  }

  return (
    <div
      className="calendly-inline-widget w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
      style={frameStyle}
      data-calendly
      data-cta-position="inline"
    >
      <iframe
        ref={(node) => {
          if (node) {
            if (prioritizeLoad) node.setAttribute('fetchpriority', 'high');
            else node.removeAttribute('fetchpriority');
          }
        }}
        src={iframeSrc}
        title="Réserver un créneau Calendly — formation IA BTP"
        className="h-full w-full border-0"
        loading="eager"
        referrerPolicy="no-referrer-when-downgrade"
        allow="payment"
      />
    </div>
  );
}
