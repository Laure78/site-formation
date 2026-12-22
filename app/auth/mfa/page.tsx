import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { createPageMetadata } from '@/lib/seo';
import { sanitizeInternalPath } from '@/lib/sanitize-internal-path';
import { sessionNeedsMfaChallenge } from '@/lib/mfa';
import { LINKS } from '@/lib/internal-links';
import { PlateformeBrandLogo } from '@/components/plateforme/PlateformeBrandLogo';
import { SITE_LOGO_TITLE } from '@/lib/photos';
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
        <Link
          href={LINKS.home}
          className="mb-8 outline-offset-4 focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#377CF3]"
          title={SITE_LOGO_TITLE}
        >
          <PlateformeBrandLogo
            priority
            className="mx-auto h-10 w-auto max-w-[13rem] object-contain sm:h-11 sm:max-w-[15rem]"
          />
        </Link>
        <MfaChallengeClient nextPath={destination} />
      </div>
    </div>
  );
}
