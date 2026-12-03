import Link from 'next/link';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { LINKS } from '@/lib/internal-links';
import { createPageMetadata, SITE_CONFIG } from '@/lib/seo';

const PAGE_PATH = LINKS.nousRejoindreMerci;
const PAGE_URL = `${SITE_CONFIG.url.replace(/\/$/, '')}${PAGE_PATH}`;

export const metadata = createPageMetadata({
  title: 'Candidature envoyée — formateur IA BTP',
  description:
    'Votre candidature formateur indépendant IA BTP a bien été transmise à organisme de formation Laure Olivié.',
  path: PAGE_PATH,
  robots: { index: false, follow: false },
});

export default function NousRejoindreMerciPage() {
  return (
    <div className="ofc-page-article ofc-page-article--narrow">
      <BreadcrumbJsonLd
        items={[
          { name: 'Accueil', url: SITE_CONFIG.url },
          { name: 'Nous rejoindre', url: `${SITE_CONFIG.url.replace(/\/$/, '')}${LINKS.nousRejoindre}` },
          { name: 'Candidature envoyée', url: PAGE_URL },
        ]}
        id="schema-breadcrumb-nous-rejoindre-merci"
      />

      <div
        className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-6 text-center sm:p-10"
        role="status"
      >
        <h1 className="font-display text-2xl font-bold text-slate-900 md:text-[1.75rem]">
          Candidature envoyée
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base font-medium leading-relaxed text-slate-900">
          Votre candidature a bien été reçue. Merci pour votre intérêt pour{' '}
          <strong className="font-semibold">
            Laure Olivié, organisme de formation spécialisé dans l’intelligence artificielle appliquée au BTP.
          </strong>
        </p>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600">
          Nous examinons chaque candidature avec attention et vous recontactons si votre profil correspond aux
          parcours en cours de constitution.
        </p>
      </div>

      <p className="mt-10 text-center text-sm text-slate-600">
        <Link href={LINKS.nousRejoindre} className="font-medium text-[#377CF3] underline">
          Retour à la page recrutement
        </Link>
      </p>
    </div>
  );
}
