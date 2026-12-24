import Link from 'next/link';
import { createPageMetadata } from '@/lib/seo';
import { LINKS } from '@/lib/internal-links';
import { buildGoogleCalendarUrl, formatRdvDateLong, formatRdvTime } from '@/lib/rdv-datetime';
import { CONTACT } from '@/lib/constants';
import { refreshMeetStatus } from '@/lib/booking/reservations';
import { topicLabel } from '@/lib/booking/topics';
import { MerciRdvPoll } from '@/components/booking/MerciRdvPoll';

export const metadata = createPageMetadata({
  title: 'Rendez-vous confirmé',
  description:
    'Votre rendez-vous est enregistré. Vous recevez un email de confirmation avec le lien Google Meet.',
  path: '/merci-rdv',
  robots: { index: false, follow: false },
});

export default async function MerciRDVPage({
  searchParams,
}: {
  searchParams: Promise<{ t?: string }>;
}) {
  const { t } = await searchParams;
  const token = t?.trim() || '';
  const appt = token ? await refreshMeetStatus(token) : null;

  if (!appt) {
    return (
      <div className="min-h-[60vh] bg-slate-50 px-4 py-16">
        <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <h1 className="font-display text-2xl font-bold text-slate-900">Confirmation introuvable</h1>
          <p className="mt-3 text-slate-600">
            Ce lien de confirmation est incomplet ou n&apos;est plus valide. Consultez l&apos;email reçu après
            la réservation.
          </p>
          <Link href={LINKS.prendreRdv} className="mt-6 inline-flex min-h-11 items-center text-[#377CF3]">
            Retour à la prise de rendez-vous
          </Link>
        </div>
      </div>
    );
  }

  if (appt.status === 'annule') {
    return (
      <div className="min-h-[60vh] bg-slate-50 px-4 py-16">
        <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <h1 className="font-display text-2xl font-bold text-slate-900">Rendez-vous annulé</h1>
          <p className="mt-3 text-slate-600">Ce créneau n&apos;est plus actif.</p>
          <Link href={LINKS.prendreRdv} className="mt-6 inline-flex min-h-11 items-center text-[#377CF3]">
            Réserver un nouveau rendez-vous
          </Link>
        </div>
      </div>
    );
  }

  const startIso = String(appt.start_at);
  const endIso = String(appt.end_at);
  const failed = appt.status === 'echec' || appt.status === 'sync_a_verifier';
  const meetLink = appt.meet_status === 'success' && typeof appt.meet_link === 'string' ? appt.meet_link : null;
  const pending = !meetLink && !failed;
  const googleCalUrl = buildGoogleCalendarUrl({
    title: 'Rendez-vous Laure Olivié — Formation IA BTP',
    startIso,
    endIso,
    details: meetLink ? `Visio : ${meetLink}` : 'Rendez-vous découverte formation IA BTP',
    location: meetLink || undefined,
  });

  return (
    <div className="min-h-[60vh] bg-slate-50 px-4 py-16">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm md:p-12">
          <h1 className="text-center font-display text-2xl font-bold text-slate-900">
            {failed ? 'Votre rendez-vous est en cours de vérification.' : 'Votre rendez-vous est confirmé.'}
          </h1>
          <p className="mt-3 text-center text-slate-600">Merci pour votre réservation.</p>
          <p className="mt-3 text-center text-slate-600">
            {failed
              ? "Le lien Google Meet n'est pas encore disponible. Aucun lien n'est communiqué tant qu'il n'est pas confirmé. L'équipe a été informée."
              : pending
                ? "Le lien Google Meet est en cours de génération. Cette page se met à jour dès qu'il est disponible."
                : 'Vous allez recevoir une invitation par email avec votre lien de visioconférence Google Meet.'}
          </p>

          <dl className="mt-6 space-y-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 text-sm">
            <div>
              <dt className="text-slate-500">Date</dt>
              <dd className="font-semibold capitalize text-slate-900">{formatRdvDateLong(startIso)}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Heure</dt>
              <dd className="font-semibold text-slate-900">{formatRdvTime(startIso)} (heure de Paris)</dd>
            </div>
            <div>
              <dt className="text-slate-500">Durée</dt>
              <dd className="font-semibold text-slate-900">30 minutes</dd>
            </div>
            <div>
              <dt className="text-slate-500">Avec</dt>
              <dd className="font-semibold text-slate-900">Laure Olivié</dd>
            </div>
            <div>
              <dt className="text-slate-500">Sujet</dt>
              <dd className="font-semibold text-slate-900">
                {topicLabel(typeof appt.topic === 'string' ? appt.topic : null)}
              </dd>
            </div>
          </dl>

          {pending ? <MerciRdvPoll token={token} /> : null}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
            {meetLink ? (
              <a
                href={meetLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-[8px] bg-[#377CF3] px-5 font-semibold text-white"
              >
                Rejoindre la visioconférence
              </a>
            ) : null}
            <a
              href={googleCalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-[8px] border border-slate-200 px-5 font-semibold text-slate-800"
            >
              Ajouter à mon agenda
            </a>
            <Link
              href={`/rdv/${token}?action=modifier`}
              className="inline-flex min-h-11 items-center justify-center rounded-[8px] border border-slate-200 px-5 font-semibold text-slate-800"
            >
              Modifier mon rendez-vous
            </Link>
            <Link
              href={`/rdv/${token}?action=annuler`}
              className="inline-flex min-h-11 items-center justify-center rounded-[8px] border border-slate-200 px-5 font-semibold text-slate-800"
            >
              Annuler mon rendez-vous
            </Link>
          </div>

          <p className="mt-8 text-center text-sm text-slate-600">
            Une question ?{' '}
            <a href={`mailto:${CONTACT.email}`} className="font-medium text-[#377CF3]">
              {CONTACT.email}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
