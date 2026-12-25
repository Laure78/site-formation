/**
 * Événements GA4 — parcours profil (paramètres non personnels uniquement).
 * Réutilise `sendGa4Event` (gtag chargé après consentement).
 */
import { getPagePath, sendGa4Event } from '@/lib/ga4-analytics';

export type ProfilGa4Event =
  | 'profile_section_view'
  | 'profile_card_click'
  | 'profile_training_click'
  | 'profile_quote_click'
  | 'profile_booking_click'
  | 'profile_diagnostic_click'
  | 'profile_simulator_click';

export function trackProfilEvent(
  event: ProfilGa4Event,
  params: {
    profile?: string;
    src?: string;
    cta?: string;
    page_path?: string;
  } = {},
): void {
  sendGa4Event(event, {
    profile: params.profile,
    src: params.src,
    cta: params.cta,
    page_path: params.page_path ?? getPagePath(),
  });
}
