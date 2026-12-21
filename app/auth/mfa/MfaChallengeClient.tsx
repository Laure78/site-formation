'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function MfaChallengeClient({ nextPath }: { nextPath: string }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = code.replace(/\s/g, '');
    if (!/^\d{6}$/.test(trimmed)) {
      setError('Saisissez le code à 6 chiffres.');
      return;
    }
    setPending(true);
    setError(null);
    try {
      const supabase = createClient();
      const { data: factors, error: listError } = await supabase.auth.mfa.listFactors();
      if (listError) throw listError;
      const totp = factors.totp.find((f) => f.status === 'verified') ?? factors.totp[0];
      if (!totp) {
        setError('Aucun facteur MFA n’est configuré sur ce compte.');
        return;
      }
      const { data: challenge, error: challengeError } = await supabase.auth.mfa.challenge({
        factorId: totp.id,
      });
      if (challengeError || !challenge) throw challengeError ?? new Error('challenge');
      const { error: verifyError } = await supabase.auth.mfa.verify({
        factorId: totp.id,
        challengeId: challenge.id,
        code: trimmed,
      });
      if (verifyError) {
        setError('Code incorrect. Réessayez.');
        return;
      }
      window.location.assign(nextPath);
    } catch {
      setError('Vérification impossible. Réessayez.');
    } finally {
      setPending(false);
    }
  };

  return (
    <form
      onSubmit={submit}
      className="w-full max-w-[440px] rounded-xl border border-slate-200 bg-white p-6 shadow-[0_4px_24px_rgba(15,23,42,0.06)] sm:p-8"
    >
      <h1 className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
        Vérification en deux étapes
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        Ouvrez votre application d’authentification et saisissez le code à 6 chiffres.
      </p>
      <label className="mt-6 block text-sm font-medium text-slate-700" htmlFor="mfa-code">
        Code
      </label>
      <input
        id="mfa-code"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        value={code}
        onChange={(e) => setCode(e.target.value)}
        className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-base text-slate-900 focus:border-[#377CF3] focus:outline-none focus:ring-2 focus:ring-[#377CF3]/25"
      />
      {error ? <p className="mt-3 text-sm text-rose-600">{error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="mt-6 w-full rounded-lg bg-[#377CF3] px-4 py-3 text-sm font-semibold text-white disabled:opacity-60"
      >
        {pending ? 'Vérification…' : 'Continuer'}
      </button>
    </form>
  );
}
