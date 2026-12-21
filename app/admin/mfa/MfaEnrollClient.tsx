'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function MfaEnrollClient() {
  const [status, setStatus] = useState<'loading' | 'off' | 'pending' | 'on'>('loading');
  const [qr, setQr] = useState<string | null>(null);
  const [factorId, setFactorId] = useState<string | null>(null);
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.mfa
      .listFactors()
      .then(({ data, error: listError }) => {
        if (listError) {
          setError('Impossible de lire l’état MFA. Vérifiez que MFA est activée sur le projet Auth.');
          setStatus('off');
          return;
        }
        if (data.totp.some((f) => f.status === 'verified')) {
          setStatus('on');
          return;
        }
        setStatus('off');
      })
      .catch(() => {
        setError('Impossible de lire l’état MFA.');
        setStatus('off');
      });
  }, []);

  const startEnroll = async () => {
    setPending(true);
    setError(null);
    try {
      const supabase = createClient();
      const { data, error: enrollError } = await supabase.auth.mfa.enroll({
        factorType: 'totp',
        friendlyName: 'OFC admin',
      });
      if (enrollError || !data) {
        setError(
          'Enrôlement impossible. Activez MFA TOTP dans le tableau de bord Auth (staging d’abord).'
        );
        return;
      }
      setFactorId(data.id);
      setQr(data.totp.qr_code);
      setStatus('pending');
    } finally {
      setPending(false);
    }
  };

  const confirmEnroll = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!factorId) return;
    const trimmed = code.replace(/\s/g, '');
    if (!/^\d{6}$/.test(trimmed)) {
      setError('Saisissez le code à 6 chiffres.');
      return;
    }
    setPending(true);
    setError(null);
    try {
      const supabase = createClient();
      const { data: challenge, error: challengeError } = await supabase.auth.mfa.challenge({
        factorId,
      });
      if (challengeError || !challenge) throw challengeError ?? new Error('challenge');
      const { error: verifyError } = await supabase.auth.mfa.verify({
        factorId,
        challengeId: challenge.id,
        code: trimmed,
      });
      if (verifyError) {
        setError('Code incorrect. Réessayez.');
        return;
      }
      setStatus('on');
      setQr(null);
    } catch {
      setError('Vérification impossible. Réessayez.');
    } finally {
      setPending(false);
    }
  };

  if (status === 'loading') {
    return <p className="text-sm text-slate-500">Chargement…</p>;
  }

  if (status === 'on') {
    return (
      <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
        Un facteur TOTP est actif sur ce compte. La prochaine connexion demandera le code.
      </p>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      {status === 'off' ? (
        <button
          type="button"
          onClick={startEnroll}
          disabled={pending}
          className="rounded-lg bg-[#377CF3] px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
        >
          {pending ? 'Préparation…' : 'Activer la double authentification'}
        </button>
      ) : (
        <form onSubmit={confirmEnroll}>
          {qr ? (
            // QR fourni par Supabase — pas une image catalogue.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={
                qr.startsWith('data:')
                  ? qr
                  : `data:image/svg+xml;utf-8,${encodeURIComponent(qr)}`
              }
              alt="QR code d’enrôlement MFA"
              className="h-48 w-48"
            />
          ) : null}
          <label className="mt-4 block text-sm font-medium text-slate-700" htmlFor="enroll-code">
            Code de confirmation
          </label>
          <input
            id="enroll-code"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="mt-1.5 w-full max-w-xs rounded-lg border border-slate-200 px-4 py-3 text-base"
          />
          <button
            type="submit"
            disabled={pending}
            className="mt-4 rounded-lg bg-[#377CF3] px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
          >
            {pending ? 'Vérification…' : 'Confirmer'}
          </button>
        </form>
      )}
      {error ? <p className="mt-3 text-sm text-rose-600">{error}</p> : null}
    </div>
  );
}
