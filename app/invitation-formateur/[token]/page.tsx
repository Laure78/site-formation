import Link from 'next/link';
import type { Metadata } from 'next';
import { createAdminClient } from '@/lib/supabase/admin';
import { getTrainerInvitationByToken } from '@/lib/trainer-invitation';
import { InvitationFormateurAcceptForm } from './InvitationFormateurAcceptForm';
import { LINKS } from '@/lib/internal-links';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
  title: 'Activation espace formateur',
};

export default async function InvitationFormateurPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const invitation = await getTrainerInvitationByToken(token);

  if (
    !invitation ||
    invitation.accepted_at ||
    invitation.revoked_at ||
    new Date(invitation.expires_at) <= new Date()
  ) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold text-slate-900">
          Ce lien d&apos;invitation n&apos;est plus valide ou a expiré.
        </h1>
        <p className="mt-4 text-slate-600">
          Demandez un nouveau lien à OFC Création d&apos;Entreprise, ou connectez-vous si votre
          espace est déjà activé.
        </p>
        <p className="mt-6 text-sm">
          <Link href={LINKS.authConnexion} className="font-medium text-[#377CF3] hover:underline">
            Se connecter
          </Link>
        </p>
      </div>
    );
  }

  let alreadyActive = false;
  if (process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const admin = createAdminClient();
    const { data: profile } = await admin
      .from('profiles')
      .select('account_status')
      .eq('email', invitation.email)
      .maybeSingle();
    alreadyActive = profile?.account_status === 'active' || profile?.account_status == null;
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-16">
      <h1 className="font-display text-2xl font-bold text-slate-900">Activez votre espace formateur</h1>
      <p className="mt-3 text-slate-600">
        Ce lien personnel ne s’active qu’après votre confirmation. L’ouverture de la page ne suffit
        pas.
      </p>
      <div className="mt-8">
        <InvitationFormateurAcceptForm
          token={token}
          emailHint={invitation.email}
          alreadyActive={alreadyActive}
        />
      </div>
    </div>
  );
}
