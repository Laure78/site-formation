'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { inviteExtranetTrainerAction } from '@/app/admin/formateurs/actions';
import { revokeLearnerInvitationAction } from '@/app/admin/apprenants/actions';
import type { InvitationCenterRow } from '@/lib/admin/invitations-list';

export function InvitationRowActions({ row }: { row: InvitationCenterRow }) {
  const router = useRouter();
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const canResend = row.displayStatus === 'pending' || row.displayStatus === 'expired' || row.displayStatus === 'send_failed';
  const canRevoke = row.displayStatus === 'pending' || row.displayStatus === 'send_failed';

  async function resendLearner() {
    if (!row.formationId) {
      setMsg('Formation manquante');
      return;
    }
    setLoading(true);
    setMsg(null);
    try {
      const res = await fetch('/api/admin/apprenants', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: row.email,
          firstName: row.firstName || 'Apprenant',
          lastName: row.lastName || '—',
          formationId: row.formationId,
          action: 'resend',
          invitationId: row.id,
        }),
      });
      const data = await res.json();
      setMsg(res.ok ? data.message ?? 'Nouveau lien généré.' : data.error ?? 'Renvoi impossible.');
      if (res.ok) router.refresh();
    } catch {
      setMsg('Connexion impossible');
    } finally {
      setLoading(false);
    }
  }

  async function trainerAction(action: 'resend' | 'revoke') {
    if (!row.trainerId) return;
    setLoading(true);
    setMsg(null);
    const fd = new FormData();
    fd.set('email', row.email);
    fd.set('first_name', row.firstName ?? '');
    fd.set('last_name', row.lastName ?? '');
    fd.set('trainer_id', row.trainerId);
    fd.set('action', action);
    const res = await inviteExtranetTrainerAction(fd);
    setMsg(res.ok ? res.message ?? 'Action enregistrée.' : res.error ?? 'Action impossible.');
    if (res.ok) router.refresh();
    setLoading(false);
  }

  return (
    <div className="flex flex-col items-start gap-1">
      <div className="flex flex-wrap gap-2">
        {canResend ? (
          <button
            type="button"
            disabled={loading}
            onClick={() => (row.source === 'formateur' ? trainerAction('resend') : resendLearner())}
            className="rounded-lg border border-[#377CF3] px-2.5 py-1 text-xs font-semibold text-[#377CF3] disabled:opacity-50"
          >
            Renvoyer
          </button>
        ) : null}
        {canRevoke ? (
          <button
            type="button"
            disabled={loading}
            onClick={() =>
              row.source === 'formateur'
                ? trainerAction('revoke')
                : (async () => {
                    setLoading(true);
                    const res = await revokeLearnerInvitationAction(row.id);
                    setMsg(res.ok ? 'Invitation révoquée.' : res.error ?? 'Révocation impossible.');
                    if (res.ok) router.refresh();
                    setLoading(false);
                  })()
            }
            className="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-700 disabled:opacity-50"
          >
            Révoquer
          </button>
        ) : null}
      </div>
      {msg ? (
        <p className="max-w-[220px] text-xs text-slate-600" role="status">
          {msg}
        </p>
      ) : null}
    </div>
  );
}
