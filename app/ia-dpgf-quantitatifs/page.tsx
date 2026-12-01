import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { FAQSection } from '@/components/landing/FAQSection';
import { SchemaHowTo } from '@/components/seo/SchemaHowTo';
import { CalendlyEmbed } from '@/components/CalendlyEmbed';
import { EnBref } from '@/app/components/EnBref';
import { buildMetadata, getFAQSchema } from '@/lib/seo';
import type { FAQItem } from '@/lib/faq';
import { CTA_RDV_LABEL } from '@/lib/cta-rdv-label';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { OFC_SEC } from '@/lib/ofc-section-classes';
import { FINANCEMENT_FORMULATION_PRUDENTE } from '@/lib/financement-copy';
import { RelatedLinks } from '@/components/RelatedLinks';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { SITE_CONFIG } from '@/lib/seo';

export const revalidate = 3600;

const PATH = '/ia-dpgf-quantitatifs';

const META_TITLE = 'DPGF et quantitatifs avec l’IA (MOE, métré)';
const META_DESCRIPTION =
  'Structurer DPGF et quantitatifs avec l’IA : méthode en 5 étapes, croisement CCTP et métré. Formation IA BTP en présentiel Île-de-France, Qualiopi. OPCO selon éligibilité.';

const EN_BREF =
  'La DPGF (décomposition du prix global et forfaitaire) décline le marché poste par poste ; le quantitatif en fixe les quantités estimatives. Laure Olivié, OFC Création d’Entreprise, décrit comment ChatGPT ou Claude aident à structurer des bordereaux et repérer les écarts CCTP — plans, métré et prix restent contrôlés par le MOE, le métreur ou l’économiste, en présentiel en Île-de-France.';

export const metadata = buildMetadata({
  title: META_TITLE,
  description: META_DESCRIPTION,
  descriptionFinal: true,
  path: PATH,
  openGraphType: 'website',
  keywords: [
    'DPGF IA',
    'quantitatif IA BTP',
    'métré ChatGPT',
    'Claude DPGF maîtrise d’œuvre',
    'décomposition prix forfaitaire IA',
  ],
});

const STEPS = [
  {
    name: 'Fixer le type de bordereau (DPGF, DQE, BPU)',
    text: 'DPGF forfaitaire, DQE avec quantités estimatives, BPU entreprise : l’IA doit connaître le type avant de proposer des colonnes.',
    prompt:
      'Tu es économiste MOE. Opération : [nom], lot [n°]. Type de pièce visée : [DPGF / DQE]. Liste les colonnes obligatoires, les pièces à croiser (CCTP, plans, métré) et 5 erreurs fréquentes à éviter sur ce type de bordereau.',
  },
  {
    name: 'Décomposer le CCTP en postes DPGF',
    text: 'Partez du descriptif technique lot par lot. Une prestation CCTP = un ou plusieurs postes DPGF, sans inventer de lot hors périmètre.',
    prompt:
      'À partir de cet extrait CCTP lot [X] : [texte], propose une trame DPGF : n° | libellé poste | unité | commentaire technique. Marque [À VÉRIFIER] si la prestation CCTP est floue. N’ajoute pas de prix.',
  },
  {
    name: 'Intégrer le métré et les quantités',
    text: 'Minutes de métré, relevés, exports Excel : l’IA structure un brouillon quantitatif ; chaque quantité se recontrôle sur plan ou terrain.',
    prompt:
      'Voici ma minute de métré / notes : [données]. Produit un tableau : poste DPGF | unité | quantité provisoire | source / hypothèse. Marque [À CONFIRMER SUR RELEVÉ] sur toute quantité non sourcée. Pas de prix.',
  },
  {
    name: 'Croiser CCTP ↔ DPGF ↔ quantitatif',
    text: 'Repérez postes sans fondement CCTP, exigences orphelines, unités incohérentes, doublons entre lots.',
    prompt:
      'Compare CCTP [extrait], DPGF [tableau] et quantitatif [tableau]. Liste : 1) postes sans base CCTP 2) exigences CCTP sans poste 3) unités incohérentes 4) doublons inter-lots. Priorise par criticité.',
  },
  {
    name: 'Contrôle MOE / métreur avant diffusion',
    text: 'Check-list avant intégration au DCE ou avant chiffrage entreprise : cohérence, complétude, pas de quantité « fantôme ».',
    prompt:
      'Check-list finale DPGF/quantitatif BTP (12 points) : cohérence unités, lots, interfaces, OT, essais, DOE. Statut OK / à corriger / N/A par point. Rappelle : les prix et la responsabilité restent humains.',
  },
] as const;

const FAQ_ITEMS: FAQItem[] = [
  {
    q: 'L’IA peut-elle calculer les quantités d’un métré à ma place ?',
    a: 'Elle peut structurer notes et croquis en tableau provisoire. Les quantités définitives se vérifient sur relevé, plans et métré humain — surtout pour les ouvertures, métrés complexes et interfaces.',
  },
  {
    q: 'Quelle différence entre DPGF et quantitatif ?',
    a: 'La DPGF décompose le forfait par postes (quantités souvent indicatives). Le quantitatif (ou DQE) fixe des quantités estimatives pour comparer les offres. L’IA aide aux deux sur la structure — pas sur le prix.',
  },
  {
    q: 'Peut-on générer une DPGF depuis un PDF de plans ?',
    a: 'Les PDF de plans donnent des lectures partielles (listes de plans, cartouches). Le métré fiable reste humain ou issu de DAO ; l’IA complète la structuration textuelle.',
  },
  {
    q: 'Côté entreprise : même méthode que la MOE ?',
    a: `Oui pour structurer et contrôler, avec un angle chiffrage. Voir <a href="${LINKS.formationIaMetreurEconomisteConstruction}">formation IA métreur économiste</a> et <a href="${LINKS.formationIaEtudesPrixChiffrageBtp}">formation études de prix et chiffrage</a> en présentiel Île-de-France.`,
  },
  {
    q: 'L’IA chiffre-t-elle les postes DPGF ?',
    a: 'Non pour un usage contractuel : elle peut suggérer des ordres de grandeur à titre indicatif, mais prix, marges et BPU se valident dans votre outil métier.',
  },
  {
    q: 'Quelle formation pour DPGF et quantitatifs avec l’IA ?',
    a: `La <a href="${LINKS.formationIaMaitriseOeuvre}">formation IA maîtrise d’œuvre</a> travaille CCTP, DPGF et consultation. ${FINANCEMENT_FORMULATION_PRUDENTE}`,
  },
];

export default function IaDpgfQuantitatifsPage() {
  const faqSchema = getFAQSchema(FAQ_ITEMS);
  const base = SITE_CONFIG.url.replace(/\/$/, '');

  return (
    <>
      <BreadcrumbJsonLd
        id="schema-breadcrumb-ia-dpgf-quantitatifs"
        items={[
          { name: 'Accueil', url: `${base}/` },
          { name: 'Ressources', url: `${base}${LINKS.ressources}` },
          { name: 'DPGF et quantitatifs', url: `${base}${PATH}` },
        ]}
      />
      <SchemaHowTo
        name="Structurer DPGF et quantitatifs avec l’IA"
        description="Méthode en 5 étapes pour DPGF, métré et croisement CCTP, sous validation MOE ou métreur."
        totalTime="PT75M"
        steps={STEPS.map((s) => ({ name: s.name, text: `${s.text} Prompt type : ${s.prompt}` }))}
      />
      {faqSchema ? <JsonLd id="schema-ia-dpgf-quantitatifs-faq" schema={faqSchema} /> : null}

      <article className="ofc-editorial">
        <section className={`${OFC_SEC.white} border-b border-slate-200`}>
          <div className="ofc-section-inner max-w-4xl">
            <h1 className="mt-6 font-display text-2xl font-bold leading-tight text-slate-900 md:text-2xl">
              DPGF et quantitatifs avec l&apos;IA : méthode MOE et métré
            </h1>
            <EnBref className="mt-5">
              <p>{EN_BREF}</p>
            </EnBref>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              Un quantitatif mal calé bloque la consultation entière : postes oubliés, unités
              incohérentes, prix forfaitaires incompréhensibles. L&apos;IA accélère la structuration
              et le contrôle croisé — pas le visa des quantités ni le chiffrage. Enchaînements :{' '}
              <Link href={LINKS.iaRedactionCctp} className={OFC_LINK}>
                rédaction CCTP
              </Link>
              ,{' '}
              <Link href={LINKS.iaAnalyseOffresMoe} className={OFC_LINK}>
                comparatif des offres
              </Link>
              ,{' '}
              <Link href={LINKS.iaAnalyseDce} className={OFC_LINK}>
                analyse DCE
              </Link>
              . Formation MOE en présentiel en Île-de-France :{' '}
              <Link href={LINKS.formationIaMaitriseOeuvre} className={OFC_LINK}>
                programme maîtrise d&apos;œuvre
              </Link>
              .
            </p>
          </div>
        </section>

        <section className={OFC_SEC.muted} aria-labelledby="dpgf-types">
          <div className="ofc-section-inner max-w-4xl">
            <h2 id="dpgf-types" className="font-display text-2xl font-bold text-slate-900">
              DPGF, DQE, BPU : où intervient l&apos;IA ?
            </h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="min-w-full text-left text-sm text-slate-700">
                <thead className="bg-[#F2F2F2] text-slate-900">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Document</th>
                    <th className="px-4 py-3 font-semibold">Rôle</th>
                    <th className="px-4 py-3 font-semibold">Aide IA / validation</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium">DPGF</td>
                    <td className="px-4 py-3">Décomposition forfaitaire MOA/MOE</td>
                    <td className="px-4 py-3">Structure postes · MOE valide</td>
                  </tr>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium">Quantitatif / DQE</td>
                    <td className="px-4 py-3">Quantités estimatives pour comparer</td>
                    <td className="px-4 py-3">Brouillon métré · métreur valide</td>
                  </tr>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium">BPU</td>
                    <td className="px-4 py-3">Prix unitaires entreprise</td>
                    <td className="px-4 py-3">Contrôles libellés · économiste valide</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-500">
              L&apos;IA prépare, le maître d&apos;œuvre, le métreur ou l&apos;économiste valide.
            </p>
          </div>
        </section>

        <section className={OFC_SEC.white} aria-labelledby="methode-dpgf">
          <div className="ofc-section-inner max-w-4xl">
            <h2 id="methode-dpgf" className="font-display text-2xl font-bold text-slate-900">
              Méthode pas à pas
            </h2>
            <ol className="mt-8 space-y-8">
              {STEPS.map((step, i) => (
                <li key={step.name} className="rounded-2xl border border-slate-200 bg-[#F2F2F2] p-6">
                  <p className="text-sm font-semibold uppercase tracking-wide text-[#377CF3]">
                    Étape {i + 1}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-slate-900">{step.name}</h3>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">{step.text}</p>
                  <pre className="mt-4 overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm leading-relaxed text-slate-100 whitespace-pre-wrap">
                    {step.prompt}
                  </pre>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={OFC_SEC.mutedCompact}>
          <div className="ofc-section-inner max-w-4xl rounded-2xl border border-[#377CF3]/25 bg-[#377CF3] px-6 py-8 text-white md:px-10">
            <h2 className="font-display text-xl font-bold md:text-2xl">
              Cadrer DPGF, métré et formation MOE
            </h2>
            <p className="mt-3 text-blue-100">
              Visio découverte gratuite — session sur vos bordereaux en présentiel Île-de-France.
            </p>
            <div className="mt-6">
              <CalendlyEmbed
                type="link"
                variant="on-accent"
                campaign="ia-dpgf-quantitatifs-mid"
                ctaPosition="middle"
                className="inline-flex items-center rounded-lg bg-white px-5 py-3 font-semibold text-[#377CF3] hover:bg-slate-50"
              />
            </div>
          </div>
        </section>

        <FAQSection
          id="faq-dpgf-quantitatifs"
          title="FAQ"
          subtitle="DPGF, quantitatifs et métré assistés par l’IA."
          items={FAQ_ITEMS}
        />

        <RelatedLinks
          path={PATH}
          excludeHrefs={[
            LINKS.formationIaMaitriseOeuvre,
            LINKS.formationIaMetreurEconomisteConstruction,
            LINKS.iaRedactionCctp,
            LINKS.iaAnalyseOffresMoe,
          ]}
        />

        <section className={`${OFC_SEC.accent} scroll-mt-24`}>
          <div className="ofc-section-inner max-w-4xl text-center">
            <h2 className="font-display text-2xl font-bold md:text-2xl">{CTA_RDV_LABEL}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-blue-100">
              30 minutes pour cadrer DPGF, consultation et formation — présentiel Île-de-France.
            </p>
            <div className="mt-8">
              <CalendlyEmbed
                type="link"
                variant="on-accent"
                campaign="ia-dpgf-quantitatifs-footer"
                ctaPosition="footer"
                className="inline-flex items-center rounded-lg bg-white px-6 py-3.5 font-semibold text-[#377CF3] hover:bg-slate-50"
              />
            </div>
          </div>
        </section>
      </article>
    </>
  );
}