'use client';

import { useTransition } from 'react';
import {
  deleteTrainerAvailabilityAction,
  saveTrainerAvailabilityAction,
} from '@/app/espace-formateurs/session-ops-actions';

type Row = {
  id: string;
  weekday: number;
  start_time: string;
  end_time: string;
  notes: string | null;
};

export function TrainerAvailabilitiesClient({
  rows,
  jours,
}: {
  rows: Row[];
  jours: string[];
}) {
  const [pending, startTransition] = useTransition();

  return (
    <div className="space-y-6">
      <form
        className="grid gap-3 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-4"
        onSubmit={(e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          startTransition(async () => {
            const res = await saveTrainerAvailabilityAction(fd);
            if (!res.ok) alert(res.error);
            else e.currentTarget.reset();
          });
        }}
      >
        <label className="text-sm">
          Jour
          <select name="weekday" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2">
            {jours.map((label, index) => (
              <option key={label} value={index}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          Début
          <input type="time" name="start_time" required className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
        </label>
        <label className="text-sm">
          Fin
          <input type="time" name="end_time" required className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
        </label>
        <label className="text-sm sm:col-span-4">
          Notes
          <input name="notes" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
        </label>
        <button
          type="submit"
          disabled={pending}
          className="rounded-xl bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white disabled:opacity-60 sm:col-span-4 sm:w-fit"
        >
          Ajouter le créneau
        </button>
      </form>

      <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
        {rows.length === 0 ? (
          <li className="px-4 py-8 text-center text-sm text-slate-500">Aucun créneau enregistré.</li>
        ) : (
          rows.map((row) => (
            <li key={row.id} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
              <span>
                {jours[row.weekday]} · {String(row.start_time).slice(0, 5)} – {String(row.end_time).slice(0, 5)}
                {row.notes ? ` · ${row.notes}` : ''}
              </span>
              <button
                type="button"
                className="text-sm font-medium text-red-600"
                disabled={pending}
                onClick={() => {
                  startTransition(async () => {
                    const res = await deleteTrainerAvailabilityAction(row.id);
                    if (!res.ok) alert(res.error);
                  });
                }}
              >
                Retirer
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
