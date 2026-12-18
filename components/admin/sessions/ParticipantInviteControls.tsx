'use client';

import { useState } from 'react';
import { Loader2, Link2 } from 'lucide-react';
import { InviteLinkCopy } from '@/components/admin/apprenants/InviteLinkCopy';
import {
  inviteAllSessionParticipantsLmsAction,
  inviteParticipantLmsAction,
} from '@/app/admin/sessions/actions';

export function ParticipantInviteButton({
  sessionId,
  personId,
  email,
}: {
  sessionId: string;
  personId: string;
  email: string;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [inviteUrl, setInviteUrl] = useState<string | null>(null);
  const [hint, setHint] = useState<string | null>(null);

  const run = async () => {
    if (loading) return;
    setLoading(true);
    setError(null);
    setHint(null);
    try {
      const res = await inviteParticipantLmsAction({ sessionId, personId });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      if (res.status === 'skipped') {
        setError(
          res.detail === 'no_lms_course_linked'
            ? 'Aucun cours LMS lié au programme de cette session.'
            : 'Invitation non générée.',
        );
        return;
      }
      if (res.inviteUrl) {
        setInviteUrl(res.inviteUrl);
        setHint(
          res.emailSent
            ? 'Lien individuel créé. Le participant crée son mot de passe à la première connexion.'
            : 'Lien créé. L’email n’a pas pu partir — copiez le lien.',
        );
      } else {
        setHint('Compte déjà actif : connexion avec le mot de passe habituel.');
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erreur');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex w-full flex-col items-stretch gap-2 sm:items-end">
      <button
        type="button"
        onClick={run}
        disabled={loading}
        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#377CF3] bg-white px-3 py-1.5 text-sm font-semibold text-[#377CF3] hover:bg-[#EFF6FF] disabled:opacity-50"
      >
        {loading ? <Loader2 size={16} className="animate-spin" aria-hidden /> : <Link2 size={16} aria-hidden />}
        {loading ? 'Création…' : 'Lien d’invitation'}
      </button>
      {error ? <p className="text-xs text-rose-700">{error}</p> : null}
      {hint ? <p className="text-xs text-slate-600">{hint}</p> : null}
      {inviteUrl ? <InviteLinkCopy url={inviteUrl} email={email} /> : null}
    </div>
  );
}

export function InviteAllParticipantsButton({ sessionId }: { sessionId: string }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [links, setLinks] = useState<
    { email: string; name: string; inviteUrl: string | null; status: string }[]
  >([]);
  const [errors, setErrors] = useState<string[]>([]);

  const run = async () => {
    if (loading) return;
    setLoading(true);
    setError(null);
    try {
      const res = await inviteAllSessionParticipantsLmsAction(sessionId);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      setLinks(res.links);
      setErrors(res.errors);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erreur');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={run}
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-xl bg-[#377CF3] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2A6BD9] disabled:opacity-50"
      >
        {loading ? <Loader2 size={16} className="animate-spin" aria-hidden /> : <Link2 size={16} aria-hidden />}
        {loading ? 'Génération…' : 'Créer un lien d’invitation par participant'}
      </button>
      <p className="text-xs text-slate-500">
        Chaque participant reçoit un accès individuel. À la première connexion, il crée son mot de
        passe — aucun mot de passe provisoire.
      </p>
      {error ? <p className="text-sm text-rose-700">{error}</p> : null}
      {errors.length > 0 ? (
        <ul className="list-inside list-disc text-sm text-amber-800">
          {errors.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      ) : null}
      {links.length > 0 ? (
        <div className="space-y-2">
          {links.map((l) =>
            l.inviteUrl ? (
              <InviteLinkCopy key={l.email} url={l.inviteUrl} email={`${l.name} · ${l.email}`} />
            ) : (
              <p key={l.email} className="text-sm text-slate-600">
                {l.name} ({l.email}) — compte déjà actif.
              </p>
            ),
          )}
        </div>
      ) : null}
    </div>
  );
}
