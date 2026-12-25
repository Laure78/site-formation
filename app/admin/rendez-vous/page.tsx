import Link from 'next/link';
import { createAdminClient } from '@/lib/supabase/admin';
import { getGoogleConnectionPublic } from '@/lib/booking/google-client';
import { formatRdvDateTimeLong, parisDateKey } from '@/lib/rdv-datetime';
import { addParisDays, parisWallTimeToUtc } from '@/lib/booking/paris-time';
import { BookingAdminAgenda, type AdminAppointmentRow, type AdminExceptionRow } from './BookingAdminAgenda';

export default async function AdminRendezVousPage() {
  const google = await getGoogleConnectionPublic();
  let rows: Record<string, unknown>[] = [];
  let exceptions: AdminExceptionRow[] = [];
  let schemaReady = true;
  try {
    const supabase = createAdminClient();
    const full = await supabase
      .from('appointments')
      .select('id, start_at, end_at, client_name, client_email, client_phone, status, meet_link, type_rdv, google_sync_error')
      .order('start_at', { ascending: true })
      .limit(300);
    const fallback = full.error
      ? await supabase
          .from('appointments')
          .select('id, start_at, end_at, client_name, client_email, client_phone, status, meet_link, type_rdv')
          .order('start_at', { ascending: true })
          .limit(300)
      : full;
    if (full.error) schemaReady = false;
    rows = ((fallback.data ?? []) as Record<string, unknown>[]).filter(
      (r) => String(r.client_email) !== 'hold-reschedule@invalid.local',
    );
    const ex = await supabase
      .from('booking_exceptions')
      .select('id, kind, starts_at, ends_at, note')
      .order('starts_at', { ascending: true })
      .limit(100);
    exceptions = (ex.data ?? []) as AdminExceptionRow[];
  } catch {
    schemaReady = false;
  }

  const today = parisDateKey();
  const weekEnd = addParisDays(today, 7);
  const todayStart = parisWallTimeToUtc(today, '00:00').toISOString();
  const tomorrowStart = parisWallTimeToUtc(addParisDays(today, 1), '00:00').toISOString();
  const weekEndIso = parisWallTimeToUtc(weekEnd, '00:00').toISOString();

  const todayRows = rows.filter((r) => String(r.start_at) >= todayStart && String(r.start_at) < tomorrowStart && r.status !== 'annule');
  const weekRows = rows.filter((r) => String(r.start_at) >= todayStart && String(r.start_at) < weekEndIso && r.status !== 'annule');
  const pending = rows.filter((r) => ['temporaire', 'creation', 'attente_meet', 'sync_a_verifier'].includes(String(r.status)));
  const cancelled = rows.filter((r) => r.status === 'annule');
  const errors = rows.filter((r) => r.status === 'sync_a_verifier' || r.google_sync_error);
  const upcoming = rows
    .filter((r) => String(r.start_at) >= todayStart && r.status !== 'annule')
    .slice(0, 8);

  return (
    <div className="p-4 md:p-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">Rendez-vous</h1>
          <p className="mt-1 text-sm text-slate-600">Pilotage des rendez-vous découverte (visio ou téléphone) et de l&apos;agenda Google.</p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/rendez-vous/parametres" className="inline-flex min-h-11 items-center rounded-lg border border-slate-200 px-4 text-sm font-semibold">
            Paramètres
          </Link>
          <Link href="/admin/disponibilites" className="inline-flex min-h-11 items-center rounded-lg border border-slate-200 px-4 text-sm font-semibold">
            Horaires
          </Link>
        </div>
      </div>

      {!schemaReady && (
        <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          La migration 099_booking_v2 n&apos;est pas encore appliquée. Les colonnes avancées peuvent manquer.
        </p>
      )}

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Stat label="Aujourd'hui" value={todayRows.length} />
        <Stat label="Cette semaine" value={weekRows.length} />
        <Stat label="En attente / sync" value={pending.length} />
        <Stat label="Annulations" value={cancelled.length} />
        <Stat label="Erreurs de sync" value={errors.length} />
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Google Agenda</p>
          <p className="mt-1 font-semibold text-slate-900">{google.status}</p>
          <p className="mt-1 text-sm text-slate-600">{google.accountEmail || google.writeCalendarId || 'Non connecté'}</p>
        </div>
      </div>

      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="font-display text-lg font-semibold text-slate-900">Prochains rendez-vous</h2>
        {upcoming.length === 0 ? (
          <p className="mt-3 text-sm text-slate-600">Aucun rendez-vous à venir.</p>
        ) : (
          <ul className="mt-3 divide-y divide-slate-100">
            {upcoming.map((r) => (
              <li key={String(r.id)} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                <span className="font-medium text-slate-900">{formatAdminWhen(String(r.start_at))}</span>
                <span className="text-slate-600">
                  {String(r.client_name ?? '')}
                  {r.client_email ? ` · ${String(r.client_email)}` : ''}
                </span>
                {r.type_rdv === 'telephone' ? (
                  <span className="text-slate-600">
                    Téléphone{typeof r.client_phone === 'string' && r.client_phone ? ` · ${r.client_phone}` : ''}
                  </span>
                ) : typeof r.meet_link === 'string' && r.meet_link ? (
                  <a href={r.meet_link} className="font-semibold text-[#377CF3]" target="_blank" rel="noreferrer">
                    Google Meet
                  </a>
                ) : (
                  <span className="text-slate-400">Meet indisponible</span>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <BookingAdminAgenda
        appointments={rows.map(
          (r): AdminAppointmentRow => ({
            id: String(r.id),
            start_at: String(r.start_at),
            end_at: String(r.end_at),
            client_name: String(r.client_name ?? ''),
            client_email: String(r.client_email ?? ''),
            status: String(r.status ?? ''),
            meet_link: typeof r.meet_link === 'string' ? r.meet_link : null,
            type_rdv: typeof r.type_rdv === 'string' ? r.type_rdv : null,
            client_phone: typeof r.client_phone === 'string' ? r.client_phone : null,
          }),
        )}
        exceptions={exceptions}
      />
    </div>
  );
}

function formatAdminWhen(iso: string): string {
  return formatRdvDateTimeLong(iso);
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
    </div>
  );
}
