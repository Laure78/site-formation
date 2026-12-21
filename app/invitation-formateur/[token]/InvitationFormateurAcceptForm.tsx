'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';
import { PASSWORD_MIN_LENGTH, passwordPolicyHint } from '@/lib/password-policy';
import { LINKS } from '@/lib/internal-links';

export function InvitationFormateurAcceptForm({
  token,
  emailHint,
  alreadyActive,
}: {
  token: string;
  emailHint?: string | null;
  alreadyActive: boolean;
}) {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState<{ redirectTo: string; needsLogin?: boolean } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError('');

    if (!alreadyActive) {
      if (password.length < PASSWORD_MIN_LENGTH) {
        setError(`Le mot de passe doit contenir au moins ${PASSWORD_MIN_LENGTH} caractères.`);
        return;
      }
      if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
        setError('Le mot de passe doit contenir au moins une lettre et un chiffre.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Les mots de passe ne correspondent pas.');
        return;
      }
    }

    setLoading(true);
    try {
      const res = await fetch('/api/invitation-formateur/accept', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          alreadyActive
            ? { token, confirmExisting: true }
            : { token, password, confirmPassword }
        ),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Une erreur est survenue.');
        return;
      }
      setSuccess({
        redirectTo: data.redirectTo || '/espace-formateurs',
        needsLogin: Boolean(data.needsLogin),
      });
    } catch {
      setError('Une erreur est survenue. Réessayez.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center" role="status">
        <h2 className="font-display text-xl font-bold text-slate-900">Votre espace formateur est activé.</h2>
        <p className="mt-3 text-sm text-slate-600">
          {success.needsLogin
            ? 'Connectez-vous avec votre e-mail et votre mot de passe.'
            : 'Vous pouvez ouvrir votre espace formateur.'}
        </p>
        <div className="mt-6">
          {success.needsLogin ? (
            <Link
              href={`${LINKS.authConnexion}?next=${encodeURIComponent('/espace-formateurs')}`}
              className="inline-flex justify-center rounded-lg bg-[#377CF3] px-6 py-3 font-semibold text-white"
            >
              Se connecter
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => {
                router.push(success.redirectTo);
                router.refresh();
              }}
              className="inline-flex justify-center rounded-lg bg-[#377CF3] px-6 py-3 font-semibold text-white"
            >
              Ouvrir mon espace formateur
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {emailHint ? (
        <p className="text-sm text-slate-600">
          Identifiant : <strong className="break-all text-slate-900">{emailHint}</strong>
        </p>
      ) : null}

      {alreadyActive ? (
        <p className="text-sm text-slate-600">
          Un compte existe déjà pour cette adresse. Connectez-vous si besoin, puis confirmez
          l’accès à l’espace formateur. Aucun mot de passe ne sera modifié.
        </p>
      ) : (
        <>
          <div>
            <label htmlFor="trainer-password" className="block text-sm font-medium text-slate-700">
              Nouveau mot de passe
            </label>
            <div className="relative mt-1">
              <input
                id="trainer-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={PASSWORD_MIN_LENGTH}
                maxLength={128}
                autoComplete="new-password"
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 pr-12 text-slate-900"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-500">{passwordPolicyHint()}</p>
          </div>
          <div>
            <label htmlFor="trainer-password-confirm" className="block text-sm font-medium text-slate-700">
              Confirmer le mot de passe
            </label>
            <input
              id="trainer-password-confirm"
              type={showPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={PASSWORD_MIN_LENGTH}
              maxLength={128}
              autoComplete="new-password"
              className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-2.5 text-slate-900"
            />
          </div>
        </>
      )}

      {error ? (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : null}

      {alreadyActive ? (
        <p className="text-sm">
          <Link
            href={`${LINKS.authConnexion}?next=${encodeURIComponent(`/invitation-formateur/${token}`)}`}
            className="font-medium text-[#377CF3] hover:underline"
          >
            Se connecter avec l’adresse invitée
          </Link>
        </p>
      ) : null}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-[#377CF3] px-4 py-3 font-semibold text-white disabled:opacity-60"
      >
        {loading ? 'Activation…' : alreadyActive ? 'Confirmer mon accès formateur' : 'Activer mon espace formateur'}
      </button>
    </form>
  );
}
