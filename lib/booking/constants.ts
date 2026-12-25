/** Constantes agenda de réservation — durée lue depuis `lib/site-config.ts`. */

import { SITE_RDV_DUREE_MINUTES } from '@/lib/site-config';

export const BOOKING_TIMEZONE = 'Europe/Paris' as const;
export const BOOKING_DURATION_MINUTES = SITE_RDV_DUREE_MINUTES;
export const BOOKING_HOLD_MINUTES = 8;
export const BOOKING_ORGANIZER_NAME = 'Laure Olivié';
export const BOOKING_EVENT_TITLE_PREFIX = 'Rendez-vous découverte —';

export const BOOKING_ACTIVE_STATUSES = [
  'demande',
  'confirme',
  'temporaire',
  'creation',
  'attente_meet',
  'modification',
  'annulation',
  'sync_a_verifier',
] as const;

export type BookingStatus =
  | (typeof BOOKING_ACTIVE_STATUSES)[number]
  | 'annule'
  | 'echec';

export const BOOKING_CONFIRMED_STATUSES = ['confirme', 'attente_meet'] as const;
