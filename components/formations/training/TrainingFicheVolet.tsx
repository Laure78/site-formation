import type { ReactNode } from 'react';

type Props = {
  id: string;
  title: string;
  children: ReactNode;
};

/** Volet fiche formation — `<details>` fermé par défaut, contenu conservé dans le HTML. */
export function TrainingFicheVolet({ id, title, children }: Props) {
  const headingId = `${id}-title`;
  return (
    <details
      id={id}
      className="group scroll-mt-[calc(var(--site-header-height)+3.25rem)] rounded-2xl border border-slate-200 bg-white"
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3] [&::-webkit-details-marker]:hidden">
        <h2 id={headingId} className="font-display text-lg font-semibold text-slate-900">
          {title}
        </h2>
        <span className="shrink-0 text-sm font-semibold text-[#377CF3] group-open:hidden">Afficher</span>
        <span className="hidden shrink-0 text-sm font-semibold text-[#377CF3] group-open:inline">Masquer</span>
      </summary>
      <div className="border-t border-slate-100 px-5 py-5 text-base leading-relaxed text-slate-700">{children}</div>
    </details>
  );
}
