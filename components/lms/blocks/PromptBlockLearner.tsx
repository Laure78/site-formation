'use client';

import { useMemo, useState } from 'react';
import { applyPromptVariables, extractPromptVariables } from '@/lib/lms/prompt-template';

const TOOL_URLS: Record<string, string> = {
  ChatGPT: 'https://chatgpt.com/',
  Claude: 'https://claude.ai/',
  Gemini: 'https://gemini.google.com/',
};

export function PromptBlockLearner({
  data,
}: {
  data: Record<string, unknown>;
}) {
  const prompt = String(data.prompt ?? '');
  const variables = useMemo(() => extractPromptVariables(prompt), [prompt]);
  const [values, setValues] = useState<Record<string, string>>({});
  const [open, setOpen] = useState(true);
  const [copied, setCopied] = useState(false);
  const filled = applyPromptVariables(prompt, values);
  const tools = Array.isArray(data.tools) ? (data.tools as string[]) : ['ChatGPT', 'Claude'];

  async function copy() {
    await navigator.clipboard.writeText(filled);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  function downloadTxt() {
    const blob = new Blob([filled], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${String(data.title ?? 'prompt').replace(/[^\w\-]+/g, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[#377CF3]">Prompt IA</p>
          <h3 className="mt-1 font-display text-lg font-semibold text-slate-900">
            {String(data.title ?? 'Prompt')}
          </h3>
          {data.objective ? <p className="mt-1 text-sm text-slate-600">{String(data.objective)}</p> : null}
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700"
        >
          {open ? 'Réduire' : 'Développer'}
        </button>
      </div>

      {open ? (
        <div className="mt-4 space-y-4">
          {data.instructions ? (
            <p className="text-sm text-slate-700 whitespace-pre-wrap">{String(data.instructions)}</p>
          ) : null}

          {variables.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {variables.map((name) => (
                <label key={name} className="block text-sm">
                  <span className="font-medium text-slate-700">{name}</span>
                  <input
                    value={values[name] ?? ''}
                    onChange={(e) => setValues((prev) => ({ ...prev, [name]: e.target.value }))}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2"
                    autoComplete="off"
                  />
                </label>
              ))}
            </div>
          ) : null}

          <pre className="max-h-80 overflow-auto whitespace-pre-wrap rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-800">
            {filled || 'Aucun prompt renseigné.'}
          </pre>

          <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-950">
            {String(
              data.vigilance ??
                'Ne transmettez pas de données confidentielles. L’IA prépare, vous validez le livrable.'
            )}
          </p>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => void copy()}
              className="rounded-lg bg-[#377CF3] px-3 py-2 text-sm font-semibold text-white"
            >
              {copied ? 'Copié' : 'Copier le prompt'}
            </button>
            <button
              type="button"
              onClick={downloadTxt}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700"
            >
              Télécharger en TXT
            </button>
            {tools.map((tool) =>
              TOOL_URLS[tool] ? (
                <a
                  key={tool}
                  href={TOOL_URLS[tool]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700"
                >
                  Ouvrir {tool}
                </a>
              ) : null
            )}
          </div>
        </div>
      ) : null}
    </section>
  );
}
