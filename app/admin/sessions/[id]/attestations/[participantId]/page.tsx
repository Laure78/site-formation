import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireAdminAccess } from '@/lib/admin-access';
import { createAdminClient } from '@/lib/supabase/admin';
import { adminSessionPath } from '@/lib/internal-links';
import { SITE, siteAdresseLigne } from '@/lib/site-config';
import { PrintButton } from '@/components/PrintButton';

export const metadata = {
  title: 'Attestation de session | Admin',
};

export default async function AdminSessionAttestationPage({
  params,
}: {
  params: Promise<{ id: string; participantId: string }>;
}) {
  const access = await requireAdminAccess();
  if (!access.ok) return null;

  const { id, participantId } = await params;
  const supabase = createAdminClient();

  const { data: certificate } = await supabase
    .from('training_session_certificates')
    .select('id, status, generated_at, session_id, participant_id')
    .eq('session_id', id)
    .eq('participant_id', participantId)
    .maybeSingle();

  if (!certificate || certificate.status === 'a_generer') notFound();

  const { data: session } = await supabase
    .from('training_sessions')
    .select('id, name, reference, starts_on, ends_on, duration_hours, location_city, program:training_programs(title)')
    .eq('id', id)
    .maybeSingle();
  if (!session) notFound();

  const { data: participant } = await supabase
    .from('training_session_participants')
    .select('id, person:training_people(first_name, last_name, email)')
    .eq('id', participantId)
    .eq('session_id', id)
    .maybeSingle();
  if (!participant) notFound();

  const person = Array.isArray(participant.person) ? participant.person[0] : participant.person;
  const program = Array.isArray(session.program) ? session.program[0] : session.program;
  const name = person ? `${person.first_name} ${person.last_name}` : 'Participant';
  const duration = session.duration_hours
    ? `${session.duration_hours} heure${Number(session.duration_hours) > 1 ? 's' : ''}`
    : 'durée indiquée au programme';
  const generated = certificate.generated_at
    ? new Date(certificate.generated_at).toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      })
    : new Date().toLocaleDateString('fr-FR');

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-6 flex items-center gap-4 print:hidden">
        <Link
          href={`${adminSessionPath(id)}?tab=attestations`}
          className="text-sm font-medium text-[#377CF3] hover:underline"
        >
          Retour aux attestations
        </Link>
        <div className="ml-auto">
          <PrintButton />
        </div>
      </div>

      <article className="rounded-2xl border border-slate-200 bg-white p-8 print:border-0 print:p-0">
        <p className="text-center text-xs uppercase tracking-wide text-slate-500">
          {SITE.raisonSociale} — {SITE.marque}
        </p>
        <h1 className="mt-3 text-center font-display text-2xl font-bold text-slate-900">
          Attestation de suivi de formation
        </h1>
        <p className="mt-2 text-center text-sm text-slate-600">
          Document de suivi. Une présence n’est pas une signature. Relecture humaine obligatoire.
        </p>

        <div className="mt-10 space-y-4 text-slate-700">
          <p>
            L’organisme {SITE.raisonSociale} ({SITE.marque}) atteste que :
          </p>
          <p className="text-center text-lg font-semibold text-slate-900">{name}</p>
          <p>a été inscrit à la session :</p>
          <p className="text-center text-lg font-semibold text-[#377CF3]">{session.name}</p>
          <p>
            Programme : {program?.title ?? 'Formation IA BTP'} · référence {session.reference}
          </p>
          <p>
            Dates : {session.starts_on ?? '—'}
            {session.ends_on && session.ends_on !== session.starts_on ? ` au ${session.ends_on}` : ''}
            {session.location_city ? ` · ${session.location_city}` : ''}
          </p>
          <p>Durée prévue : {duration}. Modalité : présentiel.</p>
          <p className="text-sm text-slate-600">
            Cette attestation constate l’inscription et la génération administrative du document. Elle
            ne remplace pas la feuille d’émargement, ni une signature, ni une évaluation des acquis.
          </p>
        </div>

        <div className="mt-12 flex justify-between text-sm">
          <div>
            <p className="text-slate-500">Émise le {generated}</p>
          </div>
          <div className="text-right">
            <p className="font-medium text-slate-800">{SITE.raisonSociale}</p>
            <p className="text-slate-500">{siteAdresseLigne()}</p>
            <p className="text-slate-500">SIRET {SITE.siretSiege}</p>
            <p className="text-slate-500">Qualiopi n° {SITE.qualiopi.numero}</p>
          </div>
        </div>
      </article>

      <p className="mt-6 text-center text-sm text-slate-500 print:hidden">
        Utilisez Imprimer puis « Enregistrer au format PDF ». Aucun e-mail n’est envoyé depuis cette page.
      </p>
    </div>
  );
}
