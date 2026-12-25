import 'server-only';
import { isGoogleBookingReady } from '@/lib/booking/google-client';
import { loadBookingSettings } from '@/lib/booking/settings';

/** Réservation native publique : schéma migré + Google consultable + réservations ouvertes. */
export async function isNativeBookingReady(): Promise<boolean> {
  const settings = await loadBookingSettings();
  if (!settings.schemaReady || !settings.bookingEnabled) return false;
  return isGoogleBookingReady();
}
