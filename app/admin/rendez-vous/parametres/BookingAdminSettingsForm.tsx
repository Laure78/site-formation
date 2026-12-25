'use client';

import { useState } from 'react';
import type { BookingRuntimeSettings } from '@/lib/booking/settings';
import type { GoogleConnectionPublic } from '@/lib/booking/google-client';
import {
  disconnectGoogleAction,
  saveBookingAdminSettingsAction,
  saveGoogleCalendarsAction,
} from '@/app/actions/booking-admin';

function primaryCalendarId(google: GoogleConnectionPublic): string | null {
  return google.calendars.find((c) => c.primary)?.id ?? null;
}

function defaultWriteCalendarId(google: GoogleConnectionPublic): string {
  const stored = google.writeCalendarId;
  if (stored && stored !== 'primary') return stored;
  return primaryCalendarId(google) ?? google.calendars[0]?.id ?? 'primary';
}

function isBusyCalendarChecked(
  google: GoogleConnectionPublic,
  calendar: { id: string; primary?: boolean },
): boolean {
  const storedWrite = google.writeCalendarId;
  const storedBusy = google.busyCalendarIds;
  if (storedBusy.includes(calendar.id) || calendar.id === storedWrite) return true;
  const primarySelected =
    storedWrite === 'primary' || storedBusy.includes('primary') || (!storedWrite && storedBusy.length === 0);
  return Boolean(primarySelected && calendar.primary);
}

export function BookingAdminSettingsForm({
  settings,
  google,
}: {
  settings: BookingRuntimeSettings;
  google: GoogleConnectionPublic;
}) {
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  return (
    <div className="mt-8 space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-display text-lg font-semibold text-slate-900">Google Agenda</h2>
        <p className="mt-2 text-sm text-slate-600">
          Statut : <strong>{google.status}</strong>
          {google.accountEmail ? ` — ${google.accountEmail}` : ''}
        </p>
        {google.lastError ? <p className="mt-2 text-sm text-red-700">{google.lastError}</p> : null}
        {!google.oauthReady ? (
          <p className="mt-2 text-sm text-slate-600">
            Ajoutez GOOGLE_OAUTH_CLIENT_ID et GOOGLE_OAUTH_CLIENT_SECRET côté serveur, puis reconnectez le
            compte organisateur. Un compte de service déjà configuré reste utilisable en secours.
          </p>
        ) : null}
        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href="/api/booking/google/start"
            className="inline-flex min-h-11 items-center rounded-[8px] bg-[#377CF3] px-4 text-sm font-semibold text-white"
          >
            {google.status === 'connected' ? 'Reconnecter Google' : 'Connecter Google Agenda'}
          </a>
          <button
            type="button"
            className="inline-flex min-h-11 items-center rounded-[8px] border border-slate-200 px-4 text-sm font-semibold"
            onClick={async () => {
              await disconnectGoogleAction();
              window.location.reload();
            }}
          >
            Déconnecter
          </button>
        </div>
        {google.calendars.length > 0 ? (
          <form
            className="mt-5 space-y-3"
            onSubmit={async (e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              const write = String(fd.get('write') || defaultWriteCalendarId(google));
              const busy = fd.getAll('busy').map(String);
              await saveGoogleCalendarsAction({ writeCalendarId: write, busyCalendarIds: busy });
              setMessage('Calendriers enregistrés.');
            }}
          >
            <label className="block text-sm">
              Calendrier de création des rendez-vous
              <select
                name="write"
                defaultValue={defaultWriteCalendarId(google)}
                className="mt-1 min-h-11 w-full rounded-lg border px-3"
              >
                {google.calendars.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.summary}
                  </option>
                ))}
              </select>
            </label>
            <fieldset>
              <legend className="text-sm font-medium">Calendriers qui bloquent les disponibilités</legend>
              <div className="mt-2 space-y-1">
                {google.calendars.map((c) => (
                  <label key={c.id} className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      name="busy"
                      value={c.id}
                      defaultChecked={isBusyCalendarChecked(google, c)}
                    />
                    {c.summary}
                  </label>
                ))}
              </div>
            </fieldset>
            <button type="submit" className="inline-flex min-h-11 items-center rounded-[8px] bg-[#377CF3] px-4 text-sm font-semibold text-white">
              Enregistrer les calendriers
            </button>
          </form>
        ) : null}
      </section>

      <form
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5"
        onSubmit={async (e) => {
          e.preventDefault();
          setSaving(true);
          const fd = new FormData(e.currentTarget);
          const res = await saveBookingAdminSettingsAction({
            bookingEnabled: fd.get('bookingEnabled') === 'on',
            windowDays: Number(fd.get('windowDays')),
            durationMinutes: Number(fd.get('durationMinutes')),
            slotIntervalMinutes: Number(fd.get('slotIntervalMinutes')),
            bufferBeforeMinutes: Number(fd.get('bufferBeforeMinutes')),
            bufferAfterMinutes: Number(fd.get('bufferAfterMinutes')),
            minNoticeMinutes: Number(fd.get('minNoticeMinutes')),
            maxBookingsPerDay: Number(fd.get('maxBookingsPerDay')),
            reminderJ1Enabled: fd.get('reminderJ1Enabled') === 'on',
            reminderH1Enabled: fd.get('reminderH1Enabled') === 'on',
            lunchStart: String(fd.get('lunchStart') || ''),
            lunchEnd: String(fd.get('lunchEnd') || ''),
          });
          setSaving(false);
          setMessage(res.ok ? 'Paramètres enregistrés.' : res.error || 'Erreur');
        }}
      >
        <h2 className="font-display text-lg font-semibold text-slate-900">Règles de réservation</h2>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="bookingEnabled" defaultChecked={settings.bookingEnabled} />
          Réservations ouvertes
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <Num name="windowDays" label="Jours ouverts" defaultValue={settings.windowDays} />
          <label className="block text-sm">
            Durée (min)
            <input type="hidden" name="durationMinutes" value={settings.durationMinutes} />
            <input
              type="number"
              readOnly
              value={settings.durationMinutes}
              className="mt-1 min-h-11 w-full rounded-lg border bg-slate-50 px-3"
            />
          </label>
          <Num name="slotIntervalMinutes" label="Fréquence des créneaux (min)" defaultValue={settings.slotIntervalMinutes} />
          <Num name="minNoticeMinutes" label="Délai minimum (min)" defaultValue={settings.minNoticeMinutes} />
          <Num name="bufferBeforeMinutes" label="Tampon avant (min)" defaultValue={settings.bufferBeforeMinutes} />
          <Num name="bufferAfterMinutes" label="Tampon après (min)" defaultValue={settings.bufferAfterMinutes} />
          <Num name="maxBookingsPerDay" label="Max / jour (0 = illimité)" defaultValue={settings.maxBookingsPerDay} />
        </div>
        <label className="block text-sm">
          Pause déjeuner début
          <input type="time" name="lunchStart" defaultValue={settings.lunchStart ?? ''} className="mt-1 min-h-11 w-full rounded-lg border px-3" />
        </label>
        <label className="block text-sm">
          Pause déjeuner fin
          <input type="time" name="lunchEnd" defaultValue={settings.lunchEnd ?? ''} className="mt-1 min-h-11 w-full rounded-lg border px-3" />
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="reminderJ1Enabled" defaultChecked={settings.reminderJ1Enabled} />
          Rappel la veille à 15 h
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="reminderH1Enabled" defaultChecked={settings.reminderH1Enabled} />
          Rappel une heure avant (désactivé par défaut)
        </label>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex min-h-11 items-center rounded-[8px] bg-[#377CF3] px-4 text-sm font-semibold text-white"
        >
          Enregistrer
        </button>
        {message ? <p className="text-sm text-slate-600">{message}</p> : null}
      </form>
    </div>
  );
}

function Num({ name, label, defaultValue }: { name: string; label: string; defaultValue: number }) {
  return (
    <label className="block text-sm">
      {label}
      <input type="number" name={name} defaultValue={defaultValue} className="mt-1 min-h-11 w-full rounded-lg border px-3" />
    </label>
  );
}
