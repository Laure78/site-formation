'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { useBookingModal } from '@/components/booking/BookingModalProvider';
import { formatRdvDateLong, formatRdvTime } from '@/lib/rdv-datetime';
import { SITE_RDV_DUREE_LONGUE, SITE_RDV_MODE_LABEL } from '@/lib/site-config';

type Slot = { startAt: string; endAt: string; label: string };

export function NextAvailabilityBlock() {
  const modal = useBookingModal();
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [ready, setReady] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 12000);
    fetch('/api/booking/next-slots', { signal: controller.signal })
      .then((r) => r.json())
      .then((json: { ready?: boolean; slots?: Slot[] }) => {
        setReady(Boolean(json.ready));
        setSlots(json.slots ?? []);
      })
      .catch(() => {
        setReady(false);
        setSlots([]);
      })
      .finally(() => window.clearTimeout(timeout));
    return () => {
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, []);

  return (
    <section className="border-t border-slate-100 bg-white" aria-labelledby="prochaines-dispos">
      <div className="mx-auto w-full max-w-5xl px-4 py-10">
        <h2 id="prochaines-dispos" className="font-display text-xl font-bold text-slate-900 md:text-2xl">
          Mes prochaines disponibilités
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
          Réservez {SITE_RDV_DUREE_LONGUE} en {SITE_RDV_MODE_LABEL} pour échanger sur votre projet de formation IA BTP.
        </p>
        {slots === null ? (
          <p className="mt-4 text-sm text-slate-500">Chargement des créneaux…</p>
        ) : !ready || slots.length === 0 ? (
          <p className="mt-4 text-sm text-slate-600">
            Les créneaux ne sont pas affichés pour le moment.{' '}
            <Link href={LINKS.prendreRdv} className={OFC_LINK}>
              Voir la page de prise de rendez-vous
            </Link>
            {' · '}
            <Link href={LINKS.contact} className={OFC_LINK}>
              Nous écrire
            </Link>
          </p>
        ) : (
          <ul className="mt-5 grid gap-3 sm:grid-cols-3">
            {slots.map((slot) => (
              <li key={slot.startAt}>
                <button
                  type="button"
                  className="flex min-h-14 w-full flex-col items-start rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-left hover:border-[#377CF3]"
                  onClick={() => modal?.openBooking({ src: 'accueil-prochaines-dispos', startAt: slot.startAt })}
                >
                  <span className="text-sm font-semibold capitalize text-slate-900">{formatRdvDateLong(slot.startAt)}</span>
                  <span className="text-sm text-slate-600">{formatRdvTime(slot.startAt)}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-5">
          <Link
            href={LINKS.prendreRdv}
            className="inline-flex min-h-11 items-center rounded-[8px] border border-[#377CF3] px-4 text-sm font-semibold text-[#377CF3]"
          >
            Voir toutes les disponibilités
          </Link>
        </p>
      </div>
    </section>
  );
}
