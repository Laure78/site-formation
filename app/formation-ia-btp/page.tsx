import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import Link from 'next/link';
import { CtaRdv } from '@/components/CtaRdv';
import { JsonLd } from '@/components/JsonLd';
import { RdvLink } from '@/components/RdvLink';
import { FAQSection } from '@/components/landing/FAQSection';
import { ShortAnswerBlock } from '@/components/landing/ShortAnswerBlock';
import { AllerPlusLoin } from '@/components/AllerPlusLoin';
import { RelatedLinks } from '@/components/RelatedLinks';
import { GuideIaBtpEncart } from '@/components/guides/GuideIaBtpEncart';
import { RenvoiFicheCatalogue } from '@/components/qualiopi/RenvoiFicheCatalogue';
import { InlinePublicPhoneLink } from '@/components/PublicPhoneCta';
import { DisclaimerGains } from '@/components/formation/DisclaimerGains';
import { CONTACT } from '@/lib/constants';
import { LINKS } from '@/lib/internal-links';
import {
  createPageMetadata,
  getBreadcrumbSchema,
  getCourseSchema,
  getFAQSchema,
  SITE_CONFIG,
  siteHasPublicPhone,
} from '@/lib/seo';
import { getFaqFormationIaBtpPillar } from '@/lib/formation-ia-btp-pillar-faq';
import {
  FORMATION_IA_BTP_A_RETENIR,
  FORMATION_IA_BTP_DEFINITION,
  FORMATION_IA_BTP_PILLAR_DESCRIPTION,
  FORMATION_IA_BTP_PILLAR_EN_BREF,
  FORMATION_IA_BTP_PILLAR_H1,
  FORMATION_IA_BTP_PILLAR_PATH,
  FORMATION_IA_BTP_PILLAR_TITLE,
} from '@/lib/formation-ia-btp-pillar-content';
import {
  FORMATION_IA_BTP_PILLAR_ADMIN_TIME_LEAD,
  FORMATION_IA_BTP_PILLAR_AVIS_CLIENTS_CTA,
  FORMATION_IA_BTP_PILLAR_RESULTS_TABLE_TITLE,
  FORMATION_IA_BTP_PILLAR_TESTIMONIALS,
} from '@/lib/formation-ia-btp-pillar-social-proof';
import { getPillarPageContentUpdatedAt } from '@/lib/content-updated-at';
import { ContentUpdatedLine } from '@/components/seo/ContentUpdatedLine';
import { TrustLogosBand } from '@/components/landing/TrustLogosBand';
import { PHOTOS } from '@/lib/photos';
import { QUALIOPI_CERTIFICAT_REALISATION } from '@/config/qualiopi';
import { MENTIONS_TVA_INTRA_COURTE } from '@/lib/tarifs-sessions';
import { formatNoteSatisfactionAffichageComplet, formatNoteSatisfactionSur5 } from '@/lib/data/indicateurs-resultats';
import { Reveal, RevealGroup } from '@/components/motion/Reveal';
import { OFC_EDITORIAL } from '@/lib/ofc-interaction-classes';
import { OFC_PAGE_ARTICLE_NARROW } from '@/lib/ofc-page-classes';
import { OFC_SEC, OFC_SECTION_INNER } from '@/lib/ofc-section-classes';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import {
  PUBLIC_HERO_EYEBROW,
  PUBLIC_HERO_H1,
  PUBLIC_HERO_INNER,
  PUBLIC_HERO_LEAD,
} from '@/lib/public-hero-frame';
export const revalidate = 3600;
const PATH = FORMATION_IA_BTP_PILLAR_PATH;

const ogImage = PHOTOS.formationIaBtpOgPortrait2026;

export const metadata = createPageMetadata({
  title: FORMATION_IA_BTP_PILLAR_TITLE,
  titleAbsolute: FORMATION_IA_BTP_PILLAR_TITLE,
  description: FORMATION_IA_BTP_PILLAR_DESCRIPTION,
  descriptionFinal: true,
  path: PATH,
  appendAuthorSuffix: false,
  openGraphTitle: FORMATION_IA_BTP_PILLAR_TITLE,
  openGraphDescription: FORMATION_IA_BTP_PILLAR_DESCRIPTION,
  image: {
    url: ogImage.src,
    width: ogImage.width,
    height: ogImage.height,
    alt: ogImage.alt,
  },
  keywords: [
    'formation IA pour le BTP',
    'formation IA bâtiment',
    'formation IA appliquée au bâtiment',
    'formation ChatGPT BTP',
    'formation intelligence artificielle bâtiment',
    'organisme de formation IA pour le BTP',
    'formatrice IA spécialisée BTP',
    'Qualiopi',
    'OPCO Constructys',
    'Île-de-France',
    'Laure Olivié',
  ],
});

const courseName = 'Formation IA pour le BTP — intelligence artificielle appliquée au bâtiment';

const courseBase = getCourseSchema({
  name: courseName,
  description:
    "Formation pratique à l'IA pour les professionnels du BTP : Claude et ChatGPT sur devis, appels d'offres, DCE, CCTP, comptes rendus de chantier. Organisme certifié Qualiopi. Financement OPCO possible selon éligibilité.",
  path: PATH,
  providerName: SITE_CONFIG.name,
  areaServed: ['Île-de-France', 'Grand Paris', 'Yvelines', 'Paris', 'France'],
  teaches: [
    'Utilisation de Claude et ChatGPT pour les devis BTP',
    "IA pour les appels d'offres, DCE, CCTP et mémoires techniques",
    'Automatisation des comptes rendus de chantier',
    "Rédaction professionnelle avec l'IA pour le BTP",
    'Prompts adaptés aux métiers du bâtiment',
  ],
});

const courseJsonLd = {
  ...courseBase,
  educationalCredentialAwarded: QUALIOPI_CERTIFICAT_REALISATION,
  audience: {
    '@type': 'Audience',
    audienceType:
      "Professionnels du BTP — dirigeants de PME du bâtiment et des travaux publics, conducteurs de travaux, chargés d'affaires, fonctions support",
  },
  instructor: {
    '@type': 'Person',
    '@id': `${SITE_CONFIG.url}/#laure-olivie`,
    name: SITE_CONFIG.name,
    jobTitle: 'Formatrice IA spécialisée BTP',
    url: `${SITE_CONFIG.url}/a-propos/`,
  },
  about: [
    { '@type': 'Thing', name: 'Formation IA pour le BTP' },
    { '@type': 'Thing', name: 'Formation IA bâtiment' },
    { '@type': 'Thing', name: 'Intelligence artificielle appliquée au BTP' },
  ],
};

const breadcrumbJsonLd = getBreadcrumbSchema([
  { name: 'Accueil', path: '/' },
  { name: 'Formation IA pour le BTP', path: PATH },
]);

const webPageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${SITE_CONFIG.url}${PATH}/#webpage`,
  url: `${SITE_CONFIG.url}${PATH}`,
  name: FORMATION_IA_BTP_PILLAR_TITLE,
  description: FORMATION_IA_BTP_PILLAR_DESCRIPTION,
  dateModified: getPillarPageContentUpdatedAt('/formation-ia-btp'),
  isPartOf: { '@id': `${SITE_CONFIG.url}/#website` },
  about: { '@id': `${SITE_CONFIG.url}/#laure-olivie` },
  mainEntity: { '@id': `${SITE_CONFIG.url}${PATH}#course` },
};

function PilierRdvCta({
  className,
  origin = 'formation-ia-btp-pilier',
}: {
  className?: string;
  origin?: string;
}) {
  return (
    <RdvLink
      origin={origin}
      className={
        className ??
        'inline-flex items-center justify-center rounded-lg bg-[var(--accent)] px-6 py-3.5 text-center font-semibold text-white shadow-sm hover:bg-blue-700'
      }
    />
  );
}

function BlocCtaHaut() {
  return (
    <div className="not-prose rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
      <p className="font-display text-lg font-bold text-slate-900">
        Votre formation IA pour le BTP, financement possible selon éligibilité.
      </p>
      <p className="mt-2 text-slate-700">
        Prendre RDV — 30 min pour savoir si la formation vous convient.
      </p>
      <div className="mt-4">
        <PilierRdvCta origin="formation-ia-btp-bloc-haut" />
      </div>
    </div>
  );
}

function BlocCtaMilieu() {
  return (
    <div className="not-prose rounded-2xl border-2 border-[var(--accent)] bg-white p-6 shadow-md">
      <p className="font-display text-lg font-bold text-slate-900">Pas sûr(e) du financement Constructys ?</p>
      <p className="mt-2 text-slate-700">
        En 30 minutes de visio, nous vérifions votre situation et vous expliquons ce que Constructys peut prendre en
        charge selon votre dossier et les barèmes en vigueur.
      </p>
      <div className="mt-4">
        <PilierRdvCta origin="formation-ia-btp-bloc-milieu" />
      </div>
    </div>
  );
}

export default function FormationIaBtpPillarPage() {
  const faqItems = getFaqFormationIaBtpPillar();
  const faqJsonLd = getFAQSchema(faqItems);

  return (
    <div className={`${OFC_EDITORIAL} bg-white`}>
      <JsonLd id="schema-formation-ia-btp-course" schema={courseJsonLd} />
      <JsonLd id="schema-formation-ia-btp-faq" schema={faqJsonLd} />
      <JsonLd id="schema-formation-ia-btp-breadcrumb" schema={breadcrumbJsonLd} />
      <JsonLd id="schema-formation-ia-btp-webpage" schema={webPageJsonLd} />

      <PublicHeroFrame as="header">
        <div className={`${PUBLIC_HERO_INNER} max-w-4xl`}>
          <div className="text-center md:text-left">
            <p className={PUBLIC_HERO_EYEBROW}>
              Laure Olivié · Organisme certifié Qualiopi · Constructys
            </p>
            <h1 className={PUBLIC_HERO_H1}>
              <PublicHeroTitleText title={FORMATION_IA_BTP_PILLAR_H1} />
            </h1>
            <ContentUpdatedLine
              date={getPillarPageContentUpdatedAt('/formation-ia-btp')}
              className="mt-3 text-xs text-slate-500 md:text-sm"
            />
            <p className="mt-4 text-base font-semibold text-slate-800">
              {formatNoteSatisfactionSur5()} · organisme certifié Qualiopi
            </p>
            <div className="mx-auto mt-8 max-w-2xl text-left md:mx-0">
              <ShortAnswerBlock>{FORMATION_IA_BTP_PILLAR_EN_BREF}</ShortAnswerBlock>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">
                <Link href={LINKS.aPropos} className="font-medium text-[var(--accent)] hover:underline">
                  Présentation de l&apos;organisme de formation IA BTP
                </Link>
                {' · '}
                <Link
                  href={LINKS.formationIaDirigeantPmeBtp}
                  className="font-medium text-[var(--accent)] hover:underline"
                >
                  Formation IA pour les PME du bâtiment et des TP
                </Link>
              </p>
            </div>
            <div className="mx-auto mt-6 max-w-2xl space-y-6 text-left md:mx-0">
              <BlocCtaHaut />
            </div>
            <nav aria-label="Sommaire de la page" className="not-prose mx-auto mt-10 max-w-2xl rounded-xl border border-slate-200 bg-white p-5 text-left text-sm md:mx-0">
              <p className="font-semibold text-slate-900">Sommaire</p>
              <ul className="mt-3 list-inside list-disc space-y-1.5 text-[var(--accent)] marker:text-[var(--accent)]">
                <li>
                  <a href="#definition" className="text-slate-700 underline-offset-2 hover:underline">
                    Qu&apos;est-ce qu&apos;une formation IA pour le BTP ?
                  </a>
                </li>
                <li>
                  <a href="#a-retenir" className="text-slate-700 underline-offset-2 hover:underline">
                    À retenir
                  </a>
                </li>
                <li>
                  <a href="#probleme" className="text-slate-700 underline-offset-2 hover:underline">
                    Pourquoi les PME du bâtiment perdent du temps sur l&apos;administratif
                  </a>
                </li>
                <li>
                  <a href="#programme" className="text-slate-700 underline-offset-2 hover:underline">
                    Ce que vous allez maîtriser
                  </a>
                </li>
                <li>
                  <a href="#cas-usage" className="text-slate-700 underline-offset-2 hover:underline">
                    Cas d&apos;usage BTP
                  </a>
                </li>
                <li>
                  <a href="#public" className="text-slate-700 underline-offset-2 hover:underline">
                    Pour quels métiers ?
                  </a>
                </li>
                <li>
                  <a href="#financement" className="text-slate-700 underline-offset-2 hover:underline">
                    Le financement Constructys expliqué
                  </a>
                </li>
                <li>
                  <a href="#temoignages" className="text-slate-700 underline-offset-2 hover:underline">
                    Ce que disent les participants
                  </a>
                </li>
                <li>
                  <a href="#a-propos" className="text-slate-700 underline-offset-2 hover:underline">
                    Qui est Laure Olivié ?
                  </a>
                </li>
                <li>
                  <a href="#faq" className="text-slate-700 underline-offset-2 hover:underline">
                    Questions fréquentes
                  </a>
                </li>
                <li>
                  <CtaRdv variant="inline" origin="page-inline-rdv" className="text-slate-700 underline-offset-2 hover:underline" />
                </li>
              </ul>
            </nav>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row md:justify-start">
              <Link
                href={LINKS.formations}
                className="inline-flex items-center justify-center rounded-lg border-2 border-slate-200 px-6 py-3.5 font-semibold text-slate-800 hover:border-[var(--accent)]"
              >
                Voir le catalogue des formations
              </Link>
            </div>
          </div>
        </div>
      </PublicHeroFrame>

      <TrustLogosBand />

      <article
        className={`${OFC_PAGE_ARTICLE_NARROW} prose prose-slate max-w-none prose-headings:font-display prose-a:text-[var(--accent)] prose-p:text-pretty sm:prose-p:text-justify sm:prose-p:hyphens-auto`}
      >
        <section id="definition" className="not-prose scroll-mt-24">
          <Reveal as="div" className="space-y-5 text-base leading-relaxed text-slate-700 text-pretty sm:text-justify sm:hyphens-auto">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Qu&apos;est-ce qu&apos;une formation IA pour le BTP ?
            </h2>
            <p>{FORMATION_IA_BTP_DEFINITION}</p>
            <p>
              Sur cette page, <strong>formation IA pour le BTP</strong> et{' '}
              <strong>formation IA bâtiment</strong> désignent la même intention de
              recherche : former les professionnels du bâtiment à l&apos;intelligence
              artificielle appliquée à leurs métiers — pas une formation bâtiment
              générique sans IA.
            </p>
            <p>
              Les cabinets de{' '}
              <Link href={LINKS.formationIaMaitriseOeuvre} className="font-semibold text-[var(--accent)] hover:underline">
                maîtrise d&apos;œuvre et MOE
              </Link>{' '}
              et les missions{' '}
              <Link href={LINKS.formationIaAssistanceMaitriseOuvrage} className="font-semibold text-[var(--accent)] hover:underline">
                AMO bâtiment
              </Link>{' '}
              disposent de programmes catalogue et de parcours modulaires dédiés — même
              exigence de présentiel en Île-de-France et de validation humaine des livrables.
            </p>
          </Reveal>
        </section>

        <section id="a-retenir" className="not-prose mt-12 scroll-mt-24">
          <Reveal as="div" className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="font-display text-xl font-bold text-slate-900">À retenir</h2>
            <ul className="mt-4 list-inside list-disc space-y-2 text-slate-700">
              {FORMATION_IA_BTP_A_RETENIR.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </section>

        <section id="probleme" className="not-prose mt-10 scroll-mt-24">
          <Reveal as="div" className="space-y-5 text-base leading-relaxed text-slate-700 text-pretty sm:text-justify sm:hyphens-auto">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Pourquoi les PME du bâtiment perdent du temps sur l&apos;administratif
          </h2>
          <p>{FORMATION_IA_BTP_PILLAR_ADMIN_TIME_LEAD}</p>
          <p>
            Ces heures ne sont pas des heures improductives. Ce sont des heures que vous n&apos;avez pas passées sur le
            terrain, à développer votre activité, à former vos équipes ou simplement à avoir une vie en dehors du
            chantier.
          </p>
          <p>
            L&apos;intelligence artificielle — et ChatGPT en particulier — change la donne pour les professionnels du
            BTP. Pas en remplaçant votre expertise technique, votre connaissance du terrain ou vos relations clients.
            Mais en prenant en charge les tâches répétitives à faible valeur ajoutée : la mise en forme des comptes
            rendus, la rédaction d&apos;emails professionnels, la structure d&apos;un mémoire technique, la génération
            d&apos;un devis type.
          </p>
          <p>
            Le problème, c&apos;est que la plupart des formations IA disponibles sur le marché sont conçues pour des
            équipes marketing ou des développeurs. Elles ne parlent pas de DPGF, de lot TCE, de sous-traitants, de plans
            d&apos;exécution ni de délais Constructys. <strong>Elles ne sont pas faites pour vous.</strong>
          </p>
          <p>C&apos;est exactement pour ça que cette formation existe.</p>
          </Reveal>
        </section>

        <section id="programme" className="not-prose mt-10 scroll-mt-24">
          <Reveal>
          <h2 className="font-display text-2xl font-bold text-slate-900">Ce que vous allez maîtriser</h2>
          <p className="mt-4 text-slate-700 leading-relaxed">
            La formation IA pour les pros du BTP est une <strong>formation pratique, en petits groupes</strong>, conçue exclusivement
            pour les professionnels du bâtiment et des travaux publics. 70 % du temps est consacré à des exercices sur
            vos documents réels — vos devis, vos emails, vos appels d&apos;offres.
          </p>
          </Reveal>

          <RevealGroup className="mt-10 space-y-10" staggerMs={45}>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-6">
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Module 1 — Comprendre l&apos;IA sans jargon technique
              </h3>
              <p className="mt-2 text-slate-700">
                Vous découvrez comment fonctionnent Claude AI et ChatGPT en 20 minutes — comparaison des usages et
                premiers pas sur l&apos;administratif. Pas de cours théorique inutile
                : vous partez directement sur des cas concrets. À la fin de ce module, vous utilisez l&apos;IA pour
                rédiger votre premier document BTP.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-6">
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Module 2 — IA &amp; Devis : chiffrer plus vite, sans erreurs
              </h3>
              <p className="mt-2 text-slate-700">
                Vous créez un template de devis intelligent adapté à votre corps de métier. En 20 minutes, ChatGPT
                génère un devis structuré (description des prestations, quantités, conditions de paiement) que vous
                ajustez et signez. Gain estimé : 2 heures par devis.
              </p>
              <blockquote className="mt-4 border-l-4 border-[var(--accent)] pl-4 text-sm text-slate-600">
                <strong className="text-slate-800">Prompts inclus</strong> : devis gros œuvre, devis second œuvre,
                devis TP, relance impayée, email de confirmation de chantier.
              </blockquote>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-6">
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Module 3 — IA &amp; Appels d&apos;offres : répondre en moins de temps
              </h3>
              <p className="mt-2 text-slate-700">
                Vous apprenez à utiliser l&apos;IA pour lire un CCTP de 80 pages en 10 minutes (extraction des exigences
                clés, identification des clauses à risque), structurer votre mémoire technique, et rédiger les parties
                communes (présentation entreprise, QSE, moyens humains). Gain estimé : 4 à 6 heures par appel
                d&apos;offres.
              </p>
              <blockquote className="mt-4 border-l-4 border-[var(--accent)] pl-4 text-sm text-slate-600">
                <strong className="text-slate-800">Prompts inclus</strong> : analyse CCTP, structuration mémoire
                technique, rédaction moyens humains, planning Gantt automatisé.
              </blockquote>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-6">
              <h3 className="font-display text-lg font-semibold text-slate-900">Module 4 — IA &amp; Gestion de chantier</h3>
              <p className="mt-2 text-slate-700">
                Comptes rendus de chantier en 10 minutes à partir de vos notes vocales ou écrites. Emails de réserve
                au sous-traitant. Convocations de réunion de chantier. Synthèse d&apos;avancement pour le maître
                d&apos;ouvrage. L&apos;IA formate, vous validez.
              </p>
              <blockquote className="mt-4 border-l-4 border-[var(--accent)] pl-4 text-sm text-slate-600">
                <strong className="text-slate-800">Prompts inclus</strong> : CR de chantier, email réserves, lettre de
                mise en demeure, rapport d&apos;avancement, convocation réunion.
              </blockquote>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-6">
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Module 5 — IA &amp; Communication professionnelle
              </h3>
              <p className="mt-2 text-slate-700">
                Vos posts LinkedIn, votre fiche Google Maps, vos réponses aux avis clients, vos emails de prospection —
                rédigés en 3 minutes avec l&apos;IA, dans votre style et votre vocabulaire. Un module particulièrement
                apprécié des dirigeants de PME BTP en Île-de-France qui veulent développer leur visibilité sans y
                consacrer des heures.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-6">
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Module 6 (optionnel intra) — Cas d&apos;usage spécifiques à votre activité
              </h3>
              <p className="mt-2 text-slate-700">
                Pour les formations intra entreprise : nous travaillons sur <strong>vos documents réels</strong>. DPGF,
                CCTP de vos marchés en cours, emails types de votre activité. La formation sort adaptée à votre métier
                précis.
              </p>
            </div>
          </RevealGroup>

          <Reveal>
          <h3 className="not-prose mt-12 font-display text-xl font-bold text-slate-900">
            {FORMATION_IA_BTP_PILLAR_RESULTS_TABLE_TITLE}
          </h3>
          <div className="not-prose mt-4 overflow-x-auto rounded-xl border border-slate-200">
            <table className="min-w-full border-collapse text-left text-sm text-slate-700">
              <thead className="bg-slate-100 font-semibold text-slate-900">
                <tr>
                  <th className="border border-slate-200 px-3 py-2">Tâche</th>
                  <th className="border border-slate-200 px-3 py-2">Avant la formation</th>
                  <th className="border border-slate-200 px-3 py-2">Après la formation</th>
                  <th className="border border-slate-200 px-3 py-2">Gain</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-slate-200 px-3 py-2">Rédaction d&apos;un devis</td>
                  <td className="border border-slate-200 px-3 py-2">2 à 3 heures</td>
                  <td className="border border-slate-200 px-3 py-2">20 à 30 minutes</td>
                  <td className="border border-slate-200 px-3 py-2">~2h30</td>
                </tr>
                <tr className="bg-slate-50/80">
                  <td className="border border-slate-200 px-3 py-2">Compte rendu de chantier</td>
                  <td className="border border-slate-200 px-3 py-2">45 minutes</td>
                  <td className="border border-slate-200 px-3 py-2">10 minutes</td>
                  <td className="border border-slate-200 px-3 py-2">~35 min</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2">Réponse à un appel d&apos;offres</td>
                  <td className="border border-slate-200 px-3 py-2">2 à 3 jours</td>
                  <td className="border border-slate-200 px-3 py-2">1 jour</td>
                  <td className="border border-slate-200 px-3 py-2">~1 journée</td>
                </tr>
                <tr className="bg-slate-50/80">
                  <td className="border border-slate-200 px-3 py-2">Email client difficile</td>
                  <td className="border border-slate-200 px-3 py-2">20 minutes</td>
                  <td className="border border-slate-200 px-3 py-2">3 minutes</td>
                  <td className="border border-slate-200 px-3 py-2">~17 min</td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2">Analyse d&apos;un CCTP (80 pages)</td>
                  <td className="border border-slate-200 px-3 py-2">3 heures</td>
                  <td className="border border-slate-200 px-3 py-2">20 minutes</td>
                  <td className="border border-slate-200 px-3 py-2">~2h40</td>
                </tr>
                <tr className="bg-slate-100 font-semibold text-slate-900">
                  <td className="border border-slate-200 px-3 py-2" colSpan={3}>
                    Total hebdomadaire estimé
                  </td>
                  <td className="border border-slate-200 px-3 py-2">3 à 5h/semaine</td>
                </tr>
              </tbody>
            </table>
          </div>
          <DisclaimerGains className="mt-4" />
          </Reveal>
        </section>

        <section id="cas-usage" className="not-prose mt-10 scroll-mt-24">
          <Reveal as="div" className="space-y-5 text-base leading-relaxed text-slate-700 text-pretty sm:text-justify sm:hyphens-auto">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Cas d&apos;usage : comment utiliser l&apos;IA dans une entreprise du bâtiment
            </h2>
            <p>
              <strong>Exemple BTP — DCE / CCTP :</strong> vous extrayez les exigences, délais et
              clauses à risque d&apos;un CCTP de plusieurs dizaines de pages, puis vous validez chaque
              point avant de chiffrer. Voir{' '}
              <Link href={LINKS.iaAnalyseDce} className="font-semibold text-[var(--accent)] hover:underline">
                analyser un DCE avec l&apos;IA
              </Link>
              .
            </p>
            <p>
              <strong>Exemple BTP — mémoire technique :</strong> vous structurez les parties communes
              (présentation, moyens humains, QSE) à partir de votre dossier type, puis vous adaptez
              au marché. Voir{' '}
              <Link href={LINKS.formationIaAppelsOffresBtp} className="font-semibold text-[var(--accent)] hover:underline">
                formation IA appels d&apos;offres BTP
              </Link>
              .
            </p>
            <p>
              <strong>Exemple BTP — compte rendu de chantier :</strong> vous dictez ou notez les
              faits ; l&apos;IA propose une trame CR ; vous relisez et signez. Voir{' '}
              <Link href={LINKS.iaCompteRenduChantier} className="font-semibold text-[var(--accent)] hover:underline">
                comptes rendus de chantier avec l&apos;IA
              </Link>
              .
            </p>
            <p>
              <strong>Exemple BTP — devis / chiffrage :</strong> l&apos;IA aide à structurer la
              description des prestations ; les quantités et prix restent sous votre contrôle. Voir{' '}
              <Link href={LINKS.iaDevis} className="font-semibold text-[var(--accent)] hover:underline">
                IA devis bâtiment
              </Link>
              .
            </p>
          </Reveal>
        </section>

        <section id="construction" className="not-prose mt-10 scroll-mt-24">
          <Reveal as="div" className="space-y-4 text-slate-700">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Entreprises de construction, MOE et BET en Île-de-France
          </h2>
          <p>
            Au-delà des PME du bâtiment, les <strong>entreprises de construction</strong> de taille
            intermédiaire — entreprises générales TCE, directions travaux, bureaux d&apos;études et{' '}
            <strong>maîtres d&apos;œuvre</strong> — font face aux mêmes enjeux documentaires à plus
            grande échelle : DCE volumineux, mémoires techniques multi-lots, chiffrage DPGF et
            coordination MOA/MOE. La formation s&apos;adapte à ces profils avec un vocabulaire
            corporate et des exercices sur vos dossiers réels.
          </p>
          <p>
            <Link href={LINKS.formationIaConstruction} className="font-semibold text-[var(--accent)] hover:underline">
              Se former à l&apos;IA dans la construction en Île-de-France
            </Link>{' '}
            — page dédiée (usages DCE, mémoires techniques, choix de programme).
          </p>
          <p>
            Pour les équipes MOE et OPC, la{' '}
            <Link href={LINKS.formationIaMaitriseOeuvre} className="font-semibold text-[var(--accent)] hover:underline">
              formation IA pour maîtres d&apos;œuvre (MOE, OPC)
            </Link>{' '}
            couvre CR, OS, avenants et réception ; côté maîtrise d&apos;ouvrage, la{' '}
            <Link href={LINKS.formationIaAssistanceMaitriseOuvrage} className="font-semibold text-[var(--accent)] hover:underline">
              formation IA pour AMO bâtiment
            </Link>{' '}
            vise consultations, dépouillement et reporting — toujours en présentiel en Île-de-France.
          </p>
          </Reveal>
        </section>

        <section id="public" className="not-prose mt-10 scroll-mt-24">
          <Reveal as="div" className="space-y-4 text-slate-700">
          <h2 className="font-display text-2xl font-bold text-slate-900">Pour quels métiers ?</h2>
          <p>
            Cette formation est conçue pour les professionnels du BTP{' '}
            <strong>sans compétences informatiques particulières</strong>. Savoir utiliser un smartphone et naviguer sur
            internet suffit. Voici les profils qui en bénéficient le plus :
          </p>
          <p>
            <strong>Conducteurs de travaux</strong> — pour automatiser les CR de chantier, les emails de réserve et les
            rapports d&apos;avancement. Voir la{' '}
            <Link href={LINKS.formationIaConducteurDeTravaux} className="font-semibold text-[var(--accent)] hover:underline">
              formation IA conducteur de travaux
            </Link>
            .
          </p>
          <p>
            <strong>Chefs d&apos;entreprise et dirigeants de PME BTP</strong> — pour gagner du temps sur les devis, les
            AO, la communication et la prospection. Voir la{' '}
            <Link href={LINKS.formationIaDirigeantPmeBtp} className="font-semibold text-[var(--accent)] hover:underline">
              formation IA pour les PME du BTP
            </Link>
            {' '}ou organiser une{' '}
            <Link href={LINKS.formationIaIntraEntrepriseBtp} className="font-semibold text-[var(--accent)] hover:underline">
              formation IA intra-entreprise
            </Link>
            .
          </p>
          <p>
            <strong>Chargés d&apos;affaires et métreurs</strong> — pour analyser les DCE plus rapidement, structurer les
            mémoires techniques et automatiser les relances commerciales. Voir la{' '}
            <Link href={LINKS.formationChargeAffairesBtp} className="font-semibold text-[var(--accent)] hover:underline">
              formation IA chargé d&apos;affaires BTP
            </Link>
            .
          </p>
          <p>
            <strong>Fonctions support BTP</strong> — assistantes et assistants administratifs, comptables et secrétaires
            de direction dans les PME du bâtiment. Voir la{' '}
            <Link href={LINKS.formationIaAssistanteBtp} className="font-semibold text-[var(--accent)] hover:underline">
              formation IA fonctions support
            </Link>
            .
          </p>
          <p>
            <strong>Ce n&apos;est pas fait pour vous si</strong> vous cherchez une formation théorique sur l&apos;IA en
            général, ou si vous êtes développeur ou data scientist. Cette formation reste centrée sur le terrain et les
            documents du BTP.
          </p>
          </Reveal>
        </section>

        <section id="financement" className="not-prose mt-10 scroll-mt-24">
          <Reveal as="div" className="space-y-4 text-slate-700">
          <h2 className="font-display text-2xl font-bold text-slate-900">Financement Constructys — selon éligibilité</h2>
          <p>
            La formation IA appliquée au bâtiment est dispensée par{' '}
            <strong>Laure Olivié, organisme certifié Qualiopi</strong>, et peut faire l&apos;objet
            d&apos;une prise en charge par Constructys ou votre OPCO, selon votre statut, votre branche professionnelle
            et les conditions en vigueur.
          </p>
          <p>
            <strong>Barèmes Constructys</strong> (plan de développement des compétences) —{' '}
            <Link href={LINKS.financement} className="font-semibold text-[var(--accent)] hover:underline">
              plafonds et conditions selon les règles en vigueur
            </Link>
            , à confirmer sur votre dossier.
          </p>
          <p className="font-semibold text-slate-900">Comment ça marche :</p>
          <ol className="list-inside list-decimal space-y-1">
            <li>Vous contactez Laure pour définir la formation adaptée à votre équipe</li>
            <li>Laure Olivié prépare le dossier de prise en charge Constructys</li>
            <li>Vous soumettez le dossier au moins 15 jours avant la formation</li>
            <li>La formation se déroule — selon convention et dossier accepté, Constructys peut régler directement l&apos;organisme</li>
            <li>Selon votre dossier, vous pouvez ne pas avoir à avancer la part prise en charge</li>
          </ol>
          <p>
            <strong>Pour les entreprises de plus de 50 salariés</strong>, le financement passe par votre OPCO
            (Constructys pour le BTP) dans le cadre du plan de développement des compétences — montage de dossier
            selon éligibilité et barèmes en vigueur.
          </p>
          <p className="rounded-lg border border-amber-200 bg-amber-50/80 p-4 text-sm">
            <strong>TVA</strong> — intra-entreprise : {MENTIONS_TVA_INTRA_COURTE}
          </p>
          <p>
            <Link href={LINKS.financement} className="font-semibold text-[var(--accent)] hover:underline">
              Guide détaillé : financement Constructys formation IA pour le BTP
            </Link>
          </p>
          <div className="pt-6">
            <BlocCtaMilieu />
          </div>
          </Reveal>
        </section>

        <section id="temoignages" className="not-prose mt-10 scroll-mt-24">
          <Reveal>
          <h2 className="font-display text-2xl font-bold text-slate-900">Ce que disent les participants</h2>
          </Reveal>
          <p className="mt-4 text-slate-700">
            <Link href={FORMATION_IA_BTP_PILLAR_AVIS_CLIENTS_CTA.href} className="font-semibold text-[var(--accent)] hover:underline">
              {FORMATION_IA_BTP_PILLAR_AVIS_CLIENTS_CTA.label}
            </Link>
            .
          </p>
          <RevealGroup className="mt-8 space-y-6" staggerMs={45}>
            {FORMATION_IA_BTP_PILLAR_TESTIMONIALS.map((item) => (
              <blockquote
                key={item.attribution}
                className="rounded-2xl border-l-4 border-[var(--accent)] bg-slate-50 p-6 text-slate-800"
              >
                <p className="italic">{item.quote}</p>
                <footer className="mt-3 text-sm font-semibold text-slate-600">— {item.attribution}</footer>
              </blockquote>
            ))}
          </RevealGroup>
          <Reveal className="not-prose mt-10 rounded-2xl border border-slate-200 bg-white p-6 text-slate-700">
            <p className="font-display font-semibold text-slate-900">Mes chiffres</p>
            <ul className="mt-3 list-inside list-disc space-y-1">
              <li>
                <strong>{formatNoteSatisfactionAffichageComplet()}</strong>
              </li>
              <li>
                Clients : FFB Grand Paris, FFB Île-de-France, CSFE, Le Moniteur Formations
              </li>
            </ul>
          </Reveal>
        </section>

        <section id="a-propos" className="not-prose mt-10 scroll-mt-24">
          <Reveal as="div" className="space-y-4 text-slate-700">
          <h2 className="font-display text-2xl font-bold text-slate-900">Qui est Laure Olivié ?</h2>
          <p>
            Laure Olivié est <strong>formatrice IA spécialisée BTP</strong> et fondatrice de l&apos;organisme certifié
            Qualiopi (organisme de formation Laure Olivié · {SITE_CONFIG.identifiantsOrganismeLine}). Son parcours croise la{' '}
            <strong>direction d&apos;ALIA BTP</strong>{' '}
            (travaux publics, 2017-2024), la <strong>gestion de formations au CNFPT</strong> (2009-2019) et un{' '}
            <strong>Master Stratégie d&apos;entreprise</strong> (2021) — une expertise rare : IA générative × réalités terrain.
          </p>
          <p>
            Depuis 2022, elle forme les équipes des fédérations (FFB Grand Paris, FFB IDF, FFB IDF Est), des institutions
            (Le Moniteur Formations, CSFE) et des PME d&apos;Île-de-France sur Claude AI (outil principal) et
            ChatGPT (usages administratifs et comparaison) —
            devis, DCE, CCTP, CR chantier, DOE, PPSPS et mémoires techniques. <strong>Instructrice LinkedIn Learning</strong>{' '}
            (deux cours publiés en 2026).
          </p>
          <p>
            <strong>Sa méthode :</strong> 70 % de pratique sur vos documents réels. Zéro théorie inutile. Des prompts
            adaptés à votre métier que vous utilisez dès le lendemain.
          </p>
          <p>
            <strong>Basée à Paris (75012)</strong>, elle intervient sur toute l&apos;Île-de-France (Paris, 78, 91, 92,
            93, 94, 95) en intra entreprise, et anime des sessions intra (dans vos locaux) ou en session collective, en Île-de-France.
          </p>
          <p className="flex flex-wrap gap-x-3 gap-y-1">
            <Link href={LINKS.aPropos} className="font-semibold text-[var(--accent)] hover:underline">
              En savoir plus sur Laure Olivié
            </Link>
            <span className="text-slate-400" aria-hidden>
              |
            </span>
            <Link href={LINKS.formationIaBtpNiveau1BatimentTp} className="font-semibold text-[var(--accent)] hover:underline">
              Fiche catalogue : Les bases de l&apos;IA pour les professionnels du BTP (programme détaillé)
            </Link>
          </p>
          </Reveal>
        </section>

        <section id="rdv" className="not-prose mt-10 scroll-mt-24">
          <Reveal as="div" className="space-y-4 text-center text-slate-700">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Prochaine étape — visio découverte gratuite (30 min)
          </h2>
          <p className="mx-auto max-w-2xl text-left md:text-center">
            Vous avez lu jusqu&apos;ici — c&apos;est que le sujet vous intéresse. La meilleure façon d&apos;avancer est
            de prendre <strong>30 minutes de visio gratuite</strong> avec Laure.
          </p>
          <p className="mx-auto max-w-2xl text-left md:text-center">Lors de cet appel, vous obtenez :</p>
          <ul className="mx-auto max-w-xl list-inside list-disc space-y-1 text-left">
            <li>Une analyse de votre situation (taille d&apos;entreprise, métier, besoins prioritaires)</li>
            <li>La confirmation de votre éligibilité Constructys</li>
            <li>La proposition de format de formation adaptée à votre équipe</li>
            <li>Les premières réponses à vos questions</li>
          </ul>
          <p className="mx-auto max-w-2xl text-left md:text-center">
            Aucune vente forcée. Si la formation ne vous convient pas, Laure vous le dira directement.
          </p>
          <div className="flex justify-center pt-2">
            <PilierRdvCta
              origin="formation-ia-btp-footer"
              className="inline-flex items-center justify-center rounded-lg bg-[var(--accent)] px-8 py-4 text-center text-lg font-semibold text-white shadow-sm hover:bg-blue-700"
            />
          </div>
          <p className="pt-6 text-left md:text-center">
            Ou contactez Laure directement :<br />
            <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold text-[var(--accent)] hover:underline">
              {SITE_CONFIG.email}
            </a>
            {siteHasPublicPhone() ? (
              <>
                <br />
                <InlinePublicPhoneLink className="font-semibold text-[var(--accent)] hover:underline" />
              </>
            ) : null}
          </p>
          </Reveal>
        </section>

        <section className="not-prose mt-16 border-t border-slate-200 pt-12">
          <h2 className="font-display text-2xl font-bold text-slate-900">
            Formations spécialisées et ressources associées
          </h2>
          <ul className="mt-4 list-inside list-disc space-y-2 text-[var(--accent)] marker:text-[var(--accent)]">
            <li>
              <Link href={LINKS.formationChatgptBtp} className="text-slate-700 hover:underline">
                Formation ChatGPT pour le BTP
              </Link>
            </li>
            <li>
              <Link href={LINKS.formationIaConducteurDeTravaux} className="text-slate-700 hover:underline">
                IA pour les conducteurs de travaux
              </Link>
            </li>
            <li>
              <Link href={LINKS.formationIaAppelsOffresBtp} className="text-slate-700 hover:underline">
                Formation IA appels d&apos;offres BTP
              </Link>
            </li>
            <li>
              <Link href={LINKS.formationMaitriserClaudeAiBtp} className="text-slate-700 hover:underline">
                Formation Claude pour le bâtiment
              </Link>
            </li>
            <li>
              <Link href={LINKS.formationIaMaitriseOeuvre} className="text-slate-700 hover:underline">
                Formation IA maîtrise d&apos;œuvre (MOE, OPC)
              </Link>
            </li>
            <li>
              <Link href={LINKS.formationIaAssistanceMaitriseOuvrage} className="text-slate-700 hover:underline">
                Formation IA assistance maîtrise d&apos;ouvrage (AMO)
              </Link>
            </li>
          </ul>
        </section>

        <section className="not-prose mt-16 border-t border-slate-200 pt-12">
          <h2 className="font-display text-2xl font-bold text-slate-900">Liens vers nos formations spécialisées</h2>
          <ul className="mt-4 list-inside list-disc space-y-2 text-[var(--accent)] marker:text-[var(--accent)]">
            <li>
              <Link href={LINKS.formationElectricienBtp} className="text-slate-700 hover:underline">
                Formation IA pour l&apos;électricien
              </Link>
            </li>
            <li>
              <Link href={LINKS.formationPlombierBtp} className="text-slate-700 hover:underline">
                Formation IA pour la plomberie-chauffagerie
              </Link>
            </li>
            <li>
              <Link href={LINKS.iaDevis} className="text-slate-700 hover:underline">
                IA &amp; Devis bâtiment — automatiser son chiffrage
              </Link>
            </li>
            <li>
              <Link href={LINKS.formationAO} className="text-slate-700 hover:underline">
                Catalogue — IA &amp; Appels d&apos;offres BTP (NIV-02)
              </Link>
            </li>
            <li>
              <Link href={LINKS.blog} className="text-slate-700 hover:underline">
                Blog — tous les articles sur l&apos;IA dans le BTP
              </Link>
            </li>
            <li>
              <Link href={LINKS.formationIaMaitriseOeuvre} className="text-slate-700 hover:underline">
                Catalogue — IA et maîtrise d&apos;œuvre (NIV-05)
              </Link>
            </li>
            <li>
              <Link href={LINKS.formationIaAssistanceMaitriseOuvrage} className="text-slate-700 hover:underline">
                Catalogue — IA et AMO bâtiment (NIV-11)
              </Link>
            </li>
          </ul>
        </section>

        <p className="not-prose mt-12 text-center text-xs text-slate-500">
          Laure Olivié · {SITE_CONFIG.identifiantsOrganismeLine} · {CONTACT.address} ·{' '}
          {SITE_CONFIG.email}
          {siteHasPublicPhone() ? (
            <>
              {' '}
              · <InlinePublicPhoneLink className="text-[var(--accent)] hover:underline" />
            </>
          ) : null}{' '}
          · {SITE_CONFIG.url.replace(/^https?:\/\//, '')}
        </p>
      </article>

      <RenvoiFicheCatalogue programmeRef="NIV-01" contexte="pour les professionnels du BTP" />

      <div className="mx-auto max-w-3xl px-4 pb-4">
        <GuideIaBtpEncart variant="31-prompts" />
      </div>

      <RelatedLinks
        path={PATH}
        excludeHrefs={[LINKS.formationIaMaitriseOeuvre, LINKS.formationIaAssistanceMaitriseOuvrage]}
      />

      <div className="mx-auto max-w-3xl px-4 pb-8">
        <FAQSection
          items={faqItems}
          title="Questions fréquentes — formation IA pour le BTP et formation IA bâtiment"
        />
      </div>

      <div className="border-t border-slate-200 bg-slate-50 px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <AllerPlusLoin
            links={[
              { href: LINKS.blogFormationIaBtpGuide2026, label: 'Guide blog : formation IA appliquée au bâtiment 2026' },
              { href: LINKS.formationParis, label: 'Formation IA pour le BTP Paris' },
              { href: LINKS.formationYvelines, label: 'Formation IA pour les pros du BTP Yvelines (78)' },
              { href: LINKS.diagnostic, label: 'Diagnostic IA pour le BTP (gratuit)' },
              { href: LINKS.barometreIaBtpIdf, label: 'Baromètre IA BTP Île-de-France 2026' },
              { href: LINKS.checklist, label: 'Checklist IA pour le BTP' },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
