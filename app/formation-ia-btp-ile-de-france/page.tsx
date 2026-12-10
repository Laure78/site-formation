import Link from 'next/link';
import { CalendlyEmbed } from '@/components/CalendlyEmbed';
import { JsonLd } from '@/components/JsonLd';
import { ContentUpdatedLine } from '@/components/seo/ContentUpdatedLine';
import { FAQSection } from '@/components/landing/FAQSection';
import { EnBref } from '@/app/components/EnBref';
import { VoirAussi } from '@/components/VoirAussi';
import { buildMetadata, getFAQSchema, SITE_CONFIG } from '@/lib/seo';
import type { FAQItem } from '@/lib/faq';
import {
  buildFormationIaCourseJsonLd,
  getFormationIleDeFrancePageLocalBusinessJsonLd,
  getFormationIleDeFrancePageWebPageJsonLd,
  IDF_COURSE_AREA_SERVED_NAMES,
} from '@/lib/seo-formation-ia-schemas';
import { getPillarPageContentUpdatedAt } from '@/lib/content-updated-at';
import { SOCIAL_PROOF, IDF_ZONE_INTERVENTION } from '@/lib/constants';
import { PROOF } from '@/lib/proof';
import { FINANCEMENT_FORMULATION_PRUDENTE } from '@/lib/financement-copy';
import { LINKS } from '@/lib/internal-links';
import { isParcoursMetiers2027Visible } from '@/lib/parcours-metiers-2027-visibility';
import { voirAussiIdfProps } from '@/lib/voir-aussi';
import { CSFE_NOM_COMPLET } from '@/lib/csfe';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import {
  OFC_SEC,
  OFC_SECTION_INNER_ARTICLE,
} from '@/lib/ofc-section-classes';
import { getCatalogueFormationsCount, getFormationsCatalogue } from '@/lib/formations-catalogue-display';
import { FormationsCatalogueInteractive } from '@/components/formations/FormationsCatalogueInteractive';
import { RelatedLinks } from '@/components/RelatedLinks';
import { LIBELLE_EFFECTIF_GROUPE_NIV02 } from '@/lib/tarifs-sessions';
import { FORMATION_IA_BTP_GEO_LINKS, FORMATION_IA_BTP_METIERS } from '@/lib/formation-ia-btp-pillar-content';

import { RenvoiFicheCatalogue } from '@/components/qualiopi/RenvoiFicheCatalogue';
import { formatAnneesExperienceBTP } from '@/lib/data/indicateurs-resultats';

export const revalidate = 3600;

const PATH = '/formation-ia-btp-ile-de-france';

/** Segment sans suffixe — `buildMetadata` ajoute « | Laure Olivié » (total ≤ 60). */
const META_TITLE = 'Formation IA BTP Île-de-France';
/** 155 caractères — phrase complète, sans ellipse */
const META_DESCRIPTION = `Formation IA pour le BTP en Île-de-France : devis, DCE et CR en présentiel. Qualiopi, financement OPCO possible selon éligibilité. Visio découverte 30 min.`;

export const metadata = buildMetadata({
  title: META_TITLE,
  description: META_DESCRIPTION,
  descriptionFinal: true,
  path: PATH,
  openGraphType: 'website',
  keywords: [
    'formation IA bâtiment Île-de-France',
    'formation IA construction Île-de-France',
    'formation IA BTP IDF',
    'formation ChatGPT bâtiment',
    'Qualiopi Constructys',
  ],
  image: {
    url: '/images/formation-ia-btp-laure-olivie-ile-de-france.webp',
    width: 1024,
    height: 682,
    alt: 'Formation IA bâtiment et construction en Île-de-France — Laure Olivié, Qualiopi',
  },
});

const COURSE_JSON_LD = {
  ...buildFormationIaCourseJsonLd({
    areaServed: [...IDF_COURSE_AREA_SERVED_NAMES],
  }),
  about: [
    { '@type': 'Thing', name: 'Bâtiment' },
    { '@type': 'Thing', name: 'Construction' },
    { '@type': 'Thing', name: 'Travaux publics' },
    { '@type': 'Place', name: 'Île-de-France' },
  ],
  keywords:
    'formation IA bâtiment, formation IA construction, formation IA BTP Île-de-France, ChatGPT BTP, Constructys',
};

const FAQ_IDF: FAQItem[] = [
  {
    q: 'Où se déroulent les formations en Île-de-France ?',
    a: `Inter et intra en présentiel en Île-de-France : ${IDF_ZONE_INTERVENTION}. Siège OFC à Paris (75012). Hors IDF : intra sur demande à Bordeaux, Lyon, Nantes et Rennes — voir les pages métropoles du site.`,
  },
  {
    q: 'La formation IA construction est-elle finançable par Constructys ?',
    a: `${FINANCEMENT_FORMULATION_PRUDENTE} Les plafonds et l'éligibilité dépendent de votre situation (entreprise BTP cotisante Constructys). Un devis et une estimation de prise en charge sont transmis après la visio découverte.`,
  },
  {
    q: 'Intervenez-vous à Paris et en petite/grande couronne ?',
    a: `Oui. Les sessions couvrent ${IDF_ZONE_INTERVENTION}. Pour un besoin centré sur Paris, voir aussi la page formation IA à Paris.`,
  },
  {
    q: 'Sur quels documents travaille-t-on en formation ?',
    a: `Sur vos documents BTP réels : devis, DCE/CCTP, mémoires techniques, comptes rendus de chantier, DOE et emails. L'objectif est une méthode opérationnelle dès le lendemain, avec validation métier de votre côté.`,
  },
  {
    q: 'Combien de professionnels avez-vous formés ?',
    a: `OFC ne publie pas de cumul d'effectifs formés. Les indicateurs de satisfaction Qualiopi sont détaillés sur ${LINKS.indicateursResultats}.`,
  },
  {
    q: 'Comment choisir une formation selon mon métier (conducteur, chargé d’affaires, MOE) ?',
    a: isParcoursMetiers2027Visible()
      ? `Le <a href="${LINKS.parcoursMetiers}">parcours métiers</a> regroupe les modules par fonction ; le <a href="${LINKS.formations}">catalogue</a> détaille durées et prérequis (4 h, 7 h ou 14 h sur 2 jours selon la fiche).`
      : `Le <a href="${LINKS.formations}">catalogue des formations IA BTP</a> détaille durées, prérequis et publics cibles (4 h, 7 h ou 14 h sur 2 jours selon la fiche).`,
  },
];

export default function FormationIaBtpIleDeFrancePage() {
  const catalogueFormations = getFormationsCatalogue();
  const catalogueCount = getCatalogueFormationsCount();
  const localBusinessSchema = getFormationIleDeFrancePageLocalBusinessJsonLd();
  const faqSchema = getFAQSchema(FAQ_IDF);

  return (
    <>
      <JsonLd id="schema-formation-idf-course" schema={COURSE_JSON_LD} />
      <JsonLd id="schema-formation-idf-webpage" schema={getFormationIleDeFrancePageWebPageJsonLd()} />
      <JsonLd id="schema-formation-idf-localbusiness" schema={localBusinessSchema} />
      {faqSchema ? <JsonLd id="schema-formation-idf-faq" schema={faqSchema} /> : null}

      <article className="ofc-editorial">
        <section className={`${OFC_SEC.white} border-b border-slate-200`}>
          <div className={OFC_SECTION_INNER_ARTICLE}>
            <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-[#377CF3]">
              Présentiel · organisme certifié Qualiopi · Constructys · Île-de-France
            </p>
            <h1 className="mt-4 font-display text-2xl font-bold leading-tight text-slate-900 md:text-2xl lg:text-2xl">
              Formation IA pour le BTP en Île-de-France
            </h1>
            <ContentUpdatedLine
              date={getPillarPageContentUpdatedAt('/formation-ia-btp-ile-de-france')}
              className="mt-2 text-xs text-slate-500"
            />
            <EnBref>
              <p>
                En Île-de-France, Laure Olivié propose des formations IA pour le BTP via organisme de formation Laure Olivié, organisme certifié Qualiopi : sessions en présentiel uniquement, sur documents
                réels — devis, DCE, mémoires techniques, comptes rendus. Catalogue intra ou inter ; financement OPCO
                possible selon éligibilité. </p>
            </EnBref>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              Laure Olivié forme les TPE et PME du bâtiment et de la construction en présentiel uniquement, en
              Île-de-France uniquement : devis, DCE, comptes rendus et administratif sur vos documents réels.{' '}
              Organisme
              certifié Qualiopi — {FINANCEMENT_FORMULATION_PRUDENTE}
            </p>
            <p className="mt-6 text-base leading-relaxed text-slate-600">
              <Link href={LINKS.formations} className={OFC_LINK}>
                Voir le catalogue des formations IA BTP
              </Link>
              {' · '}
              <Link href={LINKS.formationIaConstruction} className={OFC_LINK}>
                Formations IA pour la construction
              </Link>
              {' · '}
              <Link href={LINKS.appelsOffres} className={OFC_LINK}>
                Veille appels d&apos;offres IDF
              </Link>
            </p>
          </div>
        </section>

        <section className={OFC_SEC.muted} aria-labelledby="docs-btp-reels">
          <div className="ofc-section-inner max-w-4xl">
            <h2 id="docs-btp-reels" className="font-display text-2xl font-bold text-slate-900 md:text-2xl">
              Une formation IA sur vos documents BTP réels
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
              Chaque session de 4 h s&apos;appuie sur vos pièces de chantier et d&apos;études — pas de théorie
              générique. Vous repartez avec une méthode applicable dès le lendemain.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                'Devis et chiffrage',
                'Analyse DCE / CCTP',
                'Mémoires techniques',
                'Comptes rendus de chantier',
                'DOE et documents de réception',
                'Emails et relances clients',
              ].map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800 shadow-sm"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={OFC_SEC.white} aria-labelledby="catalogue-idf-heading">
          <div className="mx-auto max-w-6xl">
            <h2
              id="catalogue-idf-heading"
              className="font-display text-2xl font-bold text-slate-900 md:text-2xl"
            >
              Les {catalogueCount} formations IA en Île-de-France
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 md:text-lg">
              Même catalogue que la page{' '}
              <Link href={LINKS.formations} className={OFC_LINK}>
                formations IA pour le BTP
              </Link>
              — effectifs et tarifs à jour (ex. appels d&apos;offres : {LIBELLE_EFFECTIF_GROUPE_NIV02}). Présentiel
              uniquement, sessions intra ou inter, sur {IDF_ZONE_INTERVENTION}. Le catalogue compte aussi une{' '}
              <Link href={LINKS.formationIaMaitriseOeuvre} className={OFC_LINK}>
                formation IA pour maîtres d&apos;œuvre
              </Link>{' '}
              et une{' '}
              <Link href={LINKS.formationIaAssistanceMaitriseOuvrage} className={OFC_LINK}>
                formation IA assistance à maîtrise d&apos;ouvrage
              </Link>{' '}
              pour les équipes MOEX et AMO.
            </p>
            <div className="mt-10">
              <FormationsCatalogueInteractive formations={catalogueFormations} catalogueCount={catalogueCount} />
            </div>
          </div>
        </section>

        <section className={OFC_SEC.white} aria-labelledby="departements-idf-heading">
          <div className="ofc-section-inner max-w-4xl">
            <h2 id="departements-idf-heading" className="font-display text-2xl font-bold text-slate-900 md:text-2xl">
              Formation IA BTP par département
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
              Huit départements d&apos;Île-de-France — Paris en tête, puis petite et grande couronne. Chaque page
              département renvoie vers ce hub et vers{' '}
              <Link href={LINKS.formationIaParis} className={OFC_LINK}>
                la formation IA à Paris
              </Link>
              .
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {FORMATION_IA_BTP_GEO_LINKS.filter((l) => l.href !== LINKS.formationIleDeFrance).map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="block rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800 shadow-sm hover:border-[#377CF3]/40"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={OFC_SEC.muted} aria-labelledby="intra-inter-idf">
          <div className="ofc-section-inner max-w-4xl">
            <h2 id="intra-inter-idf" className="font-display text-2xl font-bold text-slate-900 md:text-2xl">
              intra ou inter, partout en Île-de-France
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
              Sessions <strong>intra</strong> (dans vos locaux) ou <strong>inter</strong> en salle —{' '}
              {IDF_ZONE_INTERVENTION}. Si votre besoin est centré sur la capitale,
              consultez la{' '}
              <Link href={LINKS.formationIaParis} className={OFC_LINK} title="Formation IA à Paris">
                formation IA à Paris
              </Link>
              . Pour choisir le prestataire, découvrez{' '}
              <Link href={LINKS.formateurIaBtp} className={OFC_LINK} title="Organisme de formation IA spécialisé construction">
                Laure Olivié, organisme IA spécialisé construction
              </Link>
              .
            </p>
          </div>
        </section>

        <section className={OFC_SEC.white} aria-labelledby="metiers-idf-heading">
          <div className="ofc-section-inner max-w-4xl">
            <h2 id="metiers-idf-heading" className="font-display text-2xl font-bold text-slate-900 md:text-2xl">
              Formations IA par métier du BTP
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
              Depuis ce pilier Île-de-France, accédez aux landings métier prioritaires. Les pages département
              (75, 77, 78, 91, 92, 93, 94, 95) sont listées juste après, dans le maillage géo.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {FORMATION_IA_BTP_METIERS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="block rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800 shadow-sm hover:border-[#377CF3]/40"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={OFC_SEC.mutedCompact}>
          <div className="ofc-section-inner max-w-4xl rounded-2xl border border-[#377CF3]/25 bg-[#377CF3] px-6 py-8 text-white md:px-10 md:py-10">
            <h2 className="font-display text-xl font-bold md:text-2xl">
              Cadrer votre formation IA en Île-de-France
            </h2>
            <p className="mt-3 text-blue-100">
              30 min en visio : format intra ou inter, financement Constructys selon éligibilité, sans engagement.
            </p>
            <div className="mt-6">
              <CalendlyEmbed
                type="link"
                variant="on-accent"
                campaign="idf-mid-page"
                ctaPosition="middle"
                className="inline-flex items-center rounded-lg bg-white px-5 py-3 font-semibold text-[#377CF3] hover:bg-slate-50"
               />
            </div>
          </div>
        </section>

        <section className={OFC_SEC.white} aria-labelledby="pourquoi-laure-idf">
          <div className="ofc-section-inner max-w-4xl">
            <h2 id="pourquoi-laure-idf" className="font-display text-2xl font-bold text-slate-900 md:text-2xl">
              Pourquoi Laure Olivié
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
              Formatrice IA spécialisée BTP depuis 2022, après {formatAnneesExperienceBTP()} comme ancienne dirigeante d’une entreprise de travaux publics (ALIA
              BTP). Références : FFB Grand Paris, {CSFE_NOM_COMPLET}, instructrice LinkedIn Learning.
              Méthode entièrement pratique, présentiel en Île-de-France.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600 md:text-lg">
              En savoir plus sur{' '}
              <Link href={LINKS.aPropos} className={OFC_LINK} title="À propos de Laure Olivié">
                Laure Olivié
              </Link>
              , ou parcourir les{' '}
              <Link href={LINKS.formations} className={OFC_LINK} title="Catalogue formations IA pour le BTP">
                programmes catalogue — organisme certifié Qualiopi de 4 h
              </Link>
              .
            </p>
          </div>
        </section>

        <RelatedLinks
          path={LINKS.formationIleDeFrance}
          excludeHrefs={[
            LINKS.formationIaParis,
            ...FORMATION_IA_BTP_METIERS.map((m) => m.href),
          ]}
        />

        <FAQSection
          id="faq-idf"
          title="FAQ"
          subtitle="Réponses concrètes sur le présentiel, le financement et la couverture francilienne."
          items={FAQ_IDF}
        />

        <section id="rdv" className={`${OFC_SEC.accent} scroll-mt-24`}>
          <div className="ofc-section-inner max-w-4xl text-center">
            <h2 className="font-display text-2xl font-bold md:text-2xl">
              Prendre RDV
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-blue-100">
              Diagnostic de 30 minutes pour choisir la formation IA adaptée à votre équipe du bâtiment ou de la
              construction en Île-de-France.
            </p>
            <div className="mt-8">
              <CalendlyEmbed
                type="link"
                variant="on-accent"
                campaign="idf-footer"
                ctaPosition="footer"
                className="inline-flex items-center rounded-lg bg-white px-6 py-3.5 font-semibold text-[#377CF3] hover:bg-slate-50"
               />
            </div>
          </div>
        </section>

        <section className={`${OFC_SEC.whiteCompact} ofc-section--divide-0`}>
          <div className={OFC_SECTION_INNER_ARTICLE}>
            <VoirAussi
              {...voirAussiIdfProps({
                currentPath: PATH,
                excludeHrefs: [
                  LINKS.formations,
                  LINKS.formationIaParis,
                  LINKS.formateurIaBtp,
                  LINKS.aPropos,
                ],
              })}
            />
          </div>
        </section>

        <RenvoiFicheCatalogue programmeRef="NIV-01" contexte="en Île-de-France" />
      </article>
    </>
  );
}
