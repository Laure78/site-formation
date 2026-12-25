import type { ReactNode } from 'react';

type Props = {
  id: string;
  title: string;
  children: ReactNode;
};

/** Cas particulier replié — le texte reste dans le HTML (`<details>`). */
export function FinancementCasParticulierDetails({ id, title, children }: Props) {
  const headingId = `${id}-title`;
  return (
    <details
      id={id}
      className="group rounded-2xl border border-[#D7E5F7] bg-white"
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3] [&::-webkit-details-marker]:hidden">
        <h3 id={headingId} className="font-display text-base font-semibold text-[#081943]">
          {title}
        </h3>
        <span className="shrink-0 text-sm font-semibold text-[#377CF3] group-open:hidden">Afficher</span>
        <span className="hidden shrink-0 text-sm font-semibold text-[#377CF3] group-open:inline">Masquer</span>
      </summary>
      <div className="border-t border-[#EAF0F8] px-5 py-5 text-sm leading-relaxed text-[#475569] md:text-base">
        {children}
      </div>
    </details>
  );
}
