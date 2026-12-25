'use client';

import { useState } from 'react';
import { copyText } from './copy-text';

export function CopyBlock({ label, text }: { label: string; text: string }) {
  const [state, setState] = useState<'idle' | 'ok' | 'manual'>('idle');

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-slate-900">{label}</p>
        <button
          type="button"
          onClick={async () => {
            const ok = await copyText(text);
            setState(ok ? 'ok' : 'manual');
          }}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium"
        >
          Copier
        </button>
      </div>
      <pre className="mt-3 max-h-80 overflow-auto whitespace-pre-wrap text-xs leading-relaxed text-slate-700">
        {text}
      </pre>
      <p className="mt-2 text-sm text-slate-600" aria-live="polite">
        {state === 'ok' ? 'Texte copié.' : null}
        {state === 'manual'
          ? 'La copie automatique a échoué. Sélectionnez le texte pour le copier manuellement.'
          : null}
      </p>
    </div>
  );
}
