'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function CopyLinkButton({ url, label }: { url: string; label: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#377CF3]/25 bg-white px-4 py-2.5 text-sm font-semibold text-[#21252C] transition-colors hover:border-[#377CF3] hover:text-[#377CF3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
      aria-label={`Copier le lien de ${label}`}
    >
      {copied ? <Check size={16} strokeWidth={1.75} aria-hidden /> : <Copy size={16} strokeWidth={1.75} aria-hidden />}
      {copied ? 'Lien copié' : 'Copier le lien'}
    </button>
  );
}
