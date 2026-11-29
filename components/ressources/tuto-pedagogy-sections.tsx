import { ChevronRight, ArrowRight, Download } from 'lucide-react';
import { CopyPromptButton } from '@/components/CopyPromptButton';
import type {
  TutoBlock,
  TutoLotsExamples,
  TutoSkillBundle,
  TutoSommaireTable,
  TutoStep,
} from '@/lib/tutos/types';

const ANTHROPIC_SKILLS_DOCS_URL =
  'https://support.claude.com/en/articles/12512198-how-to-create-custom-skills';

export function TutoContentBlock({ block }: { block: TutoBlock }) {
  switch (block.kind) {
    case 'paragraph':
      return (
        <p className="mt-4 text-slate-700 leading-relaxed text-pretty sm:text-justify sm:hyphens-auto">
          {block.text}
        </p>
      );
    case 'h3':
      return (
        <h3 className="mt-8 font-display text-lg font-semibold text-slate-900 md:text-xl">
          {block.text}
        </h3>
      );
    case 'list':
      return (
        <ul className="mt-4 space-y-2">
          {block.items.map((it, idx) => (
            <li key={idx} className="flex gap-3 text-slate-700 leading-relaxed">
              <ChevronRight
                size={18}
                className="mt-1 shrink-0 text-[#377CF3]"
                strokeWidth={2.5}
                aria-hidden
              />
              <span>{it}</span>
            </li>
          ))}
        </ul>
      );
    case 'numberedList':
      return (
        <ol className="mt-4 space-y-2 list-decimal pl-5 marker:font-semibold marker:text-[#377CF3]">
          {block.items.map((it, idx) => (
            <li key={idx} className="text-slate-700 leading-relaxed pl-1">
              {it}
            </li>
          ))}
        </ol>
      );
    case 'callout':
      return (
        <aside className="mt-6 rounded-xl border-l-4 border-[#377CF3] bg-[#F2F2F2] p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#377CF3]">
            {block.title}
          </p>
          <p className="mt-2 text-slate-800 leading-relaxed">{block.body}</p>
        </aside>
      );
    case 'highlight':
      return (
        <p className="mt-6 font-display text-lg font-bold text-[#377CF3] md:text-xl">
          {block.text}
        </p>
      );
    case 'prompt':
      return (
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] shadow-sm">
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-2.5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#377CF3]">
              {block.title}
            </p>
            <CopyPromptButton text={block.text} />
          </div>
          <pre className="overflow-x-auto whitespace-pre-wrap px-5 py-5 font-mono text-[0.85rem] leading-relaxed text-slate-800">
            {block.text}
          </pre>
        </div>
      );
    default:
      return null;
  }
}

export function TutoStepArticle({ step }: { step: TutoStep }) {
  return (
    <article id={`etape-${step.number}`} className="mt-12 scroll-mt-28">
      <div className="flex items-stretch overflow-hidden rounded-2xl bg-[#377CF3] text-white shadow-md">
        <div className="flex w-20 shrink-0 items-center justify-center bg-white/10 sm:w-24">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white text-2xl font-bold text-[#377CF3] sm:h-16 sm:w-16 sm:text-3xl">
            {step.number}
          </div>
        </div>
        <div className="flex-1 px-5 py-5 sm:px-7 sm:py-6">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-white/80">
            {step.eyebrow}
          </p>
          <h3 className="mt-1 font-display text-xl font-bold leading-tight md:text-2xl">
            {step.title}
          </h3>
        </div>
      </div>
      <div className="mt-6 px-1">
        {step.intro ? <p className="text-slate-700 leading-relaxed">{step.intro}</p> : null}
        {step.blocks.map((b, idx) => (
          <TutoContentBlock key={idx} block={b} />
        ))}
      </div>
    </article>
  );
}

export function TutoDownloadButton({
  href,
  variant = 'primary',
  label = 'Télécharger',
  download,
}: {
  href: string;
  variant?: 'primary' | 'onBlue' | 'outline';
  label?: string;
  download?: string;
}) {
  const base =
    'inline-flex items-center gap-2 rounded-xl px-5 py-3 text-[0.95rem] font-semibold shadow-sm transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]';
  const styles: Record<string, string> = {
    primary: 'bg-[#377CF3] text-white hover:bg-[#2d66d6]',
    onBlue: 'bg-white text-[#377CF3] hover:bg-[#F2F2F2]',
    outline: 'border border-[#377CF3] bg-white text-[#377CF3] hover:bg-[#D4E3FC]/40',
  };
  return (
    <a href={href} download={download} className={`${base} ${styles[variant]}`}>
      <Download size={18} aria-hidden />
      {label}
    </a>
  );
}

export function TutoSommaireTableSection({
  table,
  downloadHref,
  downloadLabel,
}: {
  table: TutoSommaireTable;
  downloadHref: string;
  downloadLabel?: string;
}) {
  const [hPiece, hContenu, hQui] = table.headers;
  return (
    <div className="ofc-section-inner max-w-4xl">
      <h2
        id="sommaire-doe"
        className="scroll-mt-28 font-display text-2xl font-bold text-slate-900 md:text-2xl"
      >
        {table.title}
      </h2>
      {table.intro ? <p className="mt-4 text-slate-700 leading-relaxed">{table.intro}</p> : null}
      <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
        <table className="min-w-full border-collapse text-left text-sm md:text-[0.95rem]">
          <thead>
            <tr className="bg-[#377CF3] text-white">
              <th scope="col" className="px-4 py-3 font-semibold sm:px-5">
                {hPiece}
              </th>
              <th scope="col" className="px-4 py-3 font-semibold sm:px-5">
                {hContenu}
              </th>
              <th scope="col" className="px-4 py-3 font-semibold sm:px-5">
                {hQui}
              </th>
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr
                key={row.piece}
                className="border-t border-slate-200 odd:bg-white even:bg-[#F8FAFC]"
              >
                <th
                  scope="row"
                  className="px-4 py-3.5 align-top font-semibold text-slate-900 sm:px-5"
                >
                  {row.piece}
                </th>
                <td className="px-4 py-3.5 align-top text-slate-700 leading-relaxed sm:px-5">
                  {row.contenu}
                </td>
                <td className="px-4 py-3.5 align-top text-slate-700 leading-relaxed sm:px-5">
                  {row.qui}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-8">
        <TutoDownloadButton
          href={downloadHref}
          variant="primary"
          label={downloadLabel ?? table.downloadLabel ?? 'Télécharger le modèle DOE'}
        />
      </div>
    </div>
  );
}

export function TutoSkillBundleSection({ bundle }: { bundle: TutoSkillBundle }) {
  return (
    <div className="ofc-section-inner max-w-4xl">
      <h2
        id={bundle.sectionId}
        className="scroll-mt-28 font-display text-2xl font-bold text-slate-900 md:text-2xl"
      >
        {bundle.title}
      </h2>
      <p className="mt-4 text-slate-700 leading-relaxed">{bundle.description}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <TutoDownloadButton href={bundle.skillUrl} variant="primary" label="Télécharger le skill" />
        <a
          href={`#${bundle.firstStepAnchor}`}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#377CF3] bg-white px-5 py-3 text-[0.95rem] font-semibold text-[#377CF3] transition-colors hover:bg-[#D4E3FC]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
        >
          Suivre le tutoriel
          <ArrowRight size={18} aria-hidden />
        </a>
      </div>
      <div className="mt-10">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#377CF3]">Mode d&apos;emploi</p>
        <ol className="mt-4 list-decimal space-y-3 pl-5 marker:font-semibold marker:text-[#377CF3]">
          {bundle.installSteps.map((step) => (
            <li key={step} className="pl-1 text-slate-700 leading-relaxed">
              {step}
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          Les menus et prérequis évoluent : vérifie la{' '}
          <a
            href={ANTHROPIC_SKILLS_DOCS_URL}
            className="font-medium text-[#377CF3] underline-offset-2 hover:underline"
            rel="noopener noreferrer"
            target="_blank"
          >
            documentation officielle Anthropic sur les skills
          </a>{' '}
          (structure SKILL.md, archive ZIP, activation dans Personnaliser → Skills).
        </p>
      </div>
      <p
        role="note"
        className="mt-8 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm leading-relaxed text-slate-700"
      >
        {bundle.disclaimer}
      </p>
    </div>
  );
}

export function TutoLotsExamplesSection({ lots }: { lots: TutoLotsExamples }) {
  return (
    <div className="ofc-section-inner max-w-4xl">
      <h2
        id="exemples-doe-par-lot"
        className="scroll-mt-28 font-display text-2xl font-bold text-slate-900 md:text-2xl"
      >
        {lots.title}
      </h2>
      <div className="mt-8 space-y-8">
        {lots.lots.map((lot) => (
          <div key={lot.title}>
            <h3 className="font-display text-lg font-semibold text-slate-900 md:text-xl">{lot.title}</h3>
            <p className="mt-3 text-slate-700 leading-relaxed">{lot.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}