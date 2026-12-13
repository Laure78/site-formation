import type { FormateurProfile } from '@/lib/formateurs';
import { FormateurProfileSectionHeading } from '@/components/formateurs/profile/FormateurProfileSectionHeading';
import {
  FORMATEUR_PROFILE_TIMELINE_DOT,
  FORMATEUR_PROFILE_TIMELINE_ITEM,
} from '@/components/formateurs/profile/formateur-profile-section-styles';
import { OFC_TYPE_BODY } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER, ofcSectionClasses } from '@/lib/ofc-section-classes';

type Props = {
  headingId: string;
  title: string;
  formateur: FormateurProfile;
  tone?: 'white' | 'muted';
  /** Synthèse éditoriale (section « Qui est »). */
  narrativeParagraphs?: readonly string[];
  pedagogyItems?: readonly string[];
  draftNotice?: string;
};

export function FormateurProfileExperienceSection({
  headingId,
  title,
  formateur,
  tone = 'muted',
  narrativeParagraphs = [],
  pedagogyItems = [],
  draftNotice,
}: Props) {
  const experiences = formateur.experiences ?? [];
  const hasFormationsPro =
    formateur.formationsProfessionnelles && formateur.formationsProfessionnelles.length > 0;
  const hasNarrative = narrativeParagraphs.some((p) => p.trim().length > 0);

  if (!hasNarrative && experiences.length === 0 && !hasFormationsPro && pedagogyItems.length === 0) {
    return null;
  }

  return (
    <section
      className={ofcSectionClasses({ tone, size: 'compact' })}
      aria-labelledby={headingId}
    >
      <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
        <FormateurProfileSectionHeading id={headingId}>{title}</FormateurProfileSectionHeading>

        {narrativeParagraphs.map((paragraph) =>
          paragraph.trim() ? (
            <p key={paragraph.slice(0, 56)} className={`${OFC_TYPE_BODY} mt-4 text-ofc-ink-muted`}>
              {paragraph}
            </p>
          ) : null,
        )}

        {experiences.length > 0 ? (
          <ol className="relative mt-8 space-y-8 border-slate-200 pl-0">
            {experiences.map((step) => (
              <li key={step.titre} className={FORMATEUR_PROFILE_TIMELINE_ITEM}>
                <span className={FORMATEUR_PROFILE_TIMELINE_DOT} aria-hidden />
                <h3 className="font-display text-lg font-bold text-[#101936]">
                  {step.periode ? `${step.titre} — ${step.periode}` : step.titre}
                </h3>
                {step.detail ? (
                  <p className="mt-2 text-base leading-relaxed text-slate-600">{step.detail}</p>
                ) : null}
              </li>
            ))}
          </ol>
        ) : null}

        {pedagogyItems.length > 0 ? (
          <div className="mt-8">
            <h3 className="font-display text-lg font-bold text-[#101936]">Approche pédagogique</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-base text-slate-600">
              {pedagogyItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ) : null}

        {draftNotice ? <p className="mt-4 text-sm text-slate-600">{draftNotice}</p> : null}

        {hasFormationsPro ? (
          <div className="mt-8 rounded-2xl border border-[#DAE3F0] bg-[#F5F9FF] px-4 py-3.5 shadow-sm">
            <p className="text-sm font-semibold text-[#101936]">Formation professionnelle</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
              {formateur.formationsProfessionnelles!.map((label) => (
                <li key={label}>{label}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}