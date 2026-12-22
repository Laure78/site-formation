import { Suspense } from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { PlateformeBrandLogo } from '@/components/plateforme/PlateformeBrandLogo';
import { SITE_LOGO_TITLE } from '@/lib/photos';
import { createClient } from '@/lib/supabase/server';
import { createPageMetadata, SITE_CONFIG } from '@/lib/seo';
import { LINKS } from '@/lib/internal-links';
import {
  getProfileForAccessCheck,
  resolvePostAuthPath,
  type PostAuthPortal,
} from '@/lib/admin-access';
import { userHasExtranetTrainer } from '@/lib/extranet-formateurs/access';
import { mfaChallengePath, sessionNeedsMfaChallenge } from '@/lib/mfa';
import ConnexionClient from './ConnexionClient';

/** Query ?reset= / ?error= doivent être lus à chaque requête (pas de cache HTML). */
export const dynamic = 'force-dynamic';

const META_TITLE = 'Connexion — espace apprenant';
const META_DESCRIPTION =
  'Connectez-vous à votre espace apprenant OFC : supports et ressources de formation IA pour le BTP.';

export const metadata = createPageMetadata({
  title: META_TITLE,
  description: META_DESCRIPTION,
  path: LINKS.authConnexion,
  robots: { index: true, follow: true },
  openGraphTitle: META_TITLE,
  openGraphDescription: META_DESCRIPTION,
  openGraphType: 'website',
});

function getConnexionPageJsonLd() {
  const pageUrl = `${SITE_CONFIG.url}${LINKS.authConnexion}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: META_TITLE,
    description: META_DESCRIPTION,
    inLanguage: 'fr-FR',
    isPartOf: { '@id': `${SITE_CONFIG.url}#website` },
  };
}

function isAdminNextPath(next: string | null | undefined): boolean {
  if (!next) return false;
  const pathname = next.split('?')[0] ?? next;
  return pathname === '/admin' || pathname.startsWith('/admin/');
}

function parsePortal(raw: string | undefined): PostAuthPortal | undefined {
  if (raw === 'apprenant' || raw === 'formateur' || raw === 'admin') return raw;
  return undefined;
}

export default async function ConnexionPage({
  searchParams,
}: {
  searchParams: Promise<{ reset?: string; error?: string; reason?: string; next?: string; portal?: string }>;
}) {
  const params = await searchParams;
  const adminIntent = isAdminNextPath(params.next) || params.portal === 'admin';
  const portal = parsePortal(params.portal) ?? (adminIntent ? 'admin' : undefined);
  const defaultNext = adminIntent ? '/admin' : params.portal === 'apprenant' ? LINKS.espaceApprenant : null;
  const nextRaw = params.next ?? defaultNext;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user?.email && !params.reset && !params.error) {
    const profile = await getProfileForAccessCheck(user.id);
    const hasExtranetTrainer = await userHasExtranetTrainer(user.email, user.id);
    const destination = resolvePostAuthPath(nextRaw, profile, user.email, {
      hasExtranetTrainer,
      portal,
    });
    if (await sessionNeedsMfaChallenge(supabase)) {
      redirect(mfaChallengePath(destination));
    }
    redirect(destination);
  }

  return (
    <div className="flex min-h-full w-full flex-col bg-[#F2F2F2]">
      <JsonLd id="schema-auth-connexion" schema={getConnexionPageJsonLd()} />

      <div className="flex flex-1 flex-col items-center px-4 pb-6 pt-8 sm:px-6 sm:pt-10 md:pt-12">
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
        <Suspense
          fallback={
            <div
              className="w-full max-w-[440px] animate-pulse rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 shadow-sm"
              aria-live="polite"
            >
              Chargement…
            </div>
          }
        >
          <ConnexionClient
            adminMode={adminIntent}
            initialPortal={params.portal ?? null}
            initialNext={params.next ?? null}
            initialError={params.error ?? null}
            initialReason={params.reason ?? null}
            initialReset={params.reset ?? null}
          />
        </Suspense>
      </div>
    </div>
  );
}
