import { JsonLd } from '@/components/JsonLd';
import { FormationCostCalculatorSection } from '@/components/simulateur-cout/FormationCostCalculatorSection';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { ContentUpdatedLine } from '@/components/seo/ContentUpdatedLine';
import {
  SIMULATEUR_COUT_H1,
  SIMULATEUR_COUT_META_DESCRIPTION,
  SIMULATEUR_COUT_PATH,
  SIMULATEUR_COUT_TITLE,
  SIMULATEUR_FAQ,
  SIMULATEUR_FAQ_SCHEMA,
  SIMULATEUR_INTRO,
} from '@/lib/simulateur-cout/copy';
import { getSimulateurProgrammes } from '@/lib/simulateur-cout/catalogue';
import { formatEuroHtFromCentimes } from '@/lib/simulateur-cout/money';
import { LINKS } from '@/lib/internal-links';
import { SIMULATEUR_COUT_ANCHOR_ID } from '@/lib/simulateur-cout/prefill';
import { getPillarPageContentUpdatedAt } from '@/lib/content-updated-at';
import { createPageMetadata, getFAQSchema, SITE_CONFIG } from '@/lib/seo';
import {
  PUBLIC_HERO_H1,
  PUBLIC_HERO_INNER,
  PUBLIC_HERO_LEAD_WIDE,
} from '@/lib/public-hero-frame';
import Link from 'next/link';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';

export const revalidate = 3600;

export const metadata = createPageMetadata({
  title: SIMULATEUR_COUT_TITLE,
  description: SIMULATEUR_COUT_META_DESCRIPTION,
  descriptionFinal: true,
  path: SIMULATEUR_COUT_PATH,
  keywords: [
    'simulateur coût formation IA BTP',
    'tarif formation IA BTP',
    'budget formation ChatGPT BTP',
  ],
});

const faqSchema = getFAQSchema(SIMULATEUR_FAQ_SCHEMA);
const baseUrl = SITE_CONFIG.url.replace(/\/$/, '');

export default function SimulateurCoutFormationPage() {
  const programmes = getSimulateurProgrammes();

  return (
    <div className="bg-[#f7f9fc] pb-16">
      <JsonLd
        id="schema-simulateur-webpage"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: SIMULATEUR_COUT_H1,
          description: SIMULATEUR_COUT_META_DESCRIPTION,
          url: `${baseUrl}${SIMULATEUR_COUT_PATH}`,
          inLanguage: 'fr-FR',
        }}
      />
      {faqSchema ? <JsonLd id="schema-simulateur-faq" schema={faqSchema} /> : null}
      <BreadcrumbJsonLd
        items={[
          { name: 'Accueil', url: `${baseUrl}/` },
          { name: 'Formations', url: `${baseUrl}${LINKS.formations}` },
          { name: 'Simulateur de tarif', url: `${baseUrl}${SIMULATEUR_COUT_PATH}` },
        ]}
      />

      <PublicHeroFrame>
        <div className={PUBLIC_HERO_INNER}>
          <h1 className={PUBLIC_HERO_H1}>
            <PublicHeroTitleText title={SIMULATEUR_COUT_H1} />
          </h1>
          <p className={PUBLIC_HERO_LEAD_WIDE}>{SIMULATEUR_INTRO}</p>
          <ContentUpdatedLine date={getPillarPageContentUpdatedAt('/simulateur-cout-formation-ia-btp')} />
        </div>
      </PublicHeroFrame>

      <div className="mx-auto max-w-6xl px-4 pt-8">
        <FormationCostCalculatorSection variant="full" headingLevel="h2" showTitle={false} />
        <p className="mt-6 text-sm text-[#42526b]">
          Après avoir estimé le budget pédagogique, vous pouvez le comparer à une valorisation
          indicative du temps dans le{' '}
          <Link href={LINKS.simulateurRoiFormationIaBtp} className={OFC_LINK}>
            simulateur ROI
          </Link>
          , ou revenir au{' '}
          <Link href={`${LINKS.formations}#${SIMULATEUR_COUT_ANCHOR_ID}`} className={OFC_LINK}>
            catalogue des formations
          </Link>
          . Aucun montant n’est transmis dans l’adresse de la page.
        </p>

        <section className="mt-10 rounded-2xl border border-[#d7e5f7] bg-white p-5 md:p-7">
          <h2 className="font-display text-xl font-bold text-[#0b1f4d]">
            Programmes et tarifs catalogue
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#42526b]">
            Montants HT par participant, identiques en intra-entreprise et en session collective.
            Sessions collectives à Paris 12e ; intra en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#d7e5f7] text-[#0b1f4d]">
                  <th className="py-2 pr-4 font-semibold">Formation</th>
                  <th className="py-2 pr-4 font-semibold">Durée</th>
                  <th className="py-2 pr-4 font-semibold">Tarif</th>
                  <th className="py-2 font-semibold">Groupe habituel</th>
                </tr>
              </thead>
              <tbody>
                {programmes.map((item) => (
                  <tr key={item.id} className="border-b border-[#eef3f9]">
                    <td className="py-2 pr-4">
                      <Link href={item.ficheHref} className={OFC_LINK}>
                        {item.titre}
                      </Link>
                    </td>
                    <td className="py-2 pr-4">{item.dureeHeures} h</td>
                    <td className="py-2 pr-4">
                      {item.tarifParticipantCentimes != null
                        ? `${formatEuroHtFromCentimes(item.tarifParticipantCentimes)} / participant`
                        : 'Tarif à confirmer sur devis'}
                    </td>
                    <td className="py-2">
                      {item.effectifMin} à {item.effectifMax} participants
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-10" aria-labelledby="simulateur-faq-title">
          <h2 id="simulateur-faq-title" className="font-display text-xl font-bold text-[#0b1f4d]">
            Questions fréquentes
          </h2>
          <dl className="mt-4 space-y-4">
            {SIMULATEUR_FAQ.map((item) => (
              <div key={item.q} className="rounded-xl border border-[#d7e5f7] bg-white p-4">
                <dt className="font-semibold text-[#0b1f4d]">{item.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-[#42526b]">{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
