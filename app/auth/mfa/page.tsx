import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { createPageMetadata } from '@/lib/seo';
import { sanitizeInternalPath } from '@/lib/sanitize-internal-path';
import { sessionNeedsMfaChallenge } from '@/lib/mfa';
import { LINKS } from '@/lib/internal-links';
import MfaChallengeClient from './MfaChallengeClient';

export const dynamic = 'force-dynamic';

export const metadata = createPageMetadata({
  title: 'Vérification en deux étapes',
  description:
    'Saisissez le code à 6 chiffres de votre application d’authentification pour terminer la connexion à votre espace OFC.',
  path: LINKS.authMfa,
  robots: { index: false, follow: false },
});

export default async function AuthMfaPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect(`${LINKS.authConnexion}?next=${encodeURIComponent(params.next || '/admin')}`);
  }

  const destination = sanitizeInternalPath(params.next) ?? '/admin';
  if (!(await sessionNeedsMfaChallenge(supabase))) {
    redirect(destination);
  }

  return (
    <div className="flex min-h-full w-full flex-col bg-[#F2F2F2]">
      <div className="flex flex-1 flex-col items-center px-4 pb-6 pt-10">
        <MfaChallengeClient nextPath={destination} />
      </div>
    </div>
  );
}
