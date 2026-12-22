'use client';

import Link from 'next/link';
import { useTransition } from 'react';
import { maskEmail, maskPersonName } from '@/lib/projection-privacy';
import { trainerSetAttendanceAction } from '@/app/espace-formateurs/session-ops-actions';
import type { ExtranetMissionRow, ExtranetProgramVersionRow, ExtranetTrainerResourceRow } from '@/lib/extranet-formateurs/phase2-types';
import type { TrainerSessionParticipant } from '@/lib/extranet-formateurs/linked-session';
import { LINKS } from '@/lib/internal-links';

export function TrainerAnimationClient({
  mission,
  version,
  resources,
  participants,
  publishedResources,
  sheets,
  projection,
}: {
  mission: ExtranetMissionRow;
  version: ExtranetProgramVersionRow | null;
  resources: ExtranetTrainerResourceRow[];
  participants: TrainerSessionParticipant[];
  publishedResources: { id: string; title: string; resource_type: string }[];
  sheets: {
    id: string;
    label: string;
    sheet_date: string;
    rows: { participant_id: string; status: string }[];
  }[];
  projection: boolean;
}) {
  const [pending, startTransition] = useTransition();
  const missionPrompts = resources.filter((r) => r.resource_type === 'prompt');
  const missionExercises = resources.filter((r) => r.resource_type === 'exercise');

  return (
    <div className="space-y-6">
      <header className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900">Mode animation</h1>
            <p className="mt-1 text-sm text-slate-600">
              {mission.title} · {mission.starts_on}
              {mission.schedule_text ? ` · ${mission.schedule_text}` : ''}
            </p>
          </div>
          <Link
            href={
              projection
                ? `${LINKS.espaceFormateursInterventions}/${mission.id}/animation`
                : `${LINKS.espaceFormateursInterventions}/${mission.id}/animation?projection=1`
            }
            className="rounded-xl bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white"
          >
            {projection ? 'Quitter la projection' : 'Mode projection'}
          </Link>
        </div>
        {projection ? (
          <p className="mt-3 text-sm text-slate-600">
            Projection : e-mails, résultats individuels et observations personnelles masqués.
          </p>
        ) : null}
      </header>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-display text-lg font-semibold">Déroulé pédagogique</h2>
        <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">
          {version?.schedule_md?.trim() || 'Déroulé non renseigné sur la version de programme.'}
        </p>
        {version?.objectives_md ? (
          <p className="mt-3 whitespace-pre-wrap text-sm text-slate-700">
            <strong>Objectifs.</strong> {version.objectives_md}
          </p>
        ) : null}
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-display text-lg font-semibold">Supports et ressources</h2>
        <ul className="mt-3 space-y-1 text-sm">
          {publishedResources.map((r) => (
            <li key={r.id}>
              {r.title} · {r.resource_type}
            </li>
          ))}
          {resources.slice(0, 12).map((r) => (
            <li key={r.id}>
              {r.title} · {r.resource_type}
            </li>
          ))}
          {publishedResources.length === 0 && resources.length === 0 ? (
            <li className="text-slate-500">Aucun support disponible.</li>
          ) : null}
        </ul>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-display text-lg font-semibold">Exercices et prompts</h2>
        <ul className="mt-3 space-y-1 text-sm">
          {[...missionExercises, ...missionPrompts].map((r) => (
            <li key={r.id}>{r.title}</li>
          ))}
          {missionExercises.length + missionPrompts.length === 0 ? (
            <li className="text-slate-500">Aucun exercice ou prompt affecté.</li>
          ) : null}
        </ul>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-display text-lg font-semibold">Participants autorisés</h2>
        {participants.length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">
            Aucun participant nominatif. Reliez l’intervention à une session pour afficher la liste.
          </p>
        ) : (
          <ul className="mt-3 space-y-2 text-sm">
            {participants.map((p) => {
              const email = maskEmail(p.email, projection);
              return (
                <li key={p.id}>
                  {maskPersonName(p.firstName, p.lastName, projection)}
                  {email ? ` · ${email}` : ''}
                  {!projection && p.companyName ? ` · ${p.companyName}` : ''}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="font-display text-lg font-semibold">Présences</h2>
        <p className="mt-1 text-xs text-slate-500">Une présence n’est pas une signature.</p>
        {sheets.length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">Aucune feuille de présence pour cette session.</p>
        ) : (
          sheets.map((sheet) => (
            <div key={sheet.id} className="mt-4">
              <p className="text-sm font-semibold">
                {sheet.label} — {sheet.sheet_date}
              </p>
              <ul className="mt-2 space-y-2">
                {participants.map((p) => {
                  const row = sheet.rows.find((r) => r.participant_id === p.id);
                  return (
                    <li key={`${sheet.id}-${p.id}`} className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="min-w-[140px]">
                        {maskPersonName(p.firstName, p.lastName, projection)}
                      </span>
                      {projection ? (
                        <span className="text-slate-500">Saisie masquée en projection</span>
                      ) : (
                        <form
                          className="flex gap-2"
                          onSubmit={(e) => {
                            e.preventDefault();
                            const fd = new FormData(e.currentTarget);
                            startTransition(async () => {
                              const res = await trainerSetAttendanceAction(fd);
                              if (!res.ok) alert(res.error);
                            });
                          }}
                        >
                          <input type="hidden" name="missionId" value={mission.id} />
                          <input type="hidden" name="sheetId" value={sheet.id} />
                          <input type="hidden" name="participantId" value={p.id} />
                          <select
                            name="status"
                            defaultValue={row?.status === 'a_renseigner' ? '' : row?.status ?? ''}
                            className="rounded-lg border border-slate-200 px-2 py-1"
                            required
                          >
                            <option value="" disabled>
                              Non renseigné
                            </option>
                            <option value="present">Présent</option>
                            <option value="absent">Absent</option>
                            <option value="partiel">Partiel</option>
                          </select>
                          <button
                            type="submit"
                            disabled={pending}
                            className="rounded-lg border border-slate-200 px-2 py-1"
                          >
                            Enregistrer
                          </button>
                        </form>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
