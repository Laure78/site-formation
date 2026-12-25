'use client';

import { useMemo, useState } from 'react';
import {
  addBookingExceptionAction,
  cancelAdminAppointmentAction,
  removeBookingExceptionAction,
  rescheduleAdminAppointmentAction,
} from '@/app/actions/booking-admin';
import { BookingWidget } from '@/components/booking/BookingWidget';
import { formatRdvDateTimeLong, formatRdvTime } from '@/lib/rdv-datetime';

export type AdminAppointmentRow = {
  id: string;
  start_at: string;
  end_at: string;
  client_name: string;
  client_email: string;
  status: string;
  meet_link: string | null;
  type_rdv?: string | null;
  client_phone?: string | null;
};

export type AdminExceptionRow = {
  id: string;
  kind: 'block' | 'open';
  starts_at: string;
  ends_at: string;
  note: string | null;
};

type View = 'month' | 'week' | 'list';

function parisDateKey(iso: string): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Paris',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(iso));
}

export function BookingAdminAgenda({
  appointments,
  exceptions,
}: {
  appointments: AdminAppointmentRow[];
  exceptions: AdminExceptionRow[];
}) {
  const [view, setView] = useState<View>('list');
  const [message, setMessage] = useState<string | null>(null);
  const [modifying, setModifying] = useState<AdminAppointmentRow | null>(null);
  const today = parisDateKey(new Date().toISOString());
  const [cursor, setCursor] = useState(today);

  const byDay = useMemo(() => {
    const map = new Map<string, AdminAppointmentRow[]>();
    for (const row of appointments) {
      const key = parisDateKey(row.start_at);
      map.set(key, [...(map.get(key) ?? []), row]);
    }
    return map;
  }, [appointments]);

  const monthDays = useMemo(() => {
    const [y, m] = cursor.split('-').map(Number);
    const first = new Date(Date.UTC(y, (m ?? 1) - 1, 1));
    const startPad = (first.getUTCDay() + 6) % 7;
    const daysInMonth = new Date(Date.UTC(y, m ?? 1, 0)).getUTCDate();
    const cells: string[] = [];
    for (let i = 0; i < startPad; i++) cells.push('');
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(`${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`);
    }
    return cells;
  }, [cursor]);

  const weekDays = useMemo(() => {
    const [y, m, d] = cursor.split('-').map(Number);
    const date = new Date(Date.UTC(y, (m ?? 1) - 1, d ?? 1, 12));
    const mondayOffset = (date.getUTCDay() + 6) % 7;
    const monday = new Date(date);
    monday.setUTCDate(date.getUTCDate() - mondayOffset);
    return Array.from({ length: 7 }, (_, i) => {
      const x = new Date(monday);
      x.setUTCDate(monday.getUTCDate() + i);
      return x.toISOString().slice(0, 10);
    });
  }, [cursor]);

  return (
    <div className="mt-10 space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        {(['month', 'week', 'list'] as View[]).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setView(v)}
            className={`inline-flex min-h-11 items-center rounded-lg px-4 text-sm font-semibold ${
              view === v ? 'bg-[#377CF3] text-white' : 'border border-slate-200 bg-white text-slate-800'
            }`}
          >
            {v === 'month' ? 'Mois' : v === 'week' ? 'Semaine' : 'Liste'}
          </button>
        ))}
      </div>

      {view !== 'list' ? (
        <div className="flex items-center gap-2">
          <input
            type="date"
            value={cursor}
            onChange={(e) => setCursor(e.target.value)}
            className="min-h-11 rounded-lg border border-slate-200 px-3 text-sm"
          />
        </div>
      ) : null}

      {view === 'month' ? (
        <div className="grid grid-cols-7 gap-1">
          {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((d) => (
            <div key={d} className="px-1 py-2 text-center text-xs font-medium text-slate-500">
              {d}
            </div>
          ))}
          {monthDays.map((key, idx) => (
            <div key={`${key}-${idx}`} className="min-h-20 rounded-lg border border-slate-100 bg-white p-1 text-xs">
              {key ? <p className="font-semibold text-slate-700">{Number(key.slice(-2))}</p> : null}
              {(byDay.get(key) ?? []).map((row) => (
                <p key={row.id} className="truncate text-slate-600">
                  {formatRdvTime(row.start_at)} {row.client_name}
                </p>
              ))}
            </div>
          ))}
        </div>
      ) : null}

      {view === 'week' ? (
        <div className="grid gap-3 md:grid-cols-7">
          {weekDays.map((key) => (
            <div key={key} className="rounded-xl border border-slate-200 bg-white p-3">
              <p className="text-xs font-semibold text-slate-700">{key}</p>
              <ul className="mt-2 space-y-2">
                {(byDay.get(key) ?? []).map((row) => (
                  <li key={row.id} className="text-xs text-slate-600">
                    {formatRdvDateTimeLong(row.start_at)}
                    <br />
                    {row.client_name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : null}

      {view === 'list' ? (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-3 py-2">Quand</th>
                <th className="px-3 py-2">Prospect</th>
                <th className="px-3 py-2">Statut</th>
                <th className="px-3 py-2">Meet</th>
                <th className="px-3 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((r) => (
                <tr key={r.id} className="border-t border-slate-100">
                  <td className="px-3 py-2">{formatRdvDateTimeLong(r.start_at)}</td>
                  <td className="px-3 py-2">
                    {r.client_name}
                    <br />
                    <span className="text-slate-500">{r.client_email}</span>
                  </td>
                  <td className="px-3 py-2">{r.status}</td>
                  <td className="px-3 py-2">
                    {r.type_rdv === 'telephone' ? (
                      <span>Téléphone{r.client_phone ? ` · ${r.client_phone}` : ''}</span>
                    ) : r.meet_link ? (
                      <a href={r.meet_link} className="text-[#377CF3]" target="_blank" rel="noreferrer">
                        Ouvrir
                      </a>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className="px-3 py-2">
                    {r.status !== 'annule' ? (
                      <div className="flex flex-col items-start gap-1">
                        <button
                          type="button"
                          className="text-sm font-semibold text-[#377CF3]"
                          onClick={() => setModifying(r)}
                        >
                          Modifier
                        </button>
                        <button
                          type="button"
                          className="text-sm font-semibold text-red-700"
                          onClick={async () => {
                            if (!window.confirm('Annuler ce rendez-vous ?')) return;
                            const res = await cancelAdminAppointmentAction(r.id);
                            setMessage(res.ok ? 'Rendez-vous annulé.' : res.error || 'Annulation impossible');
                            if (res.ok) window.location.reload();
                          }}
                        >
                          Annuler
                        </button>
                      </div>
                    ) : (
                      '—'
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {modifying ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            Modifier le rendez-vous de {modifying.client_name}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Créneau actuel : {formatRdvDateTimeLong(modifying.start_at)}. L’ancien créneau reste bloqué jusqu’à
            la confirmation du nouveau.
          </p>
          <div className="mt-4">
            <BookingWidget
              mode="reschedule"
              onReschedule={async (startAt, endAt) => {
                const res = await rescheduleAdminAppointmentAction({
                  id: modifying.id,
                  startAt,
                  endAt,
                });
                setMessage(res.ok ? 'Rendez-vous modifié.' : res.error || 'Modification impossible');
                if (res.ok) window.location.reload();
              }}
            />
          </div>
          <button
            type="button"
            className="mt-4 text-sm font-semibold text-slate-600 underline"
            onClick={() => setModifying(null)}
          >
            Annuler la modification
          </button>
        </section>
      ) : null}

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-display text-lg font-semibold text-slate-900">Blocages et ouvertures exceptionnelles</h2>
        <form
          className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
          onSubmit={async (e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            const kind = String(fd.get('kind')) === 'open' ? 'open' : 'block';
            const preset = String(fd.get('preset') || ' custom');
            const date = String(fd.get('date') || '');
            const dateEnd = String(fd.get('dateEnd') || '') || date;
            let startHm = String(fd.get('startHm') || '00:00');
            let endHm = String(fd.get('endHm') || '24:00');
            if (preset === 'matin') {
              startHm = '00:00';
              endHm = '13:00';
            } else if (preset === 'apres-midi') {
              startHm = '13:00';
              endHm = '24:00';
            } else if (preset === 'journee') {
              startHm = '00:00';
              endHm = '24:00';
            }
            const res = await addBookingExceptionAction({
              kind,
              date,
              dateEnd,
              startHm,
              endHm,
              note: String(fd.get('note') || ''),
            });
            setMessage(res.ok ? 'Exception enregistrée.' : res.error || 'Erreur');
            if (res.ok) window.location.reload();
          }}
        >
          <label className="text-sm">
            Type
            <select name="kind" className="mt-1 min-h-11 w-full rounded-lg border px-3">
              <option value="block">Bloquer</option>
              <option value="open">Ouvrir</option>
            </select>
          </label>
          <label className="text-sm">
            Période
            <select name="preset" className="mt-1 min-h-11 w-full rounded-lg border px-3">
              <option value="journee">Journée</option>
              <option value="matin">Demi-journée matin</option>
              <option value="apres-midi">Demi-journée après-midi</option>
              <option value="custom">Horaires précis</option>
            </select>
          </label>
          <label className="text-sm">
            Date de début
            <input required type="date" name="date" className="mt-1 min-h-11 w-full rounded-lg border px-3" />
          </label>
          <label className="text-sm">
            Date de fin (période)
            <input type="date" name="dateEnd" className="mt-1 min-h-11 w-full rounded-lg border px-3" />
          </label>
          <label className="text-sm">
            Début
            <input type="time" name="startHm" defaultValue="10:00" className="mt-1 min-h-11 w-full rounded-lg border px-3" />
          </label>
          <label className="text-sm">
            Fin
            <input type="time" name="endHm" defaultValue="12:00" className="mt-1 min-h-11 w-full rounded-lg border px-3" />
          </label>
          <label className="text-sm sm:col-span-2 lg:col-span-4">
            Note interne
            <input name="note" maxLength={160} className="mt-1 min-h-11 w-full rounded-lg border px-3" />
          </label>
          <button type="submit" className="inline-flex min-h-11 items-center justify-center rounded-[8px] bg-[#377CF3] px-4 text-sm font-semibold text-white">
            Enregistrer
          </button>
        </form>
        {message ? <p className="mt-3 text-sm text-slate-600">{message}</p> : null}
        <ul className="mt-4 space-y-2">
          {exceptions.map((ex) => (
            <li key={ex.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-100 px-3 py-2 text-sm">
              <span>
                {ex.kind === 'block' ? 'Blocage' : 'Ouverture'} · {formatRdvDateTimeLong(ex.starts_at)} → {formatRdvDateTimeLong(ex.ends_at)}
                {ex.note ? ` · ${ex.note}` : ''}
              </span>
              <button
                type="button"
                className="text-sm font-semibold text-red-700"
                onClick={async () => {
                  const res = await removeBookingExceptionAction(ex.id);
                  if (res.ok) window.location.reload();
                  else setMessage(res.error || 'Suppression impossible');
                }}
              >
                Retirer
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
