'use client';

import type { CSSProperties } from 'react';
import Link from 'next/link';
import { CalendlyConsentInline } from '@/components/CalendlyConsentInline';
import { buildCalendlyUrlWithUtm, CALENDLY_BOOKING_URL } from '@/lib/calendly';
import { CALENDLY_INLINE_DEFAULT_HEIGHT_PX } from '@/lib/calendly-embed-config';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';

const CONTACT_CALENDLY_CAMPAIGN = 'contact-page-calendly';

const calendlyViewportHeight: CSSProperties = {
  height: `min(${CALENDLY_INLINE_DEFAULT_HEIGHT_PX}px, calc(100dvh - var(--site-header-height, 4rem) - 7.5rem))`,
  minHeight: 420,
};

function bookingUrl(): string {
  return buildCalendlyUrlWithUtm({
    baseUrl: CALENDLY_BOOKING_URL,
    utmSource: 'site',
    utmMedium: 'cta',
    utmCampaign: CONTACT_CALENDLY_CAMPAIGN,
  });
}

/** Widget Calendly inline — chargé côté client (consentement + iframe). */
export function ContactPageCalendlyWidget() {
  const url = bookingUrl();

  return (
    <>
      <CalendlyConsentInline
        campaign={CONTACT_CALENDLY_CAMPAIGN}
        heightPx={CALENDLY_INLINE_DEFAULT_HEIGHT_PX}
        containerStyle={calendlyViewportHeight}
      />

      <p className="mt-2 text-center text-xs text-ofc-ink-subtle">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className={`${OFC_LINK} font-semibold`}
          data-calendly
          data-cta-position="inline"
        >
          Ouvrir l’agenda dans un nouvel onglet
        </a>
        {' · '}
        <Link href={LINKS.politiqueConfidentialite} className={OFC_LINK}>
          Confidentialité
        </Link>
      </p>
    </>
  );
}