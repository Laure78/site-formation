'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function InviteLinkCopy({
  url,
  email,
}: {
  url: string;
  email?: string;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
      {email ? (
        <p className="mb-1 text-xs font-medium text-slate-500">Lien individuel · {email}</p>
      ) : (
        <p className="mb-1 text-xs font-medium text-slate-500">Lien d’invitation individuel</p>
      )}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <input
          readOnly
          value={url}
          className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-slate-800"
          aria-label="Lien d’invitation"
        />
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#377CF3] px-3 py-2 text-sm font-semibold text-white hover:bg-[#2A6BD9]"
        >
          {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
          {copied ? 'Copié' : 'Copier le lien'}
        </button>
      </div>
      <p className="mt-2 text-xs text-slate-500">
        Usage unique, valable 7 jours. À la première connexion, le participant crée son mot de passe.
        Aucun mot de passe provisoire n’est envoyé.
      </p>
    </div>
  );
}
