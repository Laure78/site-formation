'use client';

import { useEffect, useRef } from 'react';
import { useCookieConsent } from '@/hooks/useCookieConsent';
import { deduceRdvMetierFromSrc } from '@/lib/rdv-src-metier';
import { getPagePath, trackPrendreRdvPageLead } from '@/lib/ga4-analytics';

/** `generate_lead` à l’arrivée sur `/prendre-rdv` — uniquement après consentement analytics. */
export function PrendreRdvLeadTracker({ trackingSrc = 'direct' }: { trackingSrc?: string }) {
  const consent = useCookieConsent();
  const firedRef = useRef(false);
  const src = trackingSrc.trim() || 'direct';

  useEffect(() => {
    if (consent !== 'accepted' || firedRef.current) return;
    const metier = deduceRdvMetierFromSrc(src);
    trackPrendreRdvPageLead(src, metier, getPagePath());
    firedRef.current = true;
  }, [consent, src]);

  return null;
}