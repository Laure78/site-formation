import Link from 'next/link';
import { Calendar, Clock, Coins, MapPin } from 'lucide-react';
import { formatSessionDateFr } from '@/lib/session-date-format';
import { libelleTarifParticipantCatalogue } from '@/lib/tarifs-catalogue-participant';
import { contactInscriptionSessionHref } from '@/lib/contact-href';
import { datesLieuxSessionLieu } from '@/lib/dates-lieux/lieu';
import type { DatesLieuxSessionRow } from '@/lib/dates-lieux/types';
import { OFC_CTA_PRIMARY } from '@/lib/ofc-interaction-classes';
import { getDatesLieuxFormationIcon } from '@/lib/dates-lieux/formation-card-icon';

export function DatesLieuxSessionsList({ sessions }: { sessions: DatesLieuxSessionRow[] }) {
  if (!sessions.length) return null;

  return (
    <section id="prochaines-sessions" className="scroll-mt-24" aria-labelledby="dates-lieux-sessions-h2">
      <div className="mx-auto max-w-[80rem] ofc-px py-12 lg:py-16">
        <h2 id="dates-lieux-sessions-h2" className="font-display text-2xl font-bold text-[#101936] md:text-3xl">
          Les prochaines sessions
        </h2>
        <p className="mt-2 max-w-3xl text-slate-600">
          Sessions collectives en présentiel à Paris 12e. Les sessions passées ne sont plus affichées.
        </p>
        <ul className="mt-8 space-y-4">
          {sessions.map((item) => {
            const Icon = getDatesLieuxFormationIcon(item.formationCode);
            const horaires = item.scheduleText?.trim() || item.dureeLabel;
            return (
              <li
                key={item.id}
                className="flex flex-col gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:gap-5 sm:p-5"
              >
                <span
                  className="mx-auto flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#377CF3] sm:mx-0"
                  aria-hidden
                >
                  <Icon className="h-7 w-7" strokeWidth={1.5} />
                </span>
                <div className="min-w-0 flex-1">
                  <Link
                    href={item.formationHref}
                    className="font-display text-lg font-bold leading-snug text-[#101936] hover:text-[#377CF3]"
                  >
                    {item.formationTitle}
                  </Link>
                  <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-600">
                    <li className="inline-flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 shrink-0 text-slate-400" aria-hidden />
                      {formatSessionDateFr(item.sessionDate)}
                    </li>
                    <li className="inline-flex items-center gap-1.5">
                      <Clock className="h-4 w-4 shrink-0 text-slate-400" aria-hidden />
                      {horaires}
                    </li>
                    <li className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 shrink-0 text-slate-400" aria-hidden />
                      {datesLieuxSessionLieu(item)}
                    </li>
                    <li className="inline-flex items-center gap-1.5">
                      <Coins className="h-4 w-4 shrink-0 text-slate-400" aria-hidden />
                      {libelleTarifParticipantCatalogue(item.tarifParticipantHt)}
                    </li>
                  </ul>
                </div>
                <div className="flex shrink-0 sm:items-end">
                  <Link
                    href={contactInscriptionSessionHref({
                      formation: item.formationTitle,
                      date: item.sessionDate,
                    })}
                    className={`${OFC_CTA_PRIMARY} inline-flex min-h-11 w-full items-center justify-center rounded-[8px] px-5 py-2.5 text-sm font-semibold sm:w-auto`}
                  >
                    S&apos;inscrire
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
