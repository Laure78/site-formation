'use client';

import { useState } from 'react';
import { Check, Link2 } from 'lucide-react';
import { LinkedInIcon } from '@/components/icons/LinkedInIcon';
import { SITE_CONFIG } from '@/lib/seo';

type Props = {
  path: string;
  title: string;
};

/** Partage LinkedIn + copie du lien — sans script tiers. */
export function BlogArticleShare({ path, title }: Props) {
  const [copied, setCopied] = useState(false);
  const absoluteUrl = `${SITE_CONFIG.url.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`;
  const linkedInHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(absoluteUrl)}`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(absoluteUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="not-prose my-6 flex flex-wrap items-center gap-3">
      <a
        href={linkedInHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-[#377CF3]/40 hover:text-[#377CF3]"
      >
        <LinkedInIcon className="h-4 w-4 shrink-0" />
        Partager sur LinkedIn
      </a>
      <button
        type="button"
        onClick={copyLink}
        className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-[#377CF3]/40 hover:text-[#377CF3]"
        aria-live="polite"
      >
        {copied ? <Check className="h-4 w-4 shrink-0" aria-hidden /> : <Link2 className="h-4 w-4 shrink-0" aria-hidden />}
        {copied ? 'Lien copié' : 'Copier le lien'}
      </button>
      <span className="sr-only">{title}</span>
    </div>
  );
}
