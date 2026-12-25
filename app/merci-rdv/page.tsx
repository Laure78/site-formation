import Link from 'next/link';
import { CheckCircle, Mail, Home, BookOpen, Calendar } from 'lucide-react';
import { createPageMetadata } from '@/lib/seo';
import { LINKS } from '@/lib/internal-links';
import { buildGoogleCalendarUrl, formatRdvDateLong, formatRdvTime } from '@/lib/rdv-datetime';
import { CONTACT } from '@/lib/constants';
import { refreshMeetStatus } from '@/lib/booking/reservations';
import { topicLabel } from '@/lib/booking/topics';
import { MerciRdvPoll } from '@/components/booking/MerciRdvPoll';
import {
  SITE_RDV_DUREE_LONGUE,
  SITE_RDV_DUREE_MINUTES,
  siteRdvChoixLabel,
} from '@/lib/site-config';

export const metadata = createPageMetadata({
  title: 'Rendez-vous confirmé',
  description:
    'Votre rendez-vous est enregistré. Vous recevez un email de confirmation selon le mode choisi : visio ou téléphone.',
  path: '/merci-rdv',
  keywords: ['confirmation rendez-vous formation'],
  robots: { index: false, follow: false },
});

export default async function MerciRDVPage({
  searchParams,
}: {
  searchParams: Promise<{ t?: string; start?: string; prenom?: string; m?: string }>;
}) {
  const params = await searchParams;
  const token = params.t?.trim() || '';
  if (token) {
    return <NativeMerciRdv token={token} />;
  }
  return <LegacyMerciRdv start={params.start} prenom={params.prenom} manageToken={params.m} />;
}

async function NativeMerciRdv({ token }: { token: string }) {
  const appt = await refreshMeetStatus(token);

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
  const typeRdv = appt.type_rdv === 'telephone' ? 'telephone' : 'visio';
  const meetLink =
    typeRdv === 'visio' && appt.meet_status === 'success' && typeof appt.meet_link === 'string'
      ? appt.meet_link
      : null;
  const pending = typeRdv === 'visio' && !meetLink && !failed;
  const googleCalUrl = buildGoogleCalendarUrl({
    title: 'Rendez-vous Laure Olivié — Formation IA BTP',
    startIso,
    endIso,
    details:
      typeRdv === 'telephone'
        ? `Appel téléphonique${typeof appt.client_phone === 'string' && appt.client_phone ? ` — ${appt.client_phone}` : ''}`
        : meetLink
          ? `Visio : ${meetLink}`
          : 'Rendez-vous découverte formation IA BTP',
    location:
      typeRdv === 'telephone'
        ? typeof appt.client_phone === 'string'
          ? appt.client_phone
          : undefined
        : meetLink || undefined,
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
            {typeRdv === 'telephone'
              ? 'Vous allez recevoir une invitation par email. L’échange se fera par téléphone, au numéro indiqué lors de la réservation.'
              : failed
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
              <dd className="font-semibold text-slate-900">{SITE_RDV_DUREE_LONGUE}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Avec</dt>
              <dd className="font-semibold text-slate-900">Laure Olivié</dd>
            </div>
            <div>
              <dt className="text-slate-500">Mode</dt>
              <dd className="font-semibold text-slate-900">{siteRdvChoixLabel(typeRdv)}</dd>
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

function LegacyMerciRdv({
  start,
  prenom,
  manageToken,
}: {
  start?: string;
  prenom?: string;
  manageToken?: string;
}) {
  const firstName = prenom?.trim() || '';
  const startIso = start?.trim() || '';
  const token = manageToken?.trim() || '';

  const dateLabel = startIso ? formatRdvDateLong(startIso) : '';
  const timeLabel = startIso ? formatRdvTime(startIso) : '';
  const endIso = startIso
    ? new Date(new Date(startIso).getTime() + SITE_RDV_DUREE_MINUTES * 60_000).toISOString()
    : '';

  const googleCalUrl = startIso
    ? buildGoogleCalendarUrl({
        title: 'Rendez-vous Laure Olivié — Formation IA BTP',
        startIso,
        endIso,
        details: 'Échange découverte formation IA pour le BTP',
      })
    : null;

  const manageUrl = token ? `/rdv/${token}` : null;

  return (
    <div className="min-h-[60vh] bg-slate-50 px-4 py-16">
      <div className="mx-auto max-w-2xl">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm md:p-12">
          <div className="flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--accent)] text-white">
              <CheckCircle size={36} strokeWidth={1.5} />
            </div>
          </div>
          <h1 className="mt-6 text-center font-display text-2xl font-bold text-slate-900 md:text-2xl">
            Votre rendez-vous est confirmé
          </h1>
          <p className="mt-3 text-center text-slate-600">
            Merci{firstName ? ` ${firstName}` : ''}.
          </p>

          {dateLabel && (
            <div className="mt-6 rounded-xl border-2 border-[var(--accent)] bg-[var(--accent-soft)] p-5 text-center">
              <p className="text-sm font-medium text-slate-600">
                Votre rendez-vous avec Laure Olivié est bien enregistré pour :
              </p>
              <p className="mt-2 font-display text-lg font-bold capitalize text-slate-900">
                {dateLabel}
              </p>
              <p className="mt-1 font-display text-lg font-bold text-slate-900">à {timeLabel}</p>
              <p className="mt-1 text-sm text-slate-600">({SITE_RDV_DUREE_LONGUE})</p>
            </div>
          )}

          <p className="mt-6 text-center text-slate-600">
            Vous allez recevoir un email de confirmation avec toutes les informations utiles.
          </p>
          <p className="mt-4 text-center text-sm leading-relaxed text-slate-600">
            Pour préparer notre échange, vous pouvez simplement réfléchir au processus ou à la tâche
            qui vous fait perdre le plus de temps aujourd&apos;hui.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
            {googleCalUrl && (
              <a
                href={googleCalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 font-semibold text-white hover:bg-blue-700"
              >
                <Calendar size={18} strokeWidth={1.5} />
                Ajouter au calendrier
              </a>
            )}
            {manageUrl && (
              <>
                <Link
                  href={`${manageUrl}?action=modifier`}
                  className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-200 px-5 font-semibold text-slate-800 hover:bg-slate-50"
                >
                  Modifier le rendez-vous
                </Link>
                <Link
                  href={`${manageUrl}?action=annuler`}
                  className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-200 px-5 font-semibold text-slate-800 hover:bg-slate-50"
                >
                  Annuler le rendez-vous
                </Link>
              </>
            )}
          </div>

          <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-6 text-center">
            <p className="font-semibold text-slate-900">Une question avant notre échange ?</p>
            <a
              href={`mailto:${CONTACT.email}`}
              className="mt-3 inline-flex items-center gap-2 font-medium text-[var(--accent)] hover:underline"
            >
              <Mail size={18} strokeWidth={1.5} />
              {CONTACT.email}
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-center">
          <Link
            href={LINKS.formations}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-8 py-4 font-semibold text-white hover:bg-blue-700 sm:w-auto"
          >
            <BookOpen size={20} strokeWidth={1.5} />
            Voir le catalogue formations
          </Link>
          <Link
            href={LINKS.home}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[var(--accent)] bg-white px-8 py-4 font-semibold text-[var(--accent)] hover:bg-[var(--accent-soft)] sm:w-auto"
          >
            <Home size={20} strokeWidth={1.5} />
            Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    </div>
  );
}
