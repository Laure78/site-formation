import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { ArrowRight, Check, ChevronRight, DoorOpen, Route, Zap } from 'lucide-react';
import { CopyPromptButton } from '@/components/CopyPromptButton';
import {
  ACCUEIL_MAQUETTE_ICON_STROKE,
} from '@/components/landing/accueil/accueil-maquette-icons';
import { TutoContentBlock, TutoDownloadButton } from '@/components/ressources/tuto-pedagogy-sections';
import {
  DOE_LOT_CARD_TITLES,
  DOE_PIECE_HIGHLIGHTS,
  DOE_SIDEBAR_NAV,
  DOE_WORKFLOW_STEPS,
} from '@/lib/doe-ressource-landing-content';
import type { TutoLotsExamples, TutoSkillBundle, TutoStep } from '@/lib/tutos/types';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';

const LOT_ICONS: Record<(typeof DOE_LOT_CARD_TITLES)[number], LucideIcon> = {
  Menuiserie: DoorOpen,
  Électricité: Zap,
  'VRD / aménagement': Route,
};

const BTN_SECONDARY =
  'inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#0755E8] bg-white px-5 py-2.5 text-sm font-semibold text-[#0755E8] motion-safe:transition-[transform,background-color] motion-safe:duration-200 motion-safe:hover:-translate-y-px motion-safe:hover:bg-[#F5F9FF] motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0755E8] sm:w-auto';

const ANTHROPIC_SKILLS_DOCS_URL =
  'https://support.claude.com/en/articles/12512198-how-to-create-custom-skills';

export function DoeWorkflowStrip() {
  return (
    <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5" aria-label="Chaîne de production du DOE">
      {DOE_WORKFLOW_STEPS.map((step, idx) => (
        <li
          key={step.label}
          className="relative flex flex-col rounded-xl border border-[#DAE3F0] bg-white p-4 shadow-sm"
        >
          <span className="font-display text-[0.65rem] font-bold uppercase tracking-[0.14em] text-[#0755E8]">
            {idx + 1}
          </span>
          <p className="mt-1 font-display text-sm font-bold text-[#081A3D]">{step.label}</p>
          <p className="mt-1 text-xs leading-relaxed text-ofc-ink-muted">{step.detail}</p>
        </li>
      ))}
    </ol>
  );
}

export function DoeLotCards({ lots }: { lots: TutoLotsExamples }) {
  const filtered = lots.lots.filter((lot) =>
    (DOE_LOT_CARD_TITLES as readonly string[]).includes(lot.title),
  );

  return (
    <ul className="mt-6 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {filtered.map((lot) => {
        const Icon = LOT_ICONS[lot.title as (typeof DOE_LOT_CARD_TITLES)[number]] ?? DoorOpen;
        return (
          <li key={lot.title} className="h-full">
            <article className="flex h-full flex-col rounded-xl border border-[#DAE3F0] bg-white p-5 shadow-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#0755E8]">
                <Icon className="h-5 w-5" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
              </span>
              <h3 className="mt-3 font-display text-base font-bold text-[#081A3D]">{lot.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-ofc-ink-muted">{lot.body}</p>
            </article>
          </li>
        );
      })}
    </ul>
  );
}

export function DoeMaquetteStep({ step }: { step: TutoStep }) {
  return (
    <article
      id={`etape-${step.number}`}
      className="mt-10 scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)] first:mt-0"
    >
      <div className="overflow-hidden rounded-2xl border border-[#DAE3F0] bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-[#DAE3F0] bg-[#F5F9FF] p-5 sm:flex-row sm:items-center sm:gap-6 md:p-6">
          <div
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#0755E8] font-display text-2xl font-extrabold text-white"
            aria-hidden
          >
            {step.number}
          </div>
          <div className="min-w-0">
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-[#0755E8]">{step.eyebrow}</p>
            <h3 className="mt-1 font-display text-lg font-extrabold text-[#081A3D] md:text-xl">{step.title}</h3>
          </div>
        </div>
        <div className="p-5 md:p-6">
          {step.intro ? (
            <p className="text-sm leading-relaxed text-ofc-ink-muted md:text-[0.9375rem]">{step.intro}</p>
          ) : null}
          {step.blocks.map((b, idx) => (
            <TutoContentBlock key={idx} block={b} />
          ))}
        </div>
      </div>
    </article>
  );
}

export function DoePromptPanel({
  id,
  title,
  description,
  promptText,
  txtHref,
  txtFileName,
}: {
  id: string;
  title: string;
  description: string;
  promptText: string;
  txtHref: string;
  txtFileName: string;
}) {
  return (
    <div className="mx-auto max-w-3xl">
      <h2 id={id} className="font-display text-xl font-extrabold text-[#081A3D] md:text-2xl">
        {title}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-ofc-ink-muted">{description}</p>
      <div className="mt-5 overflow-hidden rounded-2xl border border-[#DAE3F0] bg-[#071B42] shadow-sm">
        <div className="flex flex-col gap-3 border-b border-white/10 bg-[#081A3D] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/80">Prompt à copier</p>
          <CopyPromptButton text={promptText} label="Copier le prompt" className="!border-white/20 !bg-white/10 !text-white hover:!bg-white/20" />
        </div>
        <pre className="max-h-[28rem] overflow-y-auto whitespace-pre-wrap break-words px-4 py-5 font-mono text-[0.8rem] leading-relaxed text-white/95 sm:px-5 sm:text-[0.85rem]">
          {promptText}
        </pre>
      </div>
      <a href={txtHref} download={txtFileName} className={`${BTN_SECONDARY} mt-4`}>
        Télécharger le fichier .txt
      </a>
    </div>
  );
}

export function DoeSkillBundleMaquette({ bundle }: { bundle: TutoSkillBundle }) {
  return (
    <div className="mx-auto max-w-3xl">
      <h2
        id={bundle.sectionId}
        className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)] font-display text-xl font-extrabold text-[#081A3D] md:text-2xl"
      >
        {bundle.title}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-ofc-ink-muted">{bundle.description}</p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-[#DAE3F0] bg-white p-4 shadow-sm">
          <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-[#0755E8]">
            Documents à fournir
          </p>
          <p className="mt-2 text-sm text-ofc-ink-muted">
            Pièces collectées en fin de chantier (plans, notices, PV d&apos;essais, garanties) — sans données
            confidentielles sans cadre interne.
          </p>
        </div>
        <div className="rounded-xl border border-[#DAE3F0] bg-white p-4 shadow-sm">
          <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-[#0755E8]">Commande</p>
          <p className="mt-2 text-sm text-ofc-ink-muted">
            Importez l&apos;archive <code className="text-xs">.skill</code>, activez-le dans Personnaliser → Skills,
            puis utilisez le prompt de l&apos;étape 5 avec vos fichiers uploadés.
          </p>
        </div>
        <div className="rounded-xl border border-[#DAE3F0] bg-white p-4 shadow-sm">
          <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-[#0755E8]">Résultat attendu</p>
          <p className="mt-2 text-sm text-ofc-ink-muted">
            Sommaire structuré, liste des pièces manquantes, page de garde et classement par lot — à relire avant
            remise.
          </p>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 shadow-sm">
          <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-amber-900">
            Contrôles humains
          </p>
          <p className="mt-2 text-sm text-amber-950/90">{bundle.disclaimer}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <TutoDownloadButton href={bundle.skillUrl} variant="primary" label="Télécharger le skill" />
        <a href={`#${bundle.firstStepAnchor}`} className={BTN_SECONDARY}>
          Revoir le tutoriel
          <ArrowRight className="h-4 w-4" aria-hidden />
        </a>
      </div>

      <div className="mt-8 rounded-xl border border-[#DAE3F0] bg-[#F8FAFC] p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0755E8]">Mode d&apos;emploi</p>
        <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-ofc-ink-muted marker:font-semibold marker:text-[#0755E8]">
          {bundle.installSteps.map((line) => (
            <li key={line} className="pl-1">
              {line}
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm leading-relaxed text-ofc-ink-muted">
          Les menus et prérequis évoluent : consultez la{' '}
          <a href={ANTHROPIC_SKILLS_DOCS_URL} className={OFC_LINK} rel="noopener noreferrer" target="_blank">
            documentation officielle Anthropic sur les skills
          </a>
          .
        </p>
      </div>
    </div>
  );
}

export function DoeEditorialCards({
  sections,
}: {
  sections: { id: string; title: string; children: ReactNode }[];
}) {
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {sections.map((s) => (
        <article
          key={s.id}
          id={s.id}
          className="scroll-mt-[calc(var(--site-header-height,4.5rem)+0.5rem)] rounded-xl border border-[#DAE3F0] bg-white p-5 shadow-sm md:p-6"
        >
          <h2 className="font-display text-lg font-extrabold text-[#081A3D] md:text-xl">{s.title}</h2>
          <div className="mt-3">{s.children}</div>
        </article>
      ))}
    </div>
  );
}

export function DoeBenefitList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {items.map((line) => (
        <li key={line} className="flex gap-2.5 text-sm text-[#081A3D]">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF3FF] text-[#0755E8]">
            <Check className="h-3 w-3" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
          </span>
          <span className="leading-snug">{line}</span>
        </li>
      ))}
    </ul>
  );
}

export function DoeSidebarNav({ className = '' }: { className?: string }) {
  return (
    <nav
      className={`rounded-xl border border-[#DAE3F0] bg-white p-4 shadow-sm ${className}`}
      aria-label="Sommaire du tutoriel"
    >
      <p className="font-display text-sm font-bold text-[#081A3D]">Sommaire</p>
      <ul className="mt-3 space-y-1">
        {DOE_SIDEBAR_NAV.map(({ id, label, Icon }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm font-medium text-[#081A3D] motion-safe:transition-colors hover:bg-[#EAF3FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0755E8]"
            >
              <Icon className="h-4 w-4 shrink-0 text-[#0755E8]" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
              <span className="leading-snug">{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function DoePieceHighlightsGrid() {
  return (
    <div className="mt-6">
      <h3 className="font-display text-base font-bold text-[#081A3D]">Les principales pièces du DOE</h3>
      <ul className="mt-4 grid list-none gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {DOE_PIECE_HIGHLIGHTS.map(({ label, Icon }) => (
          <li key={label}>
            <div className="flex items-center gap-3 rounded-xl border border-[#DAE3F0] bg-white px-4 py-3.5 shadow-sm">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#0755E8]/20 bg-[#F5F9FF] text-[#0755E8]">
                <Icon className="h-5 w-5" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
              </span>
              <span className="text-sm font-semibold text-[#081A3D]">{label}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}