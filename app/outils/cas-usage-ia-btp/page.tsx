import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { SelecteurMetier } from '@/components/SelecteurMetier/SelecteurMetier';
import { LINKS } from '@/lib/internal-links';
import { createPageMetadata, getFAQSchema, SITE_CONFIG } from '@/lib/seo';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import { PUBLIC_HERO_H1, PUBLIC_HERO_INNER, PUBLIC_HERO_LEAD } from '@/lib/public-hero-frame';

export const revalidate = 3600;
const PATH = LINKS.casUsageIaMetierBtp;

const INTRO_COPY =
  'Conducteur de travaux, chargé ou chargée d’affaires, dirigeant de PME du bâtiment ou des travaux publics : les usages de l’IA et de Claude AI ne sont pas les mêmes selon votre poste. Ce sélecteur gratuit présente cinq cas d’usage prioritaires, des exemples de documents et des gains de temps indicatifs issus de situations types observées en formation IA appliquée au bâtiment ; pour chaque métier, il propose aussi des tutoriels Skill correspondants — les mêmes que dans la rubrique Ressources du site (PDF et pages web sans inscription). Les livrables listés sont des brouillons à valider humainement : réglementation, prix et signatures restent votre responsabilité. Pour une mise en pratique encadrée, voir une formation IA pour le BTP dispensée par un organisme certifié Qualiopi et les programmes catalogue OFC.';

const FAQ_ITEMS = [
  {
    q: 'Quels documents BTP l’IA peut-elle générer ?',
    a:
      'Selon les cas : comptes rendus de chantier, ébauches de PPSPS ou synthèses DUERP (validation HSE obligatoire), pièces réponse marchés publics ou privés (mémoires techniques, synthèses DCE), emails ou plans commerciaux. L’outil propose une structure et un premier jet ; votre équipe vérifie la conformité technique, juridique et contractuelle avant diffusion.',
  },
  {
    q: 'L’IA remplace-t-elle un conducteur de travaux ?',
    a:
      'Non. Elle accélère la mise en forme et la structuration documentaire pendant que le métier décide, coordonne et sécurise le chantier. Les engagements contractuels, la coordination physique et les arbitrages terrain restent humains.',
  },
  {
    q: 'Combien de temps une PME BTP peut-elle gagner avec l’IA ?',
    a:
      'Les ordres de grandeur dépendent du volume administratif et de la discipline interne : des équipes formées avec OFC voient souvent plusieurs heures récupérées par semaine sur la rédaction et la préparation de dossiers — sous réserve de relecture métier et de règles de confidentialité.',
  },
  {
    q: 'Faut-il être à l’aise avec l’informatique pour utiliser l’IA dans le BTP ?',
    a:
      'Non comme prérequis dur : les formations OFC sont conçues pour des professionnels du BTP sans culture développeur. Il suffit de savoir naviguer sur le web et éditer des documents ; la méthode et les prompts sont fournis progressivement.',
  },
] as const;

export const metadata = createPageMetadata({
  title: "Cas d'usage IA BTP — par métier",
  description:
    "Cas d'usage IA par métier BTP : documents générés, gains de temps, prompts ChatGPT et Claude. ChatGPT BTP, diagnostic gratuit. Qualiopi, Île-de-France.",
  descriptionFinal: true,
  path: PATH,
  keywords: [
    'cas usage IA BTP',
    'IA conducteur de travaux',
    'IA chargé affaires',
    'mémoire technique IA',
    'formation IA appliquée au bâtiment',
    'ChatGPT BTP',
    'Claude AI BTP',
  ],
  appendAuthorSuffix: false,
  openGraphType: 'website',
});

const faqSchema = getFAQSchema(FAQ_ITEMS);

const baseUrl = SITE_CONFIG.url.replace(/\/$/, '');
const canonical = `${baseUrl}${PATH}`;

const webPageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${canonical}#webpage`,
  url: canonical,
  name: "Cas d'usage IA pour le BTP : conducteur, chargé d'affaires, dirigeant",
  description:
    'Sélecteur interactif des usages IA dans le BTP par métier — documents et gains de temps indicatifs.',
  inLanguage: 'fr-FR',
  isPartOf: {
    '@type': 'WebSite',
    url: baseUrl,
    name: SITE_CONFIG.name,
  },
};

export default function CasUsageIaMetierBtpPage() {
  return (
    <div className="min-h-screen bg-[#F2F2F2]">
      <JsonLd id="schema-cas-usage-webpage" schema={webPageJsonLd} />
      <JsonLd id="schema-cas-usage-faq" schema={faqSchema} />

      <PublicHeroFrame as="header">
        <div className={PUBLIC_HERO_INNER}>
          <h1 className={PUBLIC_HERO_H1}>
              <PublicHeroTitleText title="Des cas d’usage IA par métier. Des applications concrètes dans le BTP." />
            </h1>
          <p className={`${PUBLIC_HERO_LEAD} max-w-3xl`}>{INTRO_COPY}</p>
        </div>
      </PublicHeroFrame>

      <main className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <SelecteurMetier />

        <section className="mt-16 rounded-xl border border-slate-200 bg-white p-6 shadow-[0_4px_16px_rgba(55,124,243,0.08)] md:p-10" aria-labelledby="faq-cas-usage">
          <h2 id="faq-cas-usage" className="font-display text-xl font-bold text-[#1A1A1A] md:text-2xl">
            Questions fréquentes
          </h2>
          <ul className="mt-8 space-y-8">
            {FAQ_ITEMS.map((item) => (
              <li key={item.q} className="border-b border-[#F2F2F2] pb-8 last:border-0 last:pb-0">
                <p className="font-semibold text-[#1A1A1A]">{item.q}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#5A5A5A] md:text-base">{item.a}</p>
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-10 text-center text-sm text-[#5A5A5A]">
          <Link href={LINKS.formations} className="font-semibold text-[#377CF3] underline-offset-2 hover:underline">
            Catalogue formations IA pour les pros du BTP — organisme certifié Qualiopi
          </Link>
          {' · '}
          <Link href={LINKS.prendreRdv} className="font-semibold text-[#377CF3] underline-offset-2 hover:underline">
            Prendre RDV
          </Link>
        </p>
      </main>
    </div>
  );
}
