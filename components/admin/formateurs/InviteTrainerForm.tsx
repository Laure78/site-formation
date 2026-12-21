'use client';

import { useState, useTransition } from 'react';
import { inviteExtranetTrainerAction } from '@/app/admin/formateurs/actions';
import { InviteLinkCopy } from '@/components/admin/apprenants/InviteLinkCopy';

export function InviteTrainerForm() {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [inviteUrl, setInviteUrl] = useState<string | null>(null);
  const [inviteEmail, setInviteEmail] = useState<string | null>(null);
  return (
    <form
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const fd = new FormData(form);
        const email = String(fd.get('email') ?? '');
        setError(null);
        setMessage(null);
        setInviteUrl(null);
        startTransition(async () => {
          const res = await inviteExtranetTrainerAction(fd);
          if (!res.ok) {
            setError(res.error ?? 'Invitation impossible.');
            return;
          }
          setMessage(res.message ?? 'Invitation préparée.');
          setInviteEmail(email);
          if (res.inviteUrl) setInviteUrl(res.inviteUrl);
          form.reset();
        });
      }}
    >
      <h2 className="font-display text-lg font-bold text-slate-900">Inviter un formateur</h2>
      <p className="mt-1 text-sm text-slate-600">
        Crée le dossier, prépare un lien personnel et envoie l’invitation. Le formateur active son
        espace en confirmant le lien — la simple connexion ne suffit plus.
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="text-sm">
          <span className="font-medium">E-mail</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
          />
        </label>
        <label className="text-sm">
          <span className="font-medium">Spécialité</span>
          <input name="specialty" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
        </label>
        <label className="text-sm">
          <span className="font-medium">Prénom</span>
          <input name="first_name" autoComplete="given-name" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
        </label>
        <label className="text-sm">
          <span className="font-medium">Nom</span>
          <input name="last_name" autoComplete="family-name" className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
        </label>
      </div>
      <button
        type="submit"
        disabled={pending}
        className="mt-4 rounded-lg bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
      >
        {pending ? 'Préparation…' : 'Inviter le formateur'}
      </button>
      {error ? (
        <p className="mt-3 text-sm text-rose-700" role="alert">
          {error}
        </p>
      ) : null}
      {message ? (
        <p className="mt-3 text-sm text-emerald-800" role="status">
          {message}
        </p>
      ) : null}
      {inviteUrl ? (
        <div className="mt-3">
          <InviteLinkCopy url={inviteUrl} email={inviteEmail ?? undefined} />
        </div>
      ) : null}
    </form>
  );
}
