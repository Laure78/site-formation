import Link from 'next/link';
import { EnBref } from '@/app/components/EnBref';
import { JsonLd } from '@/components/JsonLd';
import { FAQSection } from '@/components/landing/FAQSection';
import { AoEncartIa } from '@/components/appels-offres/AoEncartIa';
import { AoHeroImage } from '@/components/appels-offres/AoHeroImage';
import { AoListe } from '@/components/appels-offres/AoListe';
import { AoSourcesMention } from '@/components/appels-offres/AoSourcesMention';
import { CtaVisio } from '@/components/CtaVisio';
import { faqVeilleAo } from '@/lib/ao/faq';
import { formatDateFr, getLastMajLe, listAvis } from '@/lib/ao/queries';
import {
  AO_CTA_SRC,
  AO_FAMILLE_H1,
  AO_FAMILLE_LABEL,
  AO_IDF_DEPARTEMENTS,
  AO_IDF_LABELS,
  AO_IDF_SLUGS,
  aoPathDepartement,
  aoPathFamille,
  aoPathHub,
  type AoFamille,
} from '@/lib/ao';
import { buildAoCollectionJsonLd } from '@/lib/ao/schema';
import { getFAQSchema } from '@/lib/seo';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { OFC_SEC } from '@/lib/ofc-section-classes';
import { SITE } from '@/lib/site-config';

export async function AoFamillePage({ famille }: { famille: AoFamille }) {
  const avis = await listAvis({
    famille,
    statut: 'en_cours',
    orderByLimite: true,
    limit: 50,
  });
  const maj = await getLastMajLe();
  const label = AO_FAMILLE_LABEL[famille];
  const path = aoPathFamille(famille);
  const enBref = `${avis.length} appels d'offres ${label} en cours (CPV ${famille === 'travaux' ? '45' : '71'}), sources BOAMP / TED / DECP. Mis à jour le ${formatDateFr(maj)}. ${SITE.marque} — OFC Création d'Entreprise.`;
  const faq = faqVeilleAo({});
  const jsonLd = buildAoCollectionJsonLd({
    name: AO_FAMILLE_H1[famille],
    description: enBref,
    path,
    items: avis,
    breadcrumbs: [
      { name: 'Accueil', path: '/' },
      { name: 'Ressources', path: '/ressources' },
      { name: "Appels d'offres BTP", path: aoPathHub() },
      { name: label, path },
    ],
  });

  return (
    <main>
      <JsonLd data={jsonLd} />
      <JsonLd data={getFAQSchema(faq)} />
      <section className={OFC_SEC.white}>
        <div className="mx-auto max-w-3xl px-4 py-10 md:py-14">
          <p className="text-sm text-slate-500">
            <Link href={aoPathHub()} className={OFC_LINK}>
              Appels d&apos;offres
            </Link>
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">
            {AO_FAMILLE_H1[famille]}
          </h1>
          <EnBref text={enBref} />
          <AoHeroImage variant={famille} />
          <div className="mt-8">
            <AoListe avis={avis} />
          </div>
          <h2 className="mt-10 text-xl font-semibold">Par département IDF</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {AO_IDF_DEPARTEMENTS.map((code) => (
              <li key={code}>
                <Link href={aoPathDepartement(famille, AO_IDF_SLUGS[code])} className={OFC_LINK}>
                  {AO_IDF_LABELS[code]}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <AoEncartIa />
          </div>
          <FAQSection items={faq} title="Questions fréquentes" />
          <div className="mt-8">
            <CtaVisio src={AO_CTA_SRC} />
          </div>
          <div className="mt-8">
            <AoSourcesMention />
          </div>
        </div>
      </section>
    </main>
  );
}
