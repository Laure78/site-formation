'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  setEnrollmentStatusAction,
  setLearnerAccountStatusAction,
} from '@/app/admin/apprenants/actions';

export function SuspendAccountButton({
  userId,
  disabled,
}: {
  userId: string;
  disabled: boolean;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  return (
    <button
      type="button"
      disabled={loading}
      className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
      onClick={() => {
        const next = disabled ? 'active' : 'disabled';
        const label = disabled ? 'réactiver ce compte' : 'suspendre ce compte';
        if (!confirm(`Confirmer : ${label} ?`)) return;
        setLoading(true);
        void setLearnerAccountStatusAction(userId, next).then((res) => {
          setLoading(false);
          if (!res.ok) alert(res.error);
          else router.refresh();
        });
      }}
    >
      {disabled ? 'Réactiver le compte' : 'Suspendre le compte'}
    </button>
  );
}

export function EnrollmentStatusButton({
  userId,
  courseId,
  cancelled,
}: {
  userId: string;
  courseId: string;
  cancelled: boolean;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  return (
    <button
      type="button"
      disabled={loading}
      className="text-sm font-medium text-[#377CF3] hover:underline"
      onClick={() => {
        const next = cancelled ? 'active' : 'cancelled';
        if (!confirm(cancelled ? 'Réactiver cette inscription ?' : 'Suspendre cette inscription ?')) return;
        setLoading(true);
        void setEnrollmentStatusAction(userId, courseId, next).then((res) => {
          setLoading(false);
          if (!res.ok) alert(res.error);
          else router.refresh();
        });
      }}
    >
      {cancelled ? 'Réactiver l’inscription' : 'Suspendre l’inscription'}
    </button>
  );
}
