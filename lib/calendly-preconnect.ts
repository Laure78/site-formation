/**
 * Préconnexion réseau vers Calendly — `/prendre-rdv` et CTA visio.
 * Idempotent (un seul jeu de balises <link> par page).
 */
const CALENDLY_PRECONNECT_ORIGINS = [
  'https://calendly.com',
  'https://assets.calendly.com',
] as const;

let preconnectRequested = false;

/** Insère des <link rel="preconnect"> si besoin (appel sûr côté client). */
export function ensureCalendlyPreconnect(): void {
  if (preconnectRequested || typeof document === 'undefined') return;
  preconnectRequested = true;

  for (const href of CALENDLY_PRECONNECT_ORIGINS) {
    if (document.querySelector(`link[rel="preconnect"][href="${href}"]`)) continue;
    const link = document.createElement('link');
    link.rel = 'preconnect';
    link.href = href;
    if (href.includes('assets.')) {
      link.crossOrigin = 'anonymous';
    }
    document.head.appendChild(link);
  }
}

export { CALENDLY_PRECONNECT_ORIGINS };