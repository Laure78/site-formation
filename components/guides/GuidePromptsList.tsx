'use client';

import { CopyPromptButton } from '@/components/CopyPromptButton';
import type { GuideConducteurPrompt } from '@/lib/guides-conducteur-btp-prompts';

type Props = {
  prompts: readonly GuideConducteurPrompt[];
};

export function GuidePromptsList({ prompts }: Props) {
  return (
    <ul className="mt-6 space-y-6">
      {prompts.map((prompt) => (
        <li
          key={prompt.code}
          className="rounded-xl border border-slate-200 bg-slate-50 p-4"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-[#377CF3]">{prompt.code}</p>
              <p className="font-display text-lg font-semibold text-slate-900">{prompt.titre}</p>
            </div>
            <CopyPromptButton text={prompt.texte} label="Copier" />
          </div>
          <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-slate-200 bg-white p-4 font-mono text-sm leading-relaxed text-slate-800">
            {prompt.texte}
          </pre>
        </li>
      ))}
    </ul>
  );
}