import { ApprenantShell } from '@/components/espace-apprenant/ApprenantShell';
import { requireLearnerContext } from '@/lib/espace-apprenant-context';
import { QUESTIONNAIRE_POSITIONNEMENT_LABEL, QUESTIONNAIRE_POSITIONNEMENT_URL } from '@/lib/questionnaire-positionnement';
import { QUESTIONNAIRE_SATISFACTION_LABEL, QUESTIONNAIRE_SATISFACTION_URL } from '@/lib/questionnaire-satisfaction';
import { ExternalLinkAnchor } from '@/components/ExternalLink';

export default async function ApprenantEvaluationsPage() {
  const ctx = await requireLearnerContext('/espace-apprenant/evaluations');
  return (
    <ApprenantShell
      firstName={ctx.firstName}
      email={ctx.user.email}
      courses={ctx.formations.map((f) => ({ slug: f.slug, title: f.title })).filter((c) => c.slug)}
    >
      <div className="mx-auto max-w-3xl space-y-4">
        <h1 className="font-display text-xl font-bold text-slate-900">Mes évaluations</h1>
        <p className="text-sm text-slate-600">
          Une consultation de support ne valide pas une compétence. Les questionnaires restent à
          compléter séparément.
        </p>
        <ul className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 text-sm">
          <li>
            <ExternalLinkAnchor href={QUESTIONNAIRE_POSITIONNEMENT_URL} className="font-medium text-[#377CF3]">
              {QUESTIONNAIRE_POSITIONNEMENT_LABEL}
            </ExternalLinkAnchor>
          </li>
          <li>
            <ExternalLinkAnchor href={QUESTIONNAIRE_SATISFACTION_URL} className="font-medium text-[#377CF3]">
              {QUESTIONNAIRE_SATISFACTION_LABEL}
            </ExternalLinkAnchor>
          </li>
        </ul>
      </div>
    </ApprenantShell>
  );
}
