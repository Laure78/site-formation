'use client';

import type { CSSProperties } from 'react';
import { useEffect, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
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
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { isPrendreRdvPath } from '@/lib/prendre-rdv-href';

const IFRAME_LOAD_TIMEOUT_MS = 12000;

function CalendlyLoadedIframe({
  iframeSrc,
  bookingUrl,
  contactHref,
  heightPx,
  frameStyle,
  prioritizeLoad,
  hideExternalCalendlyLink = false,
}: {
  iframeSrc: string;
  bookingUrl: string;
  contactHref: string;
  heightPx: number;
  frameStyle: CSSProperties;
  prioritizeLoad: boolean;
  hideExternalCalendlyLink?: boolean;
}) {
  const [iframeReady, setIframeReady] = useState(false);
  const [iframeFailed, setIframeFailed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIframeFailed(true);
    }, IFRAME_LOAD_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [iframeSrc]);

  if (iframeFailed && !iframeReady) {
    return (
      <div
        className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-center sm:p-6"
        role="alert"
      >
        <p className="text-slate-800">
          L’agenda n’a pas pu s’afficher. Ouvrez-le dans un nouvel onglet ou envoyez une demande écrite.
        </p>
        <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {hideExternalCalendlyLink ? null : (
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              data-calendly
              data-cta-position="inline"
            >
              Ouvrir l’agenda Calendly
            </a>
          )}
          <Link href={contactHref} className={`${OFC_LINK} text-sm font-semibold`}>
            Demander un devis
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      className="calendly-inline-widget relative w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
      style={frameStyle}
      data-calendly
      data-cta-position="inline"
    >
      {!iframeReady ? (
        <div className="absolute inset-0 z-[1]">
          <CalendlyWidgetSkeleton heightPx={heightPx} containerStyle={{ minHeight: '100%', height: '100%' }} />
        </div>
      ) : null}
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
        onLoad={() => {
          setIframeReady(true);
          setIframeFailed(false);
        }}
      />
    </div>
  );
}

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
    minWidth: 0,
    width: '100%',
    height: heightPx,
    ...containerStyle,
  };
  const consent = useCookieConsent();
  const pathname = usePathname() ?? '';
  const isPrendreRdvPage = isPrendreRdvPath(pathname);
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!isClient) return;
    if (isPrendreRdvPage) {
      if (consent === 'accepted') ensureCalendlyPreconnect();
      return;
    }
    if (consent === 'accepted' || consent === null) {
      ensureCalendlyPreconnect();
    }
  }, [isClient, consent, isPrendreRdvPage]);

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

  const contactHref = pathname.startsWith('/contact')
    ? '#contact-form'
    : `${LINKS.contact}?src=calendly-fallback`;

  if (!isClient) {
    if (isPrendreRdvPage) {
      return (
        <p className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
          L’agenda intégré s’affiche après acceptation des cookies et services tiers.
        </p>
      );
    }
    return (
      <CalendlyWidgetSkeleton heightPx={heightPx} containerStyle={frameStyle} />
    );
  }

  if (consent !== 'accepted') {
    return (
      <div
        className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-center sm:p-6"
        style={{ minHeight: 220 }}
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
          {isPrendreRdvPage ? null : (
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
          )}
        </div>
        <p className="mt-4 text-sm text-slate-600">
          Vous pouvez aussi{' '}
          <Link href={contactHref} className={`${OFC_LINK} font-semibold`}>
            demander un devis
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <CalendlyLoadedIframe
      key={iframeSrc}
      iframeSrc={iframeSrc}
      bookingUrl={bookingUrl}
      contactHref={contactHref}
      heightPx={heightPx}
      frameStyle={frameStyle}
      prioritizeLoad={prioritizeLoad}
      hideExternalCalendlyLink={isPrendreRdvPage}
    />
  );
}
