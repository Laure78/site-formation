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
import {
  formatDateFr,
  getLastMajLe,
  listAvis,
  statsDepartement,
} from '@/lib/ao/queries';
import {
  AO_CTA_SRC,
  AO_FAMILLE_LABEL,
  aoPathBarometre,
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

export async function AoDepartementPage({
  famille,
  code,
  slug,
  label,
  isIdf,
}: {
  famille: AoFamille;
  code: string;
  slug: string;
  label: string;
  isIdf: boolean;
}) {
  const avis = await listAvis({
    famille,
    departement: code,
    statut: 'en_cours',
    orderByLimite: true,
    limit: 50,
  });
  const stats = await statsDepartement(code);
  const maj = await getLastMajLe();
  const path = aoPathDepartement(famille, slug);
  const familleLabel = AO_FAMILLE_LABEL[famille];
  const enBref = `Au ${formatDateFr(maj)}, ${stats.enCours} appels d'offres en cours et ${stats.attribues12m} marchés attribués sur 12 mois dans le ${label} (toutes familles CPV 45/71). Cette page filtre les ${familleLabel}. Sources : BOAMP, TED, DECP. ${SITE.marque} — OFC Création d'Entreprise.`;
  const faq = faqVeilleAo({ departementLabel: label });
  const jsonLd = buildAoCollectionJsonLd({
    name: `AO ${familleLabel} ${label}`,
    description: enBref,
    path,
    items: avis,
    breadcrumbs: [
      { name: 'Accueil', path: '/' },
      { name: 'Ressources', path: '/ressources' },
      { name: "Appels d'offres BTP", path: aoPathHub() },
      { name: familleLabel, path: aoPathFamille(famille) },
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
            {' · '}
            <Link href={aoPathFamille(famille)} className={OFC_LINK}>
              {familleLabel}
            </Link>
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">
            {famille === 'travaux'
              ? `Appels d'offres travaux BTP en ${label}`
              : `Appels d'offres maîtrise d'œuvre en ${label}`}
          </h1>
          <EnBref text={enBref} />
          <AoHeroImage variant={famille} />

          <p className="mt-6 text-sm leading-relaxed text-slate-700">
            Au {formatDateFr(maj)}, le département {label} ({code}) compte {stats.enCours}{' '}
            AO en cours toutes familles confondues et {stats.attribues12m} marchés attribués
            sur 12 mois
            {stats.montantTotalHt != null
              ? `, pour un montant cumulé publié de ${Math.round(stats.montantTotalHt).toLocaleString('fr-FR')} € HT`
              : ''}
            . Chiffres calculés depuis la base de veille (BOAMP, TED, DECP).
          </p>

          {stats.acheteurs.length > 0 ? (
            <>
              <h2 className="mt-8 text-lg font-semibold">Principaux acheteurs (12 mois)</h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
                {stats.acheteurs.map((a) => (
                  <li key={a.nom}>
                    {a.nom} — {a.count} marché{a.count > 1 ? 's' : ''}
                  </li>
                ))}
              </ul>
            </>
          ) : null}

          <h2 className="mt-8 text-xl font-semibold">AO {familleLabel} en cours</h2>
          <div className="mt-4">
            <AoListe avis={avis} />
          </div>

          {isIdf ? (
            <p className="mt-6 text-sm">
              <Link href={aoPathBarometre()} className={OFC_LINK}>
                Voir le baromètre des marchés publics BTP en Île-de-France
              </Link>
            </p>
          ) : null}

          <div className="mt-10">
            <AoEncartIa />
          </div>
          <FAQSection items={faq} title="Questions fréquentes" />
          <p className="mt-8 text-sm text-slate-600">
            {SITE.marque} — OFC Création d&apos;Entreprise, organisme de formation IA pour le
            BTP.
          </p>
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
