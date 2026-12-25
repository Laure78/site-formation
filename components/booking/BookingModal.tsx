'use client';

import { useEffect, useId, useRef } from 'react';
import { BookingWidget } from '@/components/booking/BookingWidget';

type Props = {
  open: boolean;
  src: string;
  presetStartAt?: string;
  onClose: () => void;
};

export function BookingModal({ open, src, presetStartAt, onClose }: Props) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = original;
      previous?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-stretch justify-center md:items-center md:p-6">
      <button type="button" className="absolute inset-0 bg-slate-900/40" aria-label="Fermer l'agenda" onClick={onClose} />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-[81] flex h-[100dvh] w-full flex-col overflow-y-auto bg-white md:h-auto md:max-h-[90vh] md:max-w-5xl md:rounded-2xl md:shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
          <h2 id={titleId} className="font-display text-base font-bold text-slate-900">
            Réserver un rendez-vous téléphonique
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100"
          >
            Fermer
          </button>
        </div>
        <div className="p-3 md:p-5">
          <BookingWidget src={src} presetStartAt={presetStartAt} compact />
        </div>
      </div>
    </div>
  );
}
