/**
 * GA4 — événements personnalisés laureolivie.fr
 *
 * Chargement gtag : `components/analytics/GoogleAnalytics.tsx` (lazyOnload, après consentement).
 *
 * Conversions à activer dans GA4 Admin → Événements → marquer comme conversion :
 * - `clic_visio` (paramètres : src, metier, page_path)
 * - `rdv_click` (paramètres : src, metier, page_path) — alias conversion C1 / GTM
 * - `cta_rdv_click` (paramètres : origin, page_path) — conservé pour rétrocompat GTM
 * - `download_guide` (paramètres : guide_type, file_name, page_path)
 * - `download_guide_ia_btp` (paramètres : position = haut | bas, page_path)
 * - `blog_read_complete` (paramètres : article_slug, page_path)
 * - `eventbrite_click` (paramètres : origin, page_path, event_slug) — clic billetterie ≠ inscription confirmée
 * - `generate_lead` (paramètres : origin, page_path, src, metier, ai_source?) — CTA RDV / arrivée /prendre-rdv
 *
 * Enregistrer les paramètres personnalisés comme dimensions (Admin → Définitions personnalisées).
 */

import { deduceRdvMetierFromSrc } from '@/lib/rdv-src-metier';
import {
  detectAiTrafficSource,
  persistAiTrafficSource,
  readPersistedAiTrafficSource,
} from '@/lib/ai-traffic-source';

export type DownloadGuideType =
  | 'guide_conducteur_travaux'
  | 'programme'
  | 'checklist'
  | 'guide';

type Ga4ParamValue = string | number | boolean;

function cleanParams(params: Record<string, Ga4ParamValue | undefined>): Record<string, Ga4ParamValue> {
  return Object.fromEntries(
    Object.entries(params).filter((entry): entry is [string, Ga4ParamValue] => entry[1] !== undefined),
  ) as Record<string, Ga4ParamValue>;
}

/** Envoie un événement GA4 via gtag + dataLayer (compatibilité GTM). */
export function sendGa4Event(
  eventName: string,
  params: Record<string, Ga4ParamValue | undefined> = {},
): void {
  if (typeof window === 'undefined') return;

  const payload = cleanParams(params);

  const w = window as Window & {
    dataLayer?: Record<string, Ga4ParamValue>[];
    gtag?: (...args: unknown[]) => void;
  };

  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: eventName, ...payload });

  if (typeof w.gtag === 'function') {
    w.gtag('event', eventName, payload);
  }
}

export function getPagePath(): string {
  if (typeof window === 'undefined') return 'unknown';
  return window.location.pathname;
}

function aiSourceEventParams(): { ai_source?: string } {
  const src = readPersistedAiTrafficSource();
  return src ? { ai_source: src } : {};
}

/** Enregistre la source IA (referrer / utm) en session — appeler au chargement client. */
export function initAiTrafficAttribution(): void {
  if (typeof window === 'undefined') return;
  const detected = detectAiTrafficSource(document.referrer, window.location.search);
  if (detected) persistAiTrafficSource(detected);
}

/** Conversion — intention RDV (CTA ou page /prendre-rdv). */
export function trackGenerateLead(
  origin: string,
  pagePath?: string,
  extra?: { src?: string; metier?: string },
): void {
  sendGa4Event('generate_lead', {
    origin,
    page_path: pagePath ?? getPagePath(),
    ...(extra?.src ? { src: extra.src } : {}),
    ...(extra?.metier ? { metier: extra.metier } : {}),
    ...aiSourceEventParams(),
  });
}

/** Arrivée sur `/prendre-rdv` avec `?src=` — après consentement cookies. */
export function trackPrendreRdvPageLead(src: string, metier: string, pagePath?: string): void {
  const trimmedSrc = src.trim() || 'direct';
  sendGa4Event('generate_lead', {
    src: trimmedSrc,
    metier,
    origin: trimmedSrc,
    page_path: pagePath ?? getPagePath(),
    ...aiSourceEventParams(),
  });
}

/** Clic CTA visio découverte — paramètre `src` (query `?src=` sur `/prendre-rdv`). */
export function trackClicVisio(src: string, pagePath?: string): void {
  const metier = deduceRdvMetierFromSrc(src);
  const page_path = pagePath ?? getPagePath();
  const base = { src, metier, page_path, ...aiSourceEventParams() };
  sendGa4Event('clic_visio', base);
  sendGa4Event('rdv_click', base);
  // Alias demandé pour la veille AO / baromètre (même système gtag, pas un second tracker)
  if (src === 'veille-ao' || src === 'barometre-ao') {
    sendGa4Event('clic_cta_rdv', base);
  }
}

/** Conversion — clic CTA prise de RDV (vers `/prendre-rdv`). */
export function trackCtaRdvClick(origin: string, pagePath: string): void {
  const metier = deduceRdvMetierFromSrc(origin);
  trackClicVisio(origin, pagePath);
  sendGa4Event('cta_rdv_click', {
    origin,
    metier,
    page_path: pagePath,
    ...aiSourceEventParams(),
  });
  trackGenerateLead(origin, pagePath, { src: origin, metier });
}

/** Conversion — téléchargement PDF guide / programme / checklist. */
export function trackDownloadGuide(params: {
  guide_type: DownloadGuideType;
  file_name: string;
  page_path?: string;
}): void {
  sendGa4Event('download_guide', {
    guide_type: params.guide_type,
    file_name: params.file_name,
    page_path: params.page_path ?? getPagePath(),
  });
}

/** Téléchargement guide conducteur Claude / ChatGPT — événement recommandé GA4 `file_download`. */
export function trackFileDownload(params: {
  file_name: string;
  guide: 'claude' | 'chatgpt';
  page_path?: string;
}): void {
  sendGa4Event('file_download', {
    file_name: params.file_name,
    guide: params.guide,
    page_path: params.page_path ?? getPagePath(),
  });
}

/** Téléchargement PDF — guide IA BTP (`/ressources/guide-ia-btp`). */
export function trackDownloadGuideIaBtp(position: 'haut' | 'bas', pagePath?: string): void {
  sendGa4Event('download_guide_ia_btp', {
    position,
    page_path: pagePath ?? getPagePath(),
  });
  trackDownloadGuide({
    guide_type: 'guide',
    file_name: 'guide-ia-btp-laure-olivie.pdf',
    page_path: pagePath,
  });
}

/** Conversion — article blog lu à ≥ 90 % de scroll. */
export function trackBlogReadComplete(articleSlug: string, pagePath?: string): void {
  sendGa4Event('blog_read_complete', {
    article_slug: articleSlug,
    page_path: pagePath ?? getPagePath(),
  });
}

/**
 * Clic vers billetterie Eventbrite (mesure d’intention — pas une inscription confirmée).
 */
export function trackEventbriteClick(origin: string, eventSlug: string, pagePath?: string): void {
  sendGa4Event('eventbrite_click', {
    origin,
    event_slug: eventSlug,
    page_path: pagePath ?? getPagePath(),
  });
}

/** Clic vers une démonstration BTP — intention, pas l’usage de l’outil. */
export function trackDemoBtpClick(toolId: string, placement: string, pagePath?: string): void {
  sendGa4Event('demo_btp_click', {
    tool_id: toolId,
    placement,
    page_path: pagePath ?? getPagePath(),
  });
}

/** Clic vers la formation création d’application — distinct du clic démo. */
export function trackDemoBtpFormationClick(placement: string, pagePath?: string): void {
  sendGa4Event('demo_btp_formation_click', {
    placement,
    page_path: pagePath ?? getPagePath(),
  });
}

/** Formulaire contact — première interaction. */
export function trackContactFormStart(): void {
  sendGa4Event('contact_form_start', { page_path: getPagePath() });
}

/** Formulaire contact — envoi réussi (sans données personnelles). */
export function trackContactFormSuccess(subject: string): void {
  sendGa4Event('contact_form_submit', {
    page_path: getPagePath(),
    subject_type: subject,
  });
}

/** Formulaire contact — erreur d’envoi (code technique, sans PII). */
export function trackContactFormError(errorCode: string): void {
  sendGa4Event('contact_form_error', {
    page_path: getPagePath(),
    error_type: errorCode.slice(0, 40),
  });
}

/** CTA page contact — devis / RDV / email / téléphone (sans PII). */
export function trackContactCtaClick(
  cta: 'devis' | 'rdv' | 'email' | 'phone' | 'path_devis' | 'path_rdv',
): void {
  sendGa4Event('contact_cta_click', {
    page_path: getPagePath(),
    cta,
  });
}

/** Parcours RDV natif — démarrage (sans PII). */
export function trackRdvFormStarted(): void {
  sendGa4Event('contact_form_started', { page_path: getPagePath(), form: 'rdv' });
}

/** Parcours RDV natif — étapes 1–2 validées (sans PII). */
export function trackRdvFormCompleted(): void {
  sendGa4Event('contact_form_completed', { page_path: getPagePath(), form: 'rdv' });
}

/** Créneau sélectionné (avant confirmation serveur). */
export function trackAppointmentSelected(): void {
  sendGa4Event('appointment_selected', { page_path: getPagePath() });
}

/** RDV confirmé côté serveur. */
export function trackAppointmentConfirmed(): void {
  sendGa4Event('appointment_confirmed', { page_path: getPagePath() });
}

/** Infère le type de ressource à partir de l’URL / nom de fichier. */
export function classifyPdfDownload(
  href: string,
  downloadAttr?: string | null,
): { guide_type: DownloadGuideType; file_name: string } {
  const fileName = (downloadAttr || href.split('/').pop() || 'unknown').split('?')[0];
  const haystack = `${href} ${fileName}`.toLowerCase();

  if (
    haystack.includes('pack_cdt') ||
    haystack.includes('conducteur') ||
    haystack.includes('guide-conducteur')
  ) {
    return { guide_type: 'guide_conducteur_travaux', file_name: fileName };
  }

  if (haystack.includes('checklist') || haystack.includes('prompts-chatgpt')) {
    return { guide_type: 'checklist', file_name: fileName };
  }

  if (
    haystack.includes('programme') ||
    haystack.includes('program_') ||
    haystack.includes('niv-') ||
    haystack.includes('support_complementaire')
  ) {
    return { guide_type: 'programme', file_name: fileName };
  }

  return { guide_type: 'guide', file_name: fileName };
}
