'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ClipboardCheck, Send } from 'lucide-react';
import { submitDiagnosticAction } from '@/app/actions/diagnostic-ia-btp';
import { DiagnosticResult } from '@/components/diagnostic/DiagnosticResult';
import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import {
  COMPANY_SIZE_OPTIONS,
  CONSTRUCTYS_OPTIONS,
  DATA_USAGE_OPTIONS,
  DIAGNOSTIC_ROLES,
  DIAGNOSTIC_TOTAL_STEPS,
  FREQUENCY_OPTIONS,
  MATURITY_OPTIONS,
  MAX_TASK_SELECTIONS,
  ORGANISATION_OPTIONS,
  TIME_WEEKLY_OPTIONS,
  sortCategoriesForRole,
  sortTasksInCategory,
} from '@/lib/diagnostic-ia-btp/config';
import {
  trackDiagnosticCompleted,
  trackDiagnosticRoleSelected,
  trackDiagnosticStarted,
  trackDiagnosticTaskSelected,
} from '@/lib/diagnostic-ia-btp/analytics';
import { computeDiagnosticResult } from '@/lib/diagnostic-ia-btp/scoring';
import type { DiagnosticAnswers, DiagnosticTaskId } from '@/lib/diagnostic-ia-btp/types';
import { formatNoteSatisfactionAffichageComplet } from '@/lib/data/indicateurs-resultats';
import { LINKS } from '@/lib/internal-links';
import { PUBLIC_HERO_H1 } from '@/lib/public-hero-frame';

const ROLE_GROUPS: readonly { id: string; label: string; roleIds: readonly string[] }[] = [
  { id: 'direction', label: 'Direction', roleIds: ['dirigeant', 'artisan_tpe'] },
  {
    id: 'chantier',
    label: 'Chantier et travaux',
    roleIds: ['conducteur_travaux', 'chef_chantier', 'assistant_travaux'],
  },
  {
    id: 'etudes',
    label: 'Études et maîtrise d’œuvre',
    roleIds: ['etudes_prix', 'moe_moex_opc'],
  },
  {
    id: 'commercial',
    label: 'Affaires et commercial',
    roleIds: ['charge_affaires', 'resp_commercial'],
  },
  {
    id: 'support',
    label: 'Support et organisation',
    roleIds: ['assistant_admin', 'resp_admin_fin', 'referent_ia'],
  },
  { id: 'autre', label: 'Autre', roleIds: ['autre'] },
];

const STEP_QUESTIONS = [
  { key: 'role', label: 'Quel est votre rôle principal dans l\'entreprise ?' },
  { key: 'tasks', label: 'Sur quelles tâches perdez-vous le plus de temps chaque semaine ?' },
  { key: 'timeWeekly', label: 'Combien de temps consacrez-vous environ à ces tâches chaque semaine ?' },
  { key: 'frequency', label: 'À quelle fréquence réalisez-vous ces tâches ?' },
  { key: 'maturity', label: 'Où en êtes-vous aujourd\'hui avec l\'IA ?' },
  {
    key: 'organisation',
    label: 'Comment vos documents et informations sont-ils organisés aujourd\'hui ?',
  },
  { key: 'dataUsage', label: 'Utilisez-vous déjà l\'IA avec des documents de votre entreprise ?' },
  { key: 'companySize', label: 'Combien de personnes travaillent dans votre entreprise ?' },
  { key: 'constructys', label: 'Votre entreprise relève-t-elle de Constructys ?' },
] as const;

type StepKey = (typeof STEP_QUESTIONS)[number]['key'];

function isStepValid(step: number, answers: DiagnosticAnswers): boolean {
  switch (step) {
    case 0:
      return Boolean(answers.role);
    case 1:
      return Boolean(answers.tasks?.length);
    case 2:
      return Boolean(answers.timeWeekly);
    case 3:
      return Boolean(answers.frequency);
    case 4:
      return answers.maturity !== undefined;
    case 5:
      return Boolean(answers.organisation);
    case 6:
      return Boolean(answers.dataUsage);
    case 7:
      return Boolean(answers.companySize);
    case 8:
      return Boolean(answers.constructys);
    default:
      return true;
  }
}

export function DiagnosticIABTPWizard({ embedded = false }: { embedded?: boolean }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<DiagnosticAnswers>({ tasks: [] });
  const [phase, setPhase] = useState<'questions' | 'results' | 'submitted'>('questions');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const result = useMemo(() => computeDiagnosticResult(answers), [answers]);

  useEffect(() => {
    trackDiagnosticStarted();
  }, []);

  const progressPct = phase === 'questions' ? ((step + 1) / DIAGNOSTIC_TOTAL_STEPS) * 100 : 100;
  const canContinue = isStepValid(step, answers);

  const goNext = () => {
    if (!canContinue) return;
    if (step === 0 && answers.role) trackDiagnosticRoleSelected(answers.role);
    if (step === 1 && answers.tasks?.length) trackDiagnosticTaskSelected(answers.tasks.length);

    if (step >= DIAGNOSTIC_TOTAL_STEPS - 1) {
      if (result) {
        trackDiagnosticCompleted(result.training.code);
        setPhase('results');
      }
      return;
    }
    setStep((s) => s + 1);
  };

  const goBack = () => {
    if (phase === 'results') {
      setPhase('questions');
      setStep(DIAGNOSTIC_TOTAL_STEPS - 1);
      return;
    }
    setStep((s) => Math.max(0, s - 1));
  };

  const toggleTask = (taskId: DiagnosticTaskId) => {
    setAnswers((prev) => {
      const current = prev.tasks ?? [];
      if (current.includes(taskId)) {
        return { ...prev, tasks: current.filter((t) => t !== taskId) };
      }
      if (current.length >= MAX_TASK_SELECTIONS) return prev;
      return { ...prev, tasks: [...current, taskId] };
    });
  };

  const handleLeadSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const rgpd = (e.currentTarget.elements.namedItem('rgpd') as HTMLInputElement | null)?.checked;
    if (!rgpd) {
      setError('Veuillez accepter la politique de confidentialité pour continuer.');
      return;
    }
    if (!result) return;

    setSubmitting(true);
    const fd = new FormData(e.currentTarget);
    const submitResult = await submitDiagnosticAction({
      prenom: (fd.get('prenom') as string)?.trim() || '',
      entreprise: (fd.get('entreprise') as string)?.trim() || undefined,
      email: (fd.get('email') as string)?.trim() || '',
      telephone: (fd.get('telephone') as string)?.trim() || undefined,
      answers,
      result,
    });
    setSubmitting(false);

    if (submitResult.ok) {
      setPhase('submitted');
    } else {
      setError(submitResult.error ?? 'Une erreur est survenue.');
    }
  };

  const inputClass =
    'w-full rounded-xl border border-slate-200 px-4 py-3 text-base focus:border-[#377CF3] focus:outline-none focus:ring-1 focus:ring-[#377CF3]';
  const labelClass = 'block text-sm font-medium text-slate-700';
  const optionLabelClass = (selected: boolean) =>
    [
      'flex min-h-12 w-full cursor-pointer items-center justify-between rounded-xl border-2 px-4 py-3.5 text-left text-sm font-medium transition-colors sm:px-5 sm:py-4 sm:text-base',
      'has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#377CF3]',
      selected
        ? 'border-[#377CF3] bg-[#EFF6FF] text-slate-900'
        : 'border-slate-200 text-slate-800 hover:border-[#377CF3]/60 hover:bg-[#EFF6FF]/50',
    ].join(' ');

  const renderRadioOptions = <T extends string | number>(
    name: string,
    options: readonly { id: T; label: string }[],
    selected: T | undefined,
    onSelect: (id: T) => void,
    grid = false,
  ) => (
    <div className={grid ? 'grid gap-3 sm:grid-cols-2' : 'grid gap-3'}>
      {options.map((opt) => {
        const isSelected = selected === opt.id;
        return (
          <label key={String(opt.id)} className={optionLabelClass(isSelected)}>
            <span className="flex min-w-0 items-center gap-3">
              <input
                type="radio"
                name={name}
                value={String(opt.id)}
                checked={isSelected}
                onChange={() => onSelect(opt.id)}
                className="h-4 w-4 shrink-0 accent-[#377CF3]"
              />
              <span>{opt.label}</span>
            </span>
            {isSelected ? <ClipboardCheck size={18} className="text-[#377CF3]" aria-hidden /> : null}
          </label>
        );
      })}
    </div>
  );

  const renderStepContent = (key: StepKey) => {
    switch (key) {
      case 'role':
        return (
          <div className="space-y-5">
            {ROLE_GROUPS.map((group) => {
              const options = DIAGNOSTIC_ROLES.filter((role) => group.roleIds.includes(role.id));
              return (
                <fieldset key={group.id} className="min-w-0">
                  <legend className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {group.label}
                  </legend>
                  {renderRadioOptions(
                    'diagnostic-role',
                    options,
                    answers.role,
                    (id) => setAnswers((p) => ({ ...p, role: id })),
                    true,
                  )}
                </fieldset>
              );
            })}
          </div>
        );

      case 'tasks': {
        const categories = sortCategoriesForRole(answers.role);
        const selectedCount = answers.tasks?.length ?? 0;
        return (
          <fieldset className="space-y-4">
            <legend className="sr-only">Tâches chronophages</legend>
            <p className="text-sm text-slate-600">
              Sélectionnez jusqu&apos;à {MAX_TASK_SELECTIONS} tâches ({selectedCount}/{MAX_TASK_SELECTIONS}).
            </p>
            {categories.map((category) => (
              <div key={category.id} className="overflow-hidden rounded-xl border border-slate-200">
                <p className="bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800">{category.label}</p>
                <div className="divide-y divide-slate-100">
                  {sortTasksInCategory(category, answers.role).map((task) => {
                    const selected = answers.tasks?.includes(task.id) ?? false;
                    const disabled = !selected && selectedCount >= MAX_TASK_SELECTIONS;
                    return (
                      <label
                        key={task.id}
                        className={`flex min-h-12 w-full items-center gap-3 px-4 py-3 text-left text-sm transition ${
                          selected ? 'bg-[#EFF6FF]' : 'bg-white hover:bg-slate-50'
                        } ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'} has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-[-2px] has-[:focus-visible]:outline-[#377CF3]`}
                      >
                        <input
                          type="checkbox"
                          checked={selected}
                          disabled={disabled}
                          onChange={() => toggleTask(task.id)}
                          className="h-5 w-5 shrink-0 rounded border-slate-300 text-[#377CF3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
                        />
                        <span>{task.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}
          </fieldset>
        );
      }

      case 'timeWeekly':
        return (
          <fieldset>
            <legend className="sr-only">{STEP_QUESTIONS[2].label}</legend>
            {renderRadioOptions(
              'diagnostic-time',
              TIME_WEEKLY_OPTIONS,
              answers.timeWeekly,
              (id) => setAnswers((p) => ({ ...p, timeWeekly: id })),
            )}
          </fieldset>
        );

      case 'frequency':
        return (
          <fieldset>
            <legend className="sr-only">{STEP_QUESTIONS[3].label}</legend>
            {renderRadioOptions(
              'diagnostic-frequency',
              FREQUENCY_OPTIONS,
              answers.frequency,
              (id) => setAnswers((p) => ({ ...p, frequency: id })),
            )}
          </fieldset>
        );

      case 'maturity':
        return (
          <fieldset>
            <legend className="sr-only">{STEP_QUESTIONS[4].label}</legend>
            {renderRadioOptions(
              'diagnostic-maturity',
              MATURITY_OPTIONS,
              answers.maturity,
              (id) => setAnswers((p) => ({ ...p, maturity: id })),
              true,
            )}
          </fieldset>
        );

      case 'organisation':
        return (
          <fieldset>
            <legend className="sr-only">{STEP_QUESTIONS[5].label}</legend>
            {renderRadioOptions(
              'diagnostic-organisation',
              ORGANISATION_OPTIONS,
              answers.organisation,
              (id) => setAnswers((p) => ({ ...p, organisation: id })),
            )}
          </fieldset>
        );

      case 'dataUsage':
        return (
          <fieldset>
            <legend className="sr-only">{STEP_QUESTIONS[6].label}</legend>
            {renderRadioOptions(
              'diagnostic-data-usage',
              DATA_USAGE_OPTIONS,
              answers.dataUsage,
              (id) => setAnswers((p) => ({ ...p, dataUsage: id })),
            )}
          </fieldset>
        );

      case 'companySize':
        return (
          <fieldset>
            <legend className="sr-only">{STEP_QUESTIONS[7].label}</legend>
            {renderRadioOptions(
              'diagnostic-company-size',
              COMPANY_SIZE_OPTIONS,
              answers.companySize,
              (id) => setAnswers((p) => ({ ...p, companySize: id })),
            )}
          </fieldset>
        );

      case 'constructys':
        return (
          <fieldset>
            <legend className="sr-only">{STEP_QUESTIONS[8].label}</legend>
            {renderRadioOptions(
              'diagnostic-constructys',
              CONSTRUCTYS_OPTIONS,
              answers.constructys,
              (id) => setAnswers((p) => ({ ...p, constructys: id })),
            )}
          </fieldset>
        );

      default:
        return null;
    }
  };

  const leadForm = (
    <form onSubmit={handleLeadSubmit} className="space-y-4">
      <div>
        <h3 className="font-display text-lg font-bold text-slate-900">Recevoir mon diagnostic complet</h3>
        <p className="mt-1 text-sm text-slate-600">
          Optionnel — recevez une copie de cette synthèse par e-mail. Les données servent à cet envoi
          et, si vous le souhaitez, à un recontact sur vos usages IA. Aucune case n’est précochée.
        </p>
        {phase === 'submitted' ? (
          <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-800" role="status">
            Merci — votre diagnostic est enregistré. Vous pouvez conserver cette synthèse à l&apos;écran.
          </p>
        ) : null}
      </div>
      {error ? (
        <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">
          {error}
        </div>
      ) : null}
      <div>
        <label htmlFor="diag-prenom" className={labelClass}>
          Prénom *
        </label>
        <input id="diag-prenom" name="prenom" type="text" required autoComplete="given-name" className={inputClass} />
      </div>
      <div>
        <label htmlFor="diag-entreprise" className={labelClass}>
          Entreprise *
        </label>
        <input
          id="diag-entreprise"
          name="entreprise"
          type="text"
          required
          autoComplete="organization"
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="diag-email" className={labelClass}>
          Email professionnel *
        </label>
        <input id="diag-email" name="email" type="email" required autoComplete="email" className={inputClass} />
      </div>
      <div>
        <label htmlFor="diag-telephone" className={labelClass}>
          Téléphone <span className="font-normal text-slate-500">(facultatif)</span>
        </label>
        <input id="diag-telephone" name="telephone" type="tel" autoComplete="tel" className={inputClass} />
      </div>
      <div className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4">
        <input
          id="diag-rgpd"
          name="rgpd"
          type="checkbox"
          required
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-[#377CF3] focus:ring-[#377CF3]"
        />
        <label htmlFor="diag-rgpd" className="text-sm leading-relaxed text-slate-600">
          J&apos;accepte que mes données soient traitées pour recevoir mon diagnostic et être recontacté(e).{' '}
          <Link href={LINKS.politiqueConfidentialite} className="font-medium text-[#377CF3] underline underline-offset-2">
            Politique de confidentialité
          </Link>
          . *
        </label>
      </div>
      {phase !== 'submitted' ? (
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#377CF3] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#2d66d6] disabled:opacity-70 sm:w-auto"
        >
          {submitting ? 'Envoi…' : (
            <>
              <Send size={18} aria-hidden />
              Recevoir mon diagnostic complet
            </>
          )}
        </button>
      ) : null}
    </form>
  );

  return (
    <div className={embedded ? 'py-2 md:py-4' : 'py-8 md:py-12'}>
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#377CF3]">
          Diagnostic IA BTP gratuit
        </p>
        {embedded ? (
          <h1 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-[#21252C] sm:text-4xl">
            {phase === 'questions'
              ? 'Un diagnostic IA BTP. Des tâches prioritaires à identifier.'
              : 'Votre diagnostic IA BTP. Des pistes concrètes pour votre entreprise.'}
          </h1>
        ) : (
          <h1 className={PUBLIC_HERO_H1}>
            {phase === 'questions' ? (
              <PublicHeroTitleText title="Un diagnostic IA BTP. Des tâches prioritaires à identifier." />
            ) : (
              <PublicHeroTitleText title="Votre diagnostic IA BTP. Des pistes concrètes pour votre entreprise." />
            )}
          </h1>
        )}
        {phase === 'questions' ? (
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 md:text-base">
            Neuf questions pour identifier les tâches à fort potentiel : devis, DCE, chantier,
            administratif et appels d&apos;offres. Résultat immédiat, sans e-mail obligatoire.
          </p>
        ) : null}
      </div>

      {phase === 'questions' ? (
        <p className="mt-4 text-center text-xs font-medium text-slate-600 sm:text-sm">
          Gratuit · sans engagement ·{' '}
          <strong className="text-slate-900">{formatNoteSatisfactionAffichageComplet()}</strong>
        </p>
      ) : null}

      <div className="mt-8 overflow-hidden rounded-2xl border-2 border-slate-200 bg-white shadow-sm">
        {phase === 'questions' ? (
          <>
            <div className="border-b border-slate-100 px-4 py-3 md:px-6">
              <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-500">
                <span>
                  Question {step + 1} sur {DIAGNOSTIC_TOTAL_STEPS}
                </span>
                <span>{Math.round(progressPct)} %</span>
              </div>
              <div
                className="h-2 overflow-hidden rounded-full bg-slate-100"
                role="progressbar"
                aria-valuemin={1}
                aria-valuemax={DIAGNOSTIC_TOTAL_STEPS}
                aria-valuenow={step + 1}
                aria-label={`Question ${step + 1} sur ${DIAGNOSTIC_TOTAL_STEPS}`}
              >
                <div
                  className="h-full rounded-full bg-[#377CF3] transition-[width] duration-300 motion-reduce:transition-none"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
            <div className="p-4 md:p-8">
              <h2 className="font-display text-lg font-bold text-slate-900 md:text-xl" id="diagnostic-step-title">
                {STEP_QUESTIONS[step]?.label}
              </h2>
              <div className="mt-5" aria-labelledby="diagnostic-step-title">
                {renderStepContent(STEP_QUESTIONS[step]?.key)}
              </div>
              <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={goBack}
                  disabled={step === 0}
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-300 px-4 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  <ChevronLeft size={18} aria-hidden />
                  Précédent
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  disabled={!canContinue}
                  className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#377CF3] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#2d66d6] disabled:cursor-not-allowed disabled:opacity-50 sm:ml-auto"
                >
                  {step >= DIAGNOSTIC_TOTAL_STEPS - 1 ? 'Voir mon diagnostic' : 'Continuer'}
                  <ChevronRight size={18} aria-hidden />
                </button>
              </div>
            </div>
          </>
        ) : result ? (
          <div className="p-4 md:p-8">
            <DiagnosticResult
              result={result}
              showLeadForm
              leadForm={leadForm}
            />
            <div className="mt-6 flex flex-wrap gap-4 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={goBack}
                className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-slate-600 hover:text-[#377CF3]"
              >
                <ChevronLeft size={16} aria-hidden />
                Modifier mes réponses
              </button>
              <button
                type="button"
                onClick={() => {
                  setAnswers({ tasks: [] });
                  setStep(0);
                  setPhase('questions');
                  setError(null);
                }}
                className="inline-flex min-h-11 items-center text-sm font-medium text-slate-600 hover:text-[#377CF3]"
              >
                Recommencer le diagnostic
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
