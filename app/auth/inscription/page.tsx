'use client';

import Link from 'next/link';
import { PlateformeBrandLogo } from '@/components/plateforme/PlateformeBrandLogo';
import { SITE_LOGO_TITLE } from '@/lib/photos';
import { LINKS } from '@/lib/internal-links';

export default function InscriptionPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-8 md:py-16">
      <Link
        href={LINKS.home}
        className="mb-8 inline-flex outline-offset-4 focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#377CF3]"
        title={SITE_LOGO_TITLE}
      >
        <PlateformeBrandLogo
          priority
          className="h-10 w-auto max-w-[13rem] object-contain sm:h-11 sm:max-w-[15rem]"
        />
      </Link>
      <h1 className="font-display text-2xl font-bold">Inscription</h1>
      <p className="mt-2 text-slate-600">Crée ton compte pour accéder aux formations</p>

      <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-6">
        <p className="text-slate-700">
          Les comptes sont créés lors d&apos;un <strong>achat de formation</strong> ou sur <strong>invitation</strong> par Laure.
        </p>
        <p className="mt-3 text-sm text-slate-600">
          Vous avez déjà un compte ou une invitation ? Connectez-vous pour accéder à l&apos;espace apprenant.
        </p>
      </div>

      <Link
        href="/auth/connexion"
        className="mt-6 flex w-full items-center justify-center rounded-xl bg-[var(--accent)] py-3 font-semibold text-white hover:bg-blue-700"
      >
        Se connecter
      </Link>

      <p className="mt-6 text-center text-sm text-slate-600">
        Une question ?{' '}
        <a href="mailto:contact@laureolivie.fr" className="font-medium text-[var(--accent)] hover:underline">
          contact@laureolivie.fr
        </a>
      </p>
    </div>
  );
}
