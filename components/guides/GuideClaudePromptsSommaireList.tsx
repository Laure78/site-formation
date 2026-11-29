'use client';

import { ArrowRight } from 'lucide-react';
import { CopyPromptButton } from '@/components/CopyPromptButton';
import { ACCUEIL_MAQUETTE_ICON_STROKE } from '@/components/landing/accueil/accueil-maquette-icons';
import type { GuideConducteurPrompt } from '@/lib/guides-conducteur-btp-prompts';

type Props = {
  prompts: readonly GuideConducteurPrompt[];
  /** `preview` = Voir le prompt · `copy-row` = ligne + bouton copie (maquette ChatGPT). */
  variant?: 'preview' | 'copy-row';
};

/** Colonne « Aperçu des 10 prompts » — maquettes guides Claude / ChatGPT. */
export function GuideClaudePromptsSommaireList({ prompts, variant = 'preview' }: Props) {
  if (variant === 'copy-row') {
    return (
      <ul className="mt-4 space-y-2">
        {prompts.map((prompt) => (
          <li
            key={prompt.code}
            className="flex flex-col gap-2 rounded-xl border border-[#DAE3F0] bg-white px-4 py-3 shadow-sm sm:flex-row sm:items-center sm:justify-between"
          >
            <span className="min-w-0 font-display text-sm font-semibold leading-snug text-[#081A3D]">
              {prompt.titre}
            </span>
            <CopyPromptButton text={prompt.texte} label="Copier le prompt" />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="mt-4 space-y-2">
      {prompts.map((prompt) => (
        <li key={prompt.code}>
          <details className="group rounded-xl border border-[#DAE3F0] bg-white shadow-sm open:shadow-md">
            <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3.5 [&::-webkit-details-marker]:hidden">
              <span className="min-w-0 flex-1 font-display text-sm font-semibold leading-snug text-[#081A3D]">
                {prompt.titre}
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#377CF3]">
                Voir le prompt
                <ArrowRight
                  className="h-3.5 w-3.5 motion-safe:transition-transform motion-safe:duration-200 group-open:translate-x-0.5"
                  strokeWidth={ACCUEIL_MAQUETTE_ICON_STROKE}
                  aria-hidden
                />
              </span>
            </summary>
            <div className="border-t border-[#DAE3F0] px-4 pb-4 pt-3">
              <div className="flex flex-wrap items-center justify-end gap-2">
                <CopyPromptButton text={prompt.texte} label="Copier le prompt" />
              </div>
              <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-[#DAE3F0] bg-[#F8FAFC] p-3 font-mono text-xs leading-relaxed text-[#081A3D]">
                {prompt.texte}
              </pre>
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}