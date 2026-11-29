'use client';

import { ChevronDown, FileText } from 'lucide-react';
import { CopyPromptButton } from '@/components/CopyPromptButton';
import { ACCUEIL_MAQUETTE_ICON_STROKE } from '@/components/landing/accueil/accueil-maquette-icons';
import type { GuideConducteurPrompt } from '@/lib/guides-conducteur-btp-prompts';

type Props = {
  prompts: readonly GuideConducteurPrompt[];
};

/** Bibliothèque compacte — accordéon + copie (maquette guide Claude). */
export function GuideClaudePromptsMaquette({ prompts }: Props) {
  return (
    <ul className="mt-4 grid list-none gap-2 sm:grid-cols-2">
      {prompts.map((prompt, index) => {
        const num = prompt.code.replace('P', '') || String(index + 1);
        return (
          <li key={prompt.code}>
            <details className="group rounded-xl border border-[#DAE3F0] bg-white shadow-sm open:shadow-md">
              <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF3FF] text-[#0755E8]">
                  <FileText className="h-4 w-4" strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE} aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="font-display text-xs font-bold text-[#0755E8]">{num}.</span>{' '}
                  <span className="font-display text-sm font-bold text-[#081A3D]">{prompt.titre}</span>
                </span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-[#0755E8] motion-safe:transition-transform motion-safe:duration-200 group-open:rotate-180"
                  strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE}
                  aria-hidden
                />
              </summary>
              <div className="border-t border-[#DAE3F0] px-4 pb-4 pt-3">
                <div className="flex flex-wrap items-center justify-end gap-2">
                  <CopyPromptButton text={prompt.texte} label="Copier le prompt" />
                </div>
                <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-[#DAE3F0] bg-[#F8FAFC] p-3 font-mono text-xs leading-relaxed text-[#081A3D] md:text-sm">
                  {prompt.texte}
                </pre>
              </div>
            </details>
          </li>
        );
      })}
    </ul>
  );
}