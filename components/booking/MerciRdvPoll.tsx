'use client';

import { useEffect, useState } from 'react';

export function MerciRdvPoll({ token }: { token: string }) {
  const [meetLink, setMeetLink] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    let tries = 0;
    const tick = async () => {
      tries += 1;
      try {
        const res = await fetch(`/api/booking/status?t=${encodeURIComponent(token)}`);
        const json = (await res.json()) as { meetLink?: string | null };
        if (!cancelled && json.meetLink) {
          setMeetLink(json.meetLink);
          window.location.reload();
        }
      } catch {
        /* ignore */
      }
      if (!cancelled && tries < 8 && !meetLink) {
        window.setTimeout(() => {
          void tick();
        }, 2500);
      }
    };
    void tick();
    return () => {
      cancelled = true;
    };
  }, [token, meetLink]);

  if (meetLink) {
    return (
      <p className="mt-4 text-center text-sm">
        <a href={meetLink} className="font-semibold text-[#377CF3]">
          Rejoindre la visioconférence
        </a>
      </p>
    );
  }
  return <p className="mt-4 text-center text-sm text-slate-500">Vérification du lien Google Meet…</p>;
}
