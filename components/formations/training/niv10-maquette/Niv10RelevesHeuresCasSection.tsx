import { CtaVisio } from '@/components/CtaVisio';
import { RevealGroupShell, RevealShell } from '@/components/motion/RevealShell';
import {
  NIV10_RELEVES_HEURES_CAS,
  NIV10_RELEVES_HEURES_MAQUETTE,
} from '@/lib/formation-niv10-releves-heures-cas';
import { OFC_EYEBROW } from '@/lib/ofc-interaction-classes';
import {
  Check,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Clock,
  FileSpreadsheet,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';

const FEATURE_ICONS: Record<(typeof NIV10_RELEVES_HEURES_CAS.features)[number]['id'], LucideIcon> = {
  saisir: Smartphone,
  valider: ClipboardCheck,
  paie: FileSpreadsheet,
};

const STATUT_CLASS = {
  ok: 'bg-[#E8F1FE] text-[#1D4ED8]',
  wait: 'bg-[#F1F5F9] text-[#334155]',
  fix: 'bg-[#FFF7ED] text-[#9A3412]',
} as const;

const CARD_HOVER =
  'rounded-2xl border border-slate-200 bg-white shadow-sm ring-1 ring-slate-50 motion-safe:transition-shadow motion-safe:duration-200 hover:shadow-md';

function RelevesHeuresMaquette() {
  const mock = NIV10_RELEVES_HEURES_MAQUETTE;

  return (
    <figure className="mx-auto w-full max-w-xs">
      <div className="rounded-[1.75rem] bg-[#0B1220] p-1.5 shadow-lg">
        <div
          className="overflow-hidden rounded-3xl bg-[#F8FAFC]"
          role="img"
          aria-label="Maquette illustrative d’une application de relevé d’heures BTP, avec chantier fictif, équipes, heures, statuts de validation et aperçu d’export paie. Exemple pédagogique, données fictives."
        >
          <div className="bg-[#0B1F4F] px-4 pb-4 pt-3 text-white" aria-hidden>
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#BFDBFE]">
              Exemple pédagogique
            </p>
            <p className="mt-2 text-sm font-semibold leading-snug">{mock.chantier}</p>
            <p className="mt-1 text-xs text-[#DBEAFE]">{mock.periode}</p>
          </div>

          <div className="space-y-2 px-3 py-3" aria-hidden>
            <p className="px-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate-500">
              Équipes du jour
            </p>
            <ul className="space-y-2">
              {mock.equipes.map((equipe) => (
                <li
                  key={equipe.nom}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#101936]">{equipe.nom}</p>
                    <p className="text-xs text-slate-600">{equipe.heures} travaillées</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${STATUT_CLASS[equipe.tone]}`}
                  >
                    {equipe.statut}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-slate-200 bg-white px-4 py-3" aria-hidden>
            <p className="text-xs font-semibold text-[#101936]">{mock.exportPreview.title}</p>
            <dl className="mt-2 space-y-1.5">
              {mock.exportPreview.lignes.map((ligne) => (
                <div key={ligne.label} className="flex items-baseline justify-between gap-3 text-xs">
                  <dt className="text-slate-600">{ligne.label}</dt>
                  <dd className="text-right font-medium text-[#101936]">{ligne.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs leading-relaxed text-slate-600">
        {NIV10_RELEVES_HEURES_CAS.mockupCaption}
      </figcaption>
    </figure>
  );
}

/** Cas métier NIV-10 — digitalisation des relevés d’heures chantier (contenu commercial). */
export function Niv10RelevesHeuresCasSection() {
  const c = NIV10_RELEVES_HEURES_CAS;

  return (
    <section
      id="cas-releves-heures-chantier"
      className="scroll-mt-24"
      aria-labelledby="niv10-releves-heures-title"
    >
      <RevealShell>
        <p className={OFC_EYEBROW}>{c.eyebrow}</p>
        <h2 id="niv10-releves-heures-title" className="ofc-type-h2 mt-3 text-[#101936]">
          {c.title}
        </h2>
        <p className="mt-3 max-w-3xl text-base font-medium leading-relaxed text-[#101936] md:text-lg">
          {c.accroche}
        </p>
        <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-slate-600">
          {c.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <p className="mt-4 max-w-3xl rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3 text-sm leading-relaxed text-slate-700">
          {c.pedagogicalLead}
        </p>
      </RevealShell>

      <RevealGroupShell className="mt-8 grid gap-4 md:grid-cols-2" staggerMs={80}>
        <article className={`${CARD_HOVER} p-5 md:p-6`}>
          <h3 className="font-display text-lg font-semibold text-[#101936]">{c.avant.title}</h3>
          <ul className="mt-4 space-y-2.5">
            {c.avant.items.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-slate-700">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>
        <article className={`${CARD_HOVER} border-[#BFDBFE] bg-[#F8FAFC] p-5 md:p-6`}>
          <h3 className="font-display text-lg font-semibold text-[#101936]">{c.apres.title}</h3>
          <ul className="mt-4 space-y-2.5">
            {c.apres.items.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-slate-700">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#377CF3]" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>
      </RevealGroupShell>

      <div className="mt-10 grid items-start gap-8 lg:grid-cols-2 lg:gap-10">
        <RevealShell>
          <RelevesHeuresMaquette />
        </RevealShell>
        <RevealShell delay={80}>
          <h3 className="font-display text-lg font-semibold text-[#101936]">{c.benefitsTitle}</h3>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {c.benefits.map((item) => (
              <li
                key={item}
                className="flex gap-2.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2.5 text-sm leading-relaxed text-slate-700"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#377CF3]" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{c.benefitsNote}</p>
        </RevealShell>
      </div>

      <div className="mt-10">
        <h3 className="font-display text-lg font-semibold text-[#101936]">{c.featuresTitle}</h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 md:text-base">
          {c.featuresLead}
        </p>
        <RevealGroupShell
          className="mt-6 grid gap-4 md:grid-cols-3 [&>[data-reveal]]:h-full"
          staggerMs={70}
        >
          {c.features.map((feature) => {
            const Icon = FEATURE_ICONS[feature.id];
            return (
              <article key={feature.id} className={`${CARD_HOVER} flex h-full flex-col p-5`}>
                <span className="inline-flex rounded-xl bg-[#EFF6FF] p-2.5">
                  <Icon className="h-5 w-5 text-[#377CF3]" aria-hidden />
                </span>
                <h4 className="mt-4 font-display text-base font-semibold text-[#101936]">
                  {feature.title}
                </h4>
                <ul className="mt-3 space-y-2">
                  {feature.items.map((item) => (
                    <li key={item} className="flex gap-2 text-sm leading-relaxed text-slate-600">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#377CF3]"
                        aria-hidden
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </RevealGroupShell>
      </div>

      <div className="mt-10">
        <h3 className="font-display text-lg font-semibold text-[#101936]">{c.processTitle}</h3>
        <ol className="mt-6 flex flex-col lg:flex-row lg:items-stretch">
          {c.processSteps.map((step, index) => (
            <li
              key={step.id}
              className="flex min-w-0 flex-1 flex-col items-stretch lg:flex-row lg:items-center"
            >
              <div className={`${CARD_HOVER} flex min-h-24 flex-1 items-start gap-3 p-3.5`}>
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#377CF3] text-sm font-bold text-white"
                  aria-hidden
                >
                  {index + 1}
                </span>
                <span className="text-sm font-semibold leading-snug text-[#101936]">{step.label}</span>
              </div>
              {index < c.processSteps.length - 1 ? (
                <>
                  <ChevronDown
                    className="mx-auto my-1 h-5 w-5 shrink-0 text-[#377CF3] lg:hidden"
                    aria-hidden
                  />
                  <ChevronRight
                    className="mx-0.5 hidden h-5 w-5 shrink-0 text-[#377CF3] lg:block"
                    aria-hidden
                  />
                </>
              ) : null}
            </li>
          ))}
        </ol>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-600">{c.processNote}</p>
      </div>

      <div className="mt-10 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 md:p-6">
        <div className="flex items-start gap-3">
          <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#377CF3]" aria-hidden />
          <div>
            <h3 className="font-display text-lg font-semibold text-[#101936]">{c.silaeTitle}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 md:text-base">{c.silaeLead}</p>
            <p className="mt-4 text-sm font-semibold text-[#101936]">{c.silaeModesTitle}</p>
            <ul className="mt-2 space-y-2">
              {c.silaeModes.map((mode) => (
                <li key={mode} className="flex gap-2.5 text-sm leading-relaxed text-slate-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#377CF3]" aria-hidden />
                  <span>{mode}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">{c.silaeCaveat}</p>
          </div>
        </div>
      </div>

      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate-600">{c.productionNote}</p>

      <div className="mt-8 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] px-5 py-8 text-center md:px-8">
        <h3 className="font-display text-xl font-semibold text-balance text-[#101936] md:text-2xl">
          {c.ctaTitle}
        </h3>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-700 md:text-base">
          {c.ctaText}
        </p>
        <div className="mt-6 flex justify-center">
          <CtaVisio src={c.ctaSrc} />
        </div>
      </div>
    </section>
  );
}
