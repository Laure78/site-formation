import Link from 'next/link';
import { CheckCircle2, ChevronRight, ShieldCheck } from 'lucide-react';
import { SITE } from '@/lib/site-config';
import { LINKS } from '@/lib/internal-links';
import {
  QUALIOPI_INDICATOR_LABELS,
  type InterventionReadiness,
  SUBCONTRACT_VALIDATION_LABELS,
} from '@/lib/extranet-formateurs/qualiopi-compliance';
import type { CompetencyEvaluationRow, SubcontractorControlRow } from '@/lib/extranet-formateurs/phase3-types';
import { ExtranetRgpdNotice } from '@/components/espace-formateurs/RgpdNotice';

const focusRing =
  'outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#377CF3]';

type Props = {
  readiness: InterventionReadiness;
  evaluations: CompetencyEvaluationRow[];
  subcontractorControl: SubcontractorControlRow | null;
};

export function QualiopiConformiteDashboard({
  readiness,
  evaluations,
  subcontractorControl,
}: Props) {
  const qualiopi = SITE.qualiopi;
  const qualiopiFin =
    qualiopi.fin.slice(8, 10) + '/' + qualiopi.fin.slice(5, 7) + '/' + qualiopi.fin.slice(0, 4);

  const done = readiness.checklist.filter((i) => i.ok).length;
  const total = readiness.checklist.length;
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">Conformité Qualiopi</h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
          Checklist des preuves et démarches liées à la certification Qualiopi d&apos;OFC Création
          d&apos;Entreprise pour vos interventions en sous-traitance — présentiel Île-de-France.
        </p>
      </header>

      <section
        className="rounded-[12px] border border-[#E5E5E5] bg-white p-5 shadow-sm md:p-6"
        aria-labelledby="progression-conformite"
      >
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="progression-conformite" className="text-lg font-bold text-slate-900">
              Progression
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {done} sur {total} points complétés
            </p>
          </div>
          <p className="text-2xl font-bold text-[#377CF3]" aria-hidden>
            {percent}&nbsp;%
          </p>
        </div>
        <div
          className="mt-4 h-2.5 overflow-hidden rounded-full bg-[#F2F2F2]"
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Progression conformité : ${percent} pour cent`}
        >
          <div
            className="h-full rounded-full bg-[#377CF3] transition-[width]"
            style={{ width: `${percent}%` }}
          />
        </div>
      </section>

      <section
        className="rounded-[12px] border border-[#E5E5E5] bg-white p-5 shadow-sm md:p-6"
        aria-labelledby="checklist-conformite"
      >
        <h2 id="checklist-conformite" className="text-lg font-bold text-slate-900">
          Checklist
        </h2>
        <ul className="mt-4 divide-y divide-[#F2F2F2]">
          {readiness.checklist.map((item) => {
            const row = (
              <div className="flex items-start gap-3 py-3.5">
                {item.ok ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#377CF3]" aria-hidden />
                ) : (
                  <span
                    className="mt-0.5 h-5 w-5 shrink-0 rounded-full border-2 border-slate-300"
                    aria-hidden
                  />
                )}
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-slate-900">{item.label}</p>
                  {item.detail ? <p className="mt-0.5 text-sm text-slate-500">{item.detail}</p> : null}
                  {item.indicator ? (
                    <p className="mt-1 text-[11px] font-medium uppercase tracking-wide text-slate-400">
                      Réf. Qualiopi {item.indicator}
                    </p>
                  ) : null}
                </div>
                {item.href && !item.ok ? (
                  <ChevronRight className="mt-0.5 h-5 w-5 shrink-0 text-[#377CF3]" aria-hidden />
                ) : null}
              </div>
            );

            return (
              <li key={item.id}>
                {item.href && !item.ok ? (
                  <Link
                    href={item.href}
                    className={`block rounded-lg hover:bg-[#F2F2F2]/80 ${focusRing}`}
                    aria-label={`${item.label} — aller à l’action`}
                  >
                    {row}
                  </Link>
                ) : (
                  row
                )}
              </li>
            );
          })}
        </ul>

        {readiness.blockers.length > 0 ? (
          <ul className="mt-4 list-disc space-y-1 rounded-[12px] bg-[#F2F2F2] px-5 py-3 text-sm text-slate-800">
            {readiness.blockers.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-sm font-medium text-slate-700">
            Aucun point bloquant pour l&apos;instant.
          </p>
        )}
      </section>

      <div className="rounded-[12px] border border-[#E5E5E5] bg-white p-5 text-sm text-slate-800 shadow-sm">
        <p className="font-semibold text-slate-900">
          Organisme certificateur : {qualiopi.certificateur} — certificat n° {qualiopi.numero}
        </p>
        <p className="mt-1">
          Validité au {qualiopiFin} · Actions de formation.{' '}
          <Link
            href={LINKS.indicateursResultats}
            className={`font-medium text-[#377CF3] hover:underline ${focusRing}`}
          >
            Indicateurs de résultats publiés
          </Link>
        </p>
      </div>

      <section className="space-y-4">
        {Object.values(QUALIOPI_INDICATOR_LABELS).map((ind) => (
          <article
            key={ind.code}
            className="rounded-[12px] border border-[#E5E5E5] bg-white p-5 shadow-sm"
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[#377CF3]" aria-hidden />
              <h3 className="font-semibold text-slate-900">
                Indicateur {ind.code} — {ind.title}
              </h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{ind.summary}</p>
          </article>
        ))}
      </section>

      <section className="rounded-[12px] border border-[#E5E5E5] bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900">Fiche sous-traitance (ind. 27)</h2>
        {subcontractorControl ? (
          <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-slate-500">Statut</dt>
              <dd className="font-medium text-slate-900">
                {SUBCONTRACT_VALIDATION_LABELS[subcontractorControl.validation_status]}
              </dd>
            </div>
            {subcontractorControl.authorized_scope ? (
              <div className="sm:col-span-2">
                <dt className="text-slate-500">Périmètre autorisé</dt>
                <dd className="mt-1 whitespace-pre-wrap text-slate-800">
                  {subcontractorControl.authorized_scope}
                </dd>
              </div>
            ) : null}
            {subcontractorControl.corrective_actions ? (
              <div className="sm:col-span-2 rounded-[12px] bg-[#F2F2F2] px-3 py-2">
                <dt className="text-xs font-semibold uppercase text-slate-700">
                  Actions correctives OFC
                </dt>
                <dd className="mt-1 whitespace-pre-wrap text-sm text-slate-900">
                  {subcontractorControl.corrective_actions}
                </dd>
              </div>
            ) : null}
          </dl>
        ) : (
          <p className="mt-2 text-sm text-slate-600">
            Aucune fiche enregistrée pour l&apos;instant. L&apos;équipe OFC la constitue lors de
            l&apos;onboarding.
          </p>
        )}
      </section>

      <section className="rounded-[12px] border border-[#E5E5E5] bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900">Synthèse compétences (ind. 21)</h2>
        {evaluations.length === 0 ? (
          <p className="mt-2 text-sm text-slate-600">Aucune évaluation enregistrée pour le moment.</p>
        ) : (
          <p className="mt-2 text-sm text-slate-600">
            Dernière évaluation :{' '}
            {new Date(evaluations[0].evaluated_at).toLocaleDateString('fr-FR')} (
            {evaluations.length} au total).
          </p>
        )}
      </section>

      <ExtranetRgpdNotice />
    </div>
  );
}
