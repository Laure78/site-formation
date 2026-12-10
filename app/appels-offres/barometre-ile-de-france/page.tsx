import Link from 'next/link';
import { EnBref } from '@/app/components/EnBref';
import { AoEncartIa } from '@/components/appels-offres/AoEncartIa';
import { AoSourcesMention } from '@/components/appels-offres/AoSourcesMention';
import { CtaVisio } from '@/components/CtaVisio';
import { AO_REVALIDATE_SECONDS, aoPathBarometre, aoPathHub } from '@/lib/ao';
import { buildMetadata } from '@/lib/seo';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { OFC_SEC } from '@/lib/ofc-section-classes';
import { SITE } from '@/lib/site-config';

export const revalidate = AO_REVALIDATE_SECONDS;

export const metadata = buildMetadata({
  title: 'Baromètre marchés publics BTP IDF',
  description:
    'Baromètre des marchés publics BTP en Île-de-France d’après les DECP (data.gouv.fr) — page en cours de calcul, chiffres à valider avant publication.',
  descriptionFinal: true,
  path: aoPathBarometre(),
  openGraphType: 'website',
  robots: { index: false, follow: true },
});

/**
 * Stub indexable plus tard (prompt 7) : chiffres DECP à présenter bruts avant mise en page.
 * noindex tant que les indicateurs n’ont pas été validés.
 */
export default function BarometrePage() {
  return (
    <main>
      <section className={OFC_SEC.white}>
        <div className="mx-auto max-w-3xl px-4 py-10 md:py-14">
          <p className="text-sm text-slate-500">
            <Link href={aoPathHub()} className={OFC_LINK}>
              Appels d&apos;offres
            </Link>
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Baromètre 2026 des marchés publics BTP en Île-de-France
          </h1>
          <EnBref
            text={`Étude chiffrée prévue à partir des DECP (data.gouv.fr), calculée par ${SITE.marque} — OFC Création d'Entreprise. Les tableaux et graphiques seront publiés après import DECP et validation des indicateurs (médianes, couverture, effectif ≥ 30).`}
          />
          <p className="mt-6 text-sm leading-relaxed text-slate-700">
            Cette page est volontairement en attente : aucun chiffre n’est écrit en dur. Dès que
            l’import DECP et le calcul (`lib/ao/stats.ts`) seront validés, les indicateurs
            (médiane, quartiles, offres uniques, acheteurs) seront affichés ici avec méthode et
            taux de couverture.
          </p>
          <div className="mt-10">
            <AoEncartIa src="barometre-ao" />
          </div>
          <div className="mt-8">
            <CtaVisio src="barometre-ao" />
          </div>
          <div className="mt-8">
            <AoSourcesMention />
          </div>
        </div>
      </section>
    </main>
  );
}
