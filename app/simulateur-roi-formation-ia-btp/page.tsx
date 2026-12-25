import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { ContentUpdatedLine } from '@/components/seo/ContentUpdatedLine';
import { DisclaimerGains } from '@/components/formation/DisclaimerGains';
import { RoiSimulator } from '@/components/simulateur-roi/RoiSimulator';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import {
  PUBLIC_HERO_EYEBROW,
  PUBLIC_HERO_H1,
  PUBLIC_HERO_INNER,
  PUBLIC_HERO_LEAD_WIDE,
} from '@/lib/public-hero-frame';
import { createPageMetadata, getFAQSchema, SITE_CONFIG } from '@/lib/seo';
import {
  SIMULATEUR_ROI_FAQ,
  SIMULATEUR_ROI_FAQ_SCHEMA,
  SIMULATEUR_ROI_H1,
  SIMULATEUR_ROI_MENTION,
  SIMULATEUR_ROI_META_DESCRIPTION,
  SIMULATEUR_ROI_PATH,
  SIMULATEUR_ROI_SOUS_TITRE,
  SIMULATEUR_ROI_SURTITRE,
  SIMULATEUR_ROI_TITLE,
} from '@/lib/simulateur-roi/copy';

export const revalidate = 3600;

export const metadata = createPageMetadata({
  title: SIMULATEUR_ROI_TITLE,
  description: SIMULATEUR_ROI_META_DESCRIPTION,
  descriptionFinal: true,
  path: SIMULATEUR_ROI_PATH,
});

const faqSchema = getFAQSchema(SIMULATEUR_ROI_FAQ_SCHEMA);
const baseUrl = SITE_CONFIG.url.replace(/\/$/, '');

export default function SimulateurRoiFormationPage() {
  return (
    <div className="bg-[#f7f9fc] pb-20">
      <JsonLd
        id="schema-simulateur-roi-webpage"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: SIMULATEUR_ROI_H1,
          description: SIMULATEUR_ROI_META_DESCRIPTION,
          url: `${baseUrl}${SIMULATEUR_ROI_PATH}`,
          inLanguage: 'fr-FR',
        }}
      />
      {faqSchema ? <JsonLd id="schema-simulateur-roi-faq" schema={faqSchema} /> : null}
      <BreadcrumbJsonLd
        items={[
          { name: 'Accueil', url: `${baseUrl}/` },
          { name: 'Entreprises', url: `${baseUrl}${LINKS.formationIaIntraEntrepriseBtp}` },
          { name: 'Simulateur ROI', url: `${baseUrl}${SIMULATEUR_ROI_PATH}` },
        ]}
      />

      <PublicHeroFrame>
        <div className={PUBLIC_HERO_INNER}>
          <p className={PUBLIC_HERO_EYEBROW}>{SIMULATEUR_ROI_SURTITRE}</p>
          <h1 className={PUBLIC_HERO_H1}>
            <PublicHeroTitleText title={SIMULATEUR_ROI_H1} />
          </h1>
          <p className={PUBLIC_HERO_LEAD_WIDE}>{SIMULATEUR_ROI_SOUS_TITRE}</p>
          <p className="mt-2 text-sm text-slate-500">{SIMULATEUR_ROI_MENTION}</p>
          <ContentUpdatedLine date="2026-12-25" />
        </div>
      </PublicHeroFrame>

      <div className="mx-auto max-w-6xl px-4 pt-8">
        <section className="mb-8 max-w-3xl text-sm leading-relaxed text-[#42526b]">
          <h2 className="font-display text-xl font-bold text-[#0b1f4d]">
            À quoi sert ce simulateur ?
          </h2>
          <p className="mt-3">
            Les dirigeants, RH et responsables formation peuvent estimer un temps potentiellement
            libéré, le valoriser avec un coût horaire chargé, puis le comparer aux coûts de
            formation, d’abonnement et de déploiement. Le calcul s’effectue dans le navigateur.
          </p>
          <p className="mt-3">
            Formule du mode rapide : heures annuelles = collaborateurs × heures par semaine ×
            semaines travaillées × taux de réalisation. Valorisation = heures × coût horaire
            chargé. Le mode détaillé calcule, pour chaque tâche, le gain net après temps IA et
            relecture humaine.
          </p>
          <p className="mt-3">
            Présentiel uniquement. Voir aussi le{' '}
            <Link href={LINKS.simulateurCoutFormation} className={OFC_LINK}>
              simulateur de coût de formation
            </Link>
            , le{' '}
            <Link href={LINKS.diagnostic} className={OFC_LINK}>
              diagnostic IA BTP
            </Link>{' '}
            et le{' '}
            <Link href={LINKS.formations} className={OFC_LINK}>
              catalogue des formations
            </Link>
            .
          </p>
        </section>

        <RoiSimulator />
        <DisclaimerGains className="mt-6" />

        <section className="mt-10" aria-labelledby="simulateur-roi-faq-title">
          <h2 id="simulateur-roi-faq-title" className="font-display text-xl font-bold text-[#0b1f4d]">
            Questions fréquentes
          </h2>
          <dl className="mt-4 space-y-4">
            {SIMULATEUR_ROI_FAQ.map((item) => (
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
