'use client';

import Image from 'next/image';
import { useCallback, useEffect, useId, useState } from 'react';
import { X } from 'lucide-react';

type AvisClientScreenshotLightboxProps = {
  src: string;
  alt: string;
  label?: string;
};

export function AvisClientScreenshotLightbox({ src, alt, label = 'Agrandir la capture' }: AvisClientScreenshotLightboxProps) {
  const [open, setOpen] = useState(false);
  const titleId = useId();

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group relative block w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
        aria-label={label}
      >
        <Image
          src={src}
          alt={alt}
          width={640}
          height={480}
          className="h-auto w-full object-contain transition-opacity group-hover:opacity-95"
          sizes="(max-width: 768px) 100vw, 320px"
        />
        <span className="absolute bottom-2 right-2 rounded-md bg-white/90 px-2 py-1 text-xs font-medium text-slate-700 shadow-sm">
          Agrandir
        </span>
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          onClick={close}
        >
          <div
            className="relative max-h-[90vh] max-w-4xl overflow-auto rounded-2xl bg-white p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <p id={titleId} className="sr-only">
              {alt}
            </p>
            <button
              type="button"
              onClick={close}
              className="absolute right-3 top-3 rounded-full bg-slate-100 p-2 text-slate-700 hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#377CF3]"
              aria-label="Fermer"
            >
              <X size={20} aria-hidden />
            </button>
            <Image
              src={src}
              alt={alt}
              width={1200}
              height={900}
              className="h-auto max-h-[85vh] w-full object-contain"
              sizes="(max-width: 1024px) 100vw, 900px"
              priority
            />
          </div>
        </div>
      ) : null}
    </>
  );
}