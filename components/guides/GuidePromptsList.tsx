'use client';

import { CopyPromptButton } from '@/components/CopyPromptButton';
import type { GuideConducteurPrompt } from '@/lib/guides-conducteur-btp-prompts';

type Props = {
  prompts: readonly GuideConducteurPrompt[];
  variant?: 'default' | 'landing';
};

export function GuidePromptsList({ prompts, variant = 'default' }: Props) {
  const landing = variant === 'landing';

  return (
    <ul className={landing ? 'mt-8 grid gap-4 md:grid-cols-1' : 'mt-6 space-y-6'}>
      {prompts.map((prompt) => (
        <li
          key={prompt.code}
          className={
            landing
              ? 'rounded-2xl border border-slate-200 bg-white p-5 shadow-sm'
              : 'rounded-xl border border-slate-200 bg-slate-50 p-4'
          }
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-[#377CF3]">{prompt.code.replace('P', '')}.</p>
              <p className="font-display text-lg font-semibold text-slate-900">{prompt.titre}</p>
            </div>
            <CopyPromptButton text={prompt.texte} label="Copier le prompt" />
          </div>
          <pre
            className={
              landing
                ? 'mt-4 whitespace-pre-wrap rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 font-mono text-sm leading-relaxed text-slate-800'
                : 'mt-3 whitespace-pre-wrap rounded-lg border border-slate-200 bg-white p-4 font-mono text-sm leading-relaxed text-slate-800'
            }
          >
            {prompt.texte}
          </pre>
        </li>
      ))}
    </ul>
  );
}