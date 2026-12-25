'use client';

import {
  createContext,
  useCallback,
  useContext,
  useId,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { LINKS } from '@/lib/internal-links';
import { RESSOURCES_UPDATES_EMAIL_COPY } from '@/lib/ressources-updates-email';

type FollowupContextValue = {
  notifyDownload: (resourceId: string) => void;
};

const FollowupContext = createContext<FollowupContextValue | null>(null);

export function useRessourceDownloadFollowup(): FollowupContextValue {
  const ctx = useContext(FollowupContext);
  return ctx ?? { notifyDownload: () => undefined };
}

export function RessourceDownloadFollowupProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [resourceId, setResourceId] = useState('');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');
  const titleId = useId();
  const emailId = useId();
  const consentId = useId();

  const notifyDownload = useCallback((id: string) => {
    setResourceId(id);
    setOpen(true);
    setStatus('idle');
    setError('');
  }, []);

  const value = useMemo(() => ({ notifyDownload }), [notifyDownload]);

  const close = () => {
    setOpen(false);
    setConsent(false);
    setStatus('idle');
    setError('');
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!consent) {
      setStatus('error');
      setError('Cochez la case de consentement pour recevoir les mises à jour.');
      return;
    }
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/ressources/updates-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, consent: true, resourceId }),
      });
      const data = (await res.json()) as { success?: boolean; error?: string };
      if (!res.ok || !data.success) {
        setStatus('error');
        setError(data.error ?? RESSOURCES_UPDATES_EMAIL_COPY.errorGeneric);
        return;
      }
      setStatus('success');
    } catch {
      setStatus('error');
      setError(RESSOURCES_UPDATES_EMAIL_COPY.errorGeneric);
    }
  };

  return (
    <FollowupContext.Provider value={value}>
      {children}
      {open ? (
        <div
          className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white p-4 shadow-[0_-8px_30px_rgba(15,23,42,0.12)] md:bottom-6 md:left-auto md:right-6 md:max-w-md md:rounded-2xl md:border"
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
        >
          <div className="flex items-start justify-between gap-3">
            <h2 id={titleId} className="font-display text-base font-bold text-slate-900">
              {RESSOURCES_UPDATES_EMAIL_COPY.title}
            </h2>
            <button
              type="button"
              onClick={close}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              aria-label="Fermer"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>

          {status === 'success' ? (
            <p className="mt-2 text-sm text-slate-700">{RESSOURCES_UPDATES_EMAIL_COPY.success}</p>
          ) : (
            <>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {RESSOURCES_UPDATES_EMAIL_COPY.lead}
              </p>
              <form className="mt-3 space-y-3" onSubmit={onSubmit}>
                <div>
                  <label htmlFor={emailId} className="sr-only">
                    {RESSOURCES_UPDATES_EMAIL_COPY.emailLabel}
                  </label>
                  <input
                    id={emailId}
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vous@entreprise.fr"
                    className="min-h-11 w-full rounded-xl border border-slate-200 px-3 text-sm text-slate-900 outline-none focus:border-[#377CF3] focus:ring-2 focus:ring-[#377CF3]/20"
                  />
                </div>
                <label htmlFor={consentId} className="flex items-start gap-2 text-xs leading-relaxed text-slate-600">
                  <input
                    id={consentId}
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-[#377CF3]"
                  />
                  <span>
                    {RESSOURCES_UPDATES_EMAIL_COPY.consentLabel}{' '}
                    <Link href={LINKS.politiqueConfidentialite} className="font-semibold text-[#377CF3] underline">
                      {RESSOURCES_UPDATES_EMAIL_COPY.privacyLinkLabel}
                    </Link>
                    .
                  </span>
                </label>
                {status === 'error' ? (
                  <p className="text-xs text-red-700" role="alert">
                    {error}
                  </p>
                ) : null}
                <div className="flex flex-col gap-2 sm:flex-row">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl bg-[#377CF3] px-4 text-sm font-semibold text-white hover:bg-[#2d66d6] disabled:opacity-60"
                  >
                    {status === 'sending' ? 'Envoi…' : RESSOURCES_UPDATES_EMAIL_COPY.submit}
                  </button>
                  <button
                    type="button"
                    onClick={close}
                    className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-200 px-4 text-sm font-medium text-slate-700 hover:border-[#377CF3]/40"
                  >
                    {RESSOURCES_UPDATES_EMAIL_COPY.dismiss}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      ) : null}
    </FollowupContext.Provider>
  );
}
