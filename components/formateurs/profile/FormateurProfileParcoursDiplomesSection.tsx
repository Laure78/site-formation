import { Award } from 'lucide-react';
import { ExternalLinkAnchor } from '@/components/ExternalLink';
import { FormateurProfileSectionHeading } from '@/components/formateurs/profile/FormateurProfileSectionHeading';
import {
  FORMATEUR_PROFILE_TIMELINE_DOT,
  FORMATEUR_PROFILE_TIMELINE_ITEM,
} from '@/components/formateurs/profile/formateur-profile-section-styles';
import type {
  FormateurProfileDiplomeSpec,
  FormateurProfileParcoursStepSpec,
} from '@/lib/formateurs/formateur-profile-page-spec';
import { OFC_LINK, OFC_TYPE_H2 } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER, ofcSectionClasses } from '@/lib/ofc-section-classes';

type Props = {
  sectionId: string;
  parcoursHeadingId: string;
  parcoursTitle: string;
  steps: readonly FormateurProfileParcoursStepSpec[];
  asideNote?: string;
  diplomes?: {
    headingId: string;
    title: string;
    items: readonly FormateurProfileDiplomeSpec[];
  };
};

export function FormateurProfileParcoursDiplomesSection({
  sectionId,
  parcoursHeadingId,
  parcoursTitle,
  steps,
  asideNote,
  diplomes,
}: Props) {
  if (steps.length === 0 && (!diplomes || diplomes.items.length === 0)) {
    return null;
  }

  const hasDiplomes = Boolean(diplomes && diplomes.items.length > 0);

  return (
    <section
      id={sectionId}
      className={`${ofcSectionClasses({ tone: 'muted', size: 'compact' })} scroll-mt-[calc(var(--site-header-height,4rem)+0.5rem)]`}
      aria-labelledby={parcoursHeadingId}
    >
      <div className={`${OFC_SECTION_INNER} max-w-6xl`}>
        <div className={`grid gap-10 ${hasDiplomes ? 'lg:grid-cols-2 lg:gap-12' : ''}`}>
          {steps.length > 0 ? (
            <div>
              <FormateurProfileSectionHeading id={parcoursHeadingId}>
                {parcoursTitle}
              </FormateurProfileSectionHeading>
              <ol className="mt-8 space-y-0">
                {steps.map((step) => (
                  <li
                    key={`${step.org ?? ''}-${step.titre}-${step.periode ?? ''}`}
                    className={FORMATEUR_PROFILE_TIMELINE_ITEM}
                  >
                    <span className={FORMATEUR_PROFILE_TIMELINE_DOT} aria-hidden />
                    {step.periode ? (
                      <p className="text-xs font-bold uppercase tracking-wide text-[#377CF3]">
                        {step.periode}
                      </p>
                    ) : null}
                    {step.org ? (
                      <h3 className="mt-1 font-display text-base font-bold text-[#101936]">
                        {step.org}
                      </h3>
                    ) : null}
                    <p
                      className={`font-display text-base font-bold text-[#101936] ${step.org ? 'mt-0.5 text-sm font-semibold text-slate-700' : 'mt-1'}`}
                    >
                      {step.titre}
                    </p>
                    {step.intro ? (
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.intro}</p>
                    ) : null}
                    {step.bullets?.length ? (
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
                        {step.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    ) : null}
                    {step.detail ? (
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.detail}</p>
                    ) : null}
                  </li>
                ))}
              </ol>
              {asideNote ? (
                <aside className="mt-6 rounded-2xl border border-[#377CF3]/20 bg-[#EAF3FF] px-4 py-3.5">
                  <p className="flex gap-2 text-sm leading-relaxed text-[#081A3D]">
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#377CF3]" aria-hidden />
                    <span>{asideNote}</span>
                  </p>
                </aside>
              ) : null}
            </div>
          ) : null}

          {hasDiplomes && diplomes ? (
            <div>
              <h2 id={diplomes.headingId} className={OFC_TYPE_H2}>
                {diplomes.title}
              </h2>
              <ul className="mt-8 space-y-3">
                {diplomes.items.map((item) => (
                  <li
                    key={item.key}
                    className="rounded-2xl border border-[#DAE3F0] bg-white px-4 py-3.5 shadow-sm"
                  >
                    {item.annee ? (
                      <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#377CF3]">
                        {item.annee}
                      </p>
                    ) : null}
                    {item.kind === 'en-cours' ? (
                      <p className="text-xs font-bold uppercase tracking-wide text-amber-700">
                        En cours de préparation
                      </p>
                    ) : null}
                    <h3 className="mt-1 font-display text-sm font-bold text-[#101936]">
                      {item.label}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
                    {item.points?.length ? (
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
                        {item.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    ) : null}
                    {item.href ? (
                      <p className="mt-2">
                        <ExternalLinkAnchor
                          href={item.href}
                          className={`${OFC_LINK} text-sm font-semibold`}
                        >
                          En savoir plus
                        </ExternalLinkAnchor>
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
