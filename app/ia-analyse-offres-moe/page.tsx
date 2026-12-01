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

const PATH = '/ia-analyse-offres-moe';

const META_TITLE = 'Analyse et comparatif des offres avec l’IA (MOE)';
const META_DESCRIPTION =
  'Comparatif des offres et rapport d’analyse (RAO) avec l’IA : méthode MOE en 5 étapes. Formation IA en présentiel Île-de-France, Qualiopi. Prise en charge OPCO selon éligibilité.';

const EN_BREF =
  'En phase ACT, la maîtrise d’œuvre compare DPGF, mémoires techniques et critères du règlement de consultation. OFC Création d’Entreprise (Laure Olivié) décrit comment ChatGPT ou Claude structurent contrôles, tableaux comparatifs et brouillon de rapport d’analyse des offres — la note et l’attribution restent humaines, en présentiel en Île-de-France.';

export const metadata = buildMetadata({
  title: META_TITLE,
  description: META_DESCRIPTION,
  descriptionFinal: true,
  path: PATH,
  openGraphType: 'website',
  keywords: [
    'comparatif des offres IA',
    'rapport d’analyse des offres',
    'dépouillement des offres IA',
    'analyse des offres maîtrise d’œuvre',
    'tableau comparatif offres travaux',
  ],
});

const STEPS = [
  {
    name: 'Rassembler le règlement de consultation et les pièces',
    text: 'RC (critères et pondération), DPGF/DQE du DCE, estimation MOE, liste des offres reçues par lot. Sans RC, l’IA ne peut pas aligner le RAO.',
    prompt:
      'Tu es assistant MOE — phase ACT. Opération : [nom, lot]. Voici le RC (critères, pondération, variantes). Liste les pièces manquantes pour un comparatif complet et les 5 vigilances avant ouverture des offres.',
  },
  {
    name: 'Contrôler chaque DPGF remise',
    text: 'Comparez DCE vs remise : quantités, unités, postes non chiffrés, postes ajoutés. Privilégiez Excel ; l’IA lit mal les PDF scannés.',
    prompt:
      "Contexte : lot [n°]. Pièces : DPGF DCE + DPGF entreprise [A]. Rôle : économiste rigoureux. Action : tableau (n° poste | DCE | remise | anomalie). Ton : factuel — n'interprète pas, signale.",
  },
  {
    name: 'Construire le tableau comparatif',
    text: 'Par poste : estimation MOE, chaque entreprise, écarts en € et en %. Signalez les postes hors seuil pour la négociation.',
    prompt:
      'À partir des DPGF contrôlées et de mon estimation [données], construis un comparatif par poste : estimation | A | B | C, écarts % vs estimation et vs moyenne. Signale écarts > [x] %. Indique les formules Excel à recontrôler.',
  },
  {
    name: 'Synthétiser les mémoires techniques',
    text: 'Croisez mémoires avec critères RC (méthode, moyens, QSE). L’IA résume et cite — elle ne note pas à votre place.',
    prompt:
      'Critères RC : [liste pondérée]. Mémoires : [extraits A, B, C]. Pour chaque critère : preuves citées par entreprise, manques, questions à poser en négociation. Ne donne pas de note finale.',
  },
  {
    name: 'Préparer le rapport d’analyse des offres (RAO)',
    text: 'Brouillon structuré : synthèse financière, analyse technique, offres anormalement basses à investiguer, proposition motivée (sans décision automatique).',
    prompt:
      'Rédige une trame de rapport d’analyse des offres (marché public travaux) : 1) rappel procédure 2) tableau synthèse prix 3) analyse par critère RC 4) points de négociation 5) questions ouvertes pour le MOA. Ton : neutre, factuel, [À COMPLÉTER] si donnée absente.',
  },
] as const;

const FAQ_ITEMS: FAQItem[] = [
  {
    q: 'L’IA peut-elle rédiger le rapport d’analyse des offres (RAO) ?',
    a: 'Elle peut produire une trame et des paragraphes factuels à partir de vos tableaux et critères RC. La rédaction définitive, la motivation de la proposition et la responsabilité du MOE ou de l’AMO restent humaines.',
  },
  {
    q: 'Quelle différence avec le tutoriel dépouillement des offres ?',
    a: `Le <a href="${LINKS.blogTutoDepouillementOffresIa}">tutoriel dépouillement</a> détaille la phase ACT pas à pas. Cette page regroupe la méthode complète (DPGF, comparatif, mémoires, RAO) pour la maîtrise d’œuvre.`,
  },
  {
    q: 'Peut-on comparer des offres à partir de PDF scannés ?',
    a: 'C’est fragile : erreurs de lecture et montants faux. Exportez les DPGF en Excel ou tableau structuré, puis faites intervenir l’IA sur des données vérifiables.',
  },
  {
    q: 'L’IA détecte-t-elle les offres anormalement basses ?',
    a: 'Elle peut signaler des postes ou totaux hors norme par rapport à l’estimation ou à la moyenne. L’analyse juridique et la procédure (CCP) restent votre cadre — elle ne propose pas d’élimination automatique.',
  },
  {
    q: 'Côté AMO : même méthode ?',
    a: `Oui pour l’analyse documentaire. Les missions AMO/MOA peuvent s’appuyer sur la même logique ; voir la <a href="${LINKS.formationIaAssistanceMaitriseOuvrage}">formation IA AMO bâtiment</a>.`,
  },
  {
    q: 'Quelle formation pour analyser les offres avec l’IA ?',
    a: `La <a href="${LINKS.formationIaMaitriseOeuvre}">formation IA maîtrise d’œuvre</a> (7 h, présentiel Île-de-France) travaille DCE, comparatif d’offres et synthèses sur vos dossiers. ${FINANCEMENT_FORMULATION_PRUDENTE}`,
  },
];

export default function IaAnalyseOffresMoePage() {
  const faqSchema = getFAQSchema(FAQ_ITEMS);
  const base = SITE_CONFIG.url.replace(/\/$/, '');

  return (
    <>
      <BreadcrumbJsonLd
        id="schema-breadcrumb-ia-analyse-offres-moe"
        items={[
          { name: 'Accueil', url: `${base}/` },
          { name: 'Ressources', url: `${base}${LINKS.ressources}` },
          { name: 'Analyser et comparer les offres', url: `${base}${PATH}` },
        ]}
      />
      <SchemaHowTo
        name="Analyser et comparer les offres avec l’IA — méthode MOE"
        description="Contrôle DPGF, tableau comparatif, synthèse mémoires et trame de RAO avec validation humaine."
        totalTime="PT90M"
        steps={STEPS.map((s) => ({ name: s.name, text: `${s.text} Prompt type : ${s.prompt}` }))}
      />
      {faqSchema ? <JsonLd id="schema-ia-analyse-offres-moe-faq" schema={faqSchema} /> : null}

      <article className="ofc-editorial">
        <section className={`${OFC_SEC.white} border-b border-slate-200`}>
          <div className="ofc-section-inner max-w-4xl">
            <h1 className="mt-6 font-display text-2xl font-bold leading-tight text-slate-900 md:text-2xl">
              Analyser et comparer les offres avec l&apos;IA : méthode maîtrise d&apos;œuvre
            </h1>
            <EnBref className="mt-5">
              <p>{EN_BREF}</p>
            </EnBref>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              Après réception des offres, le goulot d&apos;étranglement est souvent le même : DPGF à
              contrôler, écarts à expliquer, mémoires à croiser avec le RC, puis rapport à rédiger.
              L&apos;IA prépare les tableaux et les brouillons ; le MOE ou l&apos;AMO valide chaque
              chiffre et chaque motivation. Méthodes complémentaires :{' '}
              <Link href={LINKS.iaAnalyseDce} className={OFC_LINK}>
                analyse DCE
              </Link>
              ,{' '}
              <Link href={LINKS.iaRedactionCctp} className={OFC_LINK}>
                rédaction CCTP
              </Link>
              ,{' '}
              <Link href={LINKS.iaDpgfQuantitatifs} className={OFC_LINK}>
                DPGF et quantitatifs
              </Link>
              ,{' '}
              <Link href={LINKS.formationIaMaitriseOeuvre} className={OFC_LINK}>
                formation IA maîtrise d&apos;œuvre
              </Link>{' '}
              en présentiel en Île-de-France.
            </p>
          </div>
        </section>

        <section className={OFC_SEC.muted} aria-labelledby="offres-moe-roles">
          <div className="ofc-section-inner max-w-4xl">
            <h2 id="offres-moe-roles" className="font-display text-2xl font-bold text-slate-900">
              Phase ACT : ce que l&apos;IA peut faire — et ce qu&apos;elle ne fait pas
            </h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="min-w-full text-left text-sm text-slate-700">
                <thead className="bg-[#F2F2F2] text-slate-900">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Tâche</th>
                    <th className="px-4 py-3 font-semibold">Aide IA</th>
                    <th className="px-4 py-3 font-semibold">Validation métier</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium">Contrôle DPGF</td>
                    <td className="px-4 py-3">Écarts quantités, unités, postes vides</td>
                    <td className="px-4 py-3">Oui — recalcul Excel</td>
                  </tr>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium">Comparatif financier</td>
                    <td className="px-4 py-3">Tableaux et écarts en %</td>
                    <td className="px-4 py-3">Oui — seuils et cohérence lots</td>
                  </tr>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium">Lecture mémoires</td>
                    <td className="px-4 py-3">Synthèse par critère RC</td>
                    <td className="px-4 py-3">Oui — note et motivation</td>
                  </tr>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium">RAO / proposition</td>
                    <td className="px-4 py-3">Trame et paragraphes factuels</td>
                    <td className="px-4 py-3">Oui — signature MOE/MOA</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className={OFC_SEC.white} aria-labelledby="methode-offres">
          <div className="ofc-section-inner max-w-4xl">
            <h2 id="methode-offres" className="font-display text-2xl font-bold text-slate-900">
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
            <p className="mt-8 text-base leading-relaxed text-slate-600">
              Version détaillée avec exemples :{' '}
              <Link href={LINKS.blogTutoDepouillementOffresIa} className={OFC_LINK}>
                tutoriel dépouillement des offres avec l&apos;IA
              </Link>
              .
            </p>
          </div>
        </section>

        <section className={OFC_SEC.mutedCompact}>
          <div className="ofc-section-inner max-w-4xl rounded-2xl border border-[#377CF3]/25 bg-[#377CF3] px-6 py-8 text-white md:px-10">
            <h2 className="font-display text-xl font-bold md:text-2xl">
              Cadrer une session ACT / comparatif d&apos;offres
            </h2>
            <p className="mt-3 text-blue-100">
              Visio découverte gratuite — formation MOE en présentiel Île-de-France sur vos consultations.
            </p>
            <div className="mt-6">
              <CalendlyEmbed
                type="link"
                variant="on-accent"
                campaign="ia-analyse-offres-moe-mid"
                ctaPosition="middle"
                className="inline-flex items-center rounded-lg bg-white px-5 py-3 font-semibold text-[#377CF3] hover:bg-slate-50"
              />
            </div>
          </div>
        </section>

        <FAQSection
          id="faq-analyse-offres-moe"
          title="FAQ"
          subtitle="Comparatif des offres et RAO avec l’IA — maîtrise d’œuvre et AMO."
          items={FAQ_ITEMS}
        />

        <RelatedLinks
          path={PATH}
          excludeHrefs={[
            LINKS.formationIaMaitriseOeuvre,
            LINKS.blogTutoDepouillementOffresIa,
            LINKS.iaAnalyseDce,
            LINKS.formationIaBtp,
          ]}
        />

        <section className={`${OFC_SEC.accent} scroll-mt-24`}>
          <div className="ofc-section-inner max-w-4xl text-center">
            <h2 className="font-display text-2xl font-bold md:text-2xl">{CTA_RDV_LABEL}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-blue-100">
              30 minutes pour cadrer dépouillement, DPGF et formation MOE — présentiel Île-de-France.
            </p>
            <div className="mt-8">
              <CalendlyEmbed
                type="link"
                variant="on-accent"
                campaign="ia-analyse-offres-moe-footer"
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