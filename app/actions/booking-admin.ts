'use server';

import { requireAdminAccess } from '@/lib/admin-access';
import { createAdminClient } from '@/lib/supabase/admin';
import { disconnectGoogleOAuth, updateGoogleCalendarSelection } from '@/lib/booking/google-client';
import { cancelAppointmentById, rescheduleAppointmentById } from '@/lib/booking/reservations';
import { parisWallTimeToUtc } from '@/lib/booking/paris-time';
import { BOOKING_DURATION_MINUTES } from '@/lib/booking/constants';
import { revalidatePath } from 'next/cache';

async function assertAdmin() {
  const access = await requireAdminAccess();
  if (!access.ok) throw new Error('Accès refusé');
}

export async function disconnectGoogleAction() {
  await assertAdmin();
  await disconnectGoogleOAuth();
}

export async function saveGoogleCalendarsAction(params: {
  writeCalendarId: string;
  busyCalendarIds: string[];
}) {
  await assertAdmin();
  await updateGoogleCalendarSelection(params);
}

export async function saveBookingAdminSettingsAction(input: {
  bookingEnabled: boolean;
  windowDays: number;
  durationMinutes: number;
  slotIntervalMinutes: number;
  bufferBeforeMinutes: number;
  bufferAfterMinutes: number;
  minNoticeMinutes: number;
  maxBookingsPerDay: number;
  reminderJ1Enabled: boolean;
  reminderH1Enabled: boolean;
  lunchStart: string;
  lunchEnd: string;
}): Promise<{ ok: boolean; error?: string }> {
  await assertAdmin();
  try {
    const supabase = createAdminClient();
    const { error } = await supabase.from('booking_settings').upsert({
      id: 'default',
      booking_enabled: input.bookingEnabled,
      booking_window_days: Math.min(90, Math.max(7, input.windowDays || 45)),
      duration_minutes: BOOKING_DURATION_MINUTES,
      slot_interval_minutes: BOOKING_DURATION_MINUTES,
      buffer_before_minutes: Math.max(0, input.bufferBeforeMinutes || 0),
      buffer_after_minutes: Math.max(0, input.bufferAfterMinutes || 0),
      min_notice_minutes: Math.max(0, input.minNoticeMinutes || 0),
      max_bookings_per_day: Math.max(0, input.maxBookingsPerDay || 0),
      reminder_j1_enabled: input.reminderJ1Enabled,
      reminder_h1_enabled: input.reminderH1Enabled,
      lunch_start: input.lunchStart || null,
      lunch_end: input.lunchEnd || null,
      updated_at: new Date().toISOString(),
    });
    if (error) return { ok: false, error: error.message };
    revalidatePath('/admin/rendez-vous');
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Erreur' };
  }
}

export async function cancelAdminAppointmentAction(id: string): Promise<{ ok: boolean; error?: string }> {
  await assertAdmin();
  const result = await cancelAppointmentById(id);
  revalidatePath('/admin/rendez-vous');
  return result;
}

export async function rescheduleAdminAppointmentAction(input: {
  id: string;
  startAt: string;
  endAt: string;
}): Promise<{ ok: boolean; error?: string }> {
  await assertAdmin();
  const result = await rescheduleAppointmentById({
    appointmentId: input.id,
    startAt: input.startAt,
    endAt: input.endAt,
  });
  revalidatePath('/admin/rendez-vous');
  return result;
}

export async function addBookingExceptionAction(input: {
  kind: 'block' | 'open';
  date: string;
  dateEnd?: string;
  startHm: string;
  endHm: string;
  note?: string;
}): Promise<{ ok: boolean; error?: string }> {
  await assertAdmin();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date)) return { ok: false, error: 'Date invalide.' };
  const dateEnd = input.dateEnd?.trim() || input.date;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateEnd)) return { ok: false, error: 'Date de fin invalide.' };
  if (dateEnd < input.date) return { ok: false, error: 'La date de fin doit être après la date de début.' };
  const start = parisWallTimeToUtc(input.date, input.startHm || '00:00');
  const endHm = input.endHm === '24:00' ? '23:59' : input.endHm || '23:59';
  let end = parisWallTimeToUtc(dateEnd, endHm);
  if (input.endHm === '24:00') end = new Date(end.getTime() + 60_000);
  if (end <= start) return { ok: false, error: 'La fin doit être après le début.' };
  try {
    const supabase = createAdminClient();
    const { error } = await supabase.from('booking_exceptions').insert({
      kind: input.kind,
      starts_at: start.toISOString(),
      ends_at: end.toISOString(),
      note: input.note?.trim() || null,
    });
    if (error) return { ok: false, error: error.message };
    revalidatePath('/admin/rendez-vous');
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Erreur' };
  }
}

export async function removeBookingExceptionAction(id: string): Promise<{ ok: boolean; error?: string }> {
  await assertAdmin();
  try {
    const supabase = createAdminClient();
    const { error } = await supabase.from('booking_exceptions').delete().eq('id', id);
    if (error) return { ok: false, error: error.message };
    revalidatePath('/admin/rendez-vous');
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Erreur' };
  }
}
