import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { FAQSection } from '@/components/landing/FAQSection';
import { SchemaHowTo } from '@/components/seo/SchemaHowTo';
import { CtaVisio } from '@/components/CtaVisio';
import { buildMetadata, getFAQSchema } from '@/lib/seo';
import type { FAQItem } from '@/lib/faq';
import { CTA_RDV_LABEL } from '@/lib/cta-rdv-label';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { OFC_SEC } from '@/lib/ofc-section-classes';
import { PublicHeroFrame } from '@/components/layout/PublicHeroFrame';
import { PUBLIC_HERO_H1, PUBLIC_HERO_INNER, PUBLIC_HERO_LEAD } from '@/lib/public-hero-frame';
import { FINANCEMENT_FORMULATION_PRUDENTE } from '@/lib/financement-copy';
import { RelatedLinks } from '@/components/RelatedLinks';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { SITE_CONFIG } from '@/lib/seo';

export const revalidate = 3600;

const PATH = '/ia-redaction-cctp';

const META_TITLE = 'Rédiger un CCTP avec l’IA (maîtrise d’œuvre)';
const META_DESCRIPTION =
  'Rédiger un CCTP avec l’IA : méthode MOE en 5 étapes, prompts et contrôles humains. Présentiel Île-de-France, Qualiopi. OPCO selon éligibilité.';

export const metadata = buildMetadata({
  title: META_TITLE,
  description: META_DESCRIPTION,
  descriptionFinal: true,
  path: PATH,
  openGraphType: 'website',
  keywords: [
    'rédiger un CCTP avec l’IA',
    'CCTP ChatGPT maîtrise d’œuvre',
    'Claude rédaction CCTP',
    'CCTP IA BTP',
    'formation IA MOE',
  ],
});

const STEPS = [
  {
    name: 'Cadrer le périmètre (lot, phase, références)',
    text: 'Listez lots, interfaces, normes et pièces de référence (plans, notice MOA, contrat cadre). L’IA ne doit pas inventer le périmètre.',
    prompt:
      'Tu es assistant MOE BTP. Voici mon opération : [intitulé, lots, phase]. Dresse la liste des documents nécessaires pour rédiger le CCTP du lot [X] et les 5 points à clarifier avec le MOA avant rédaction.',
  },
  {
    name: 'Extraire les prescriptions obligatoires',
    text: 'À partir du contrat cadre, de la notice ou d’un CCTP type, faites ressortir prescriptions imposées, choix MOA et variantes interdites.',
    prompt:
      'À partir de ces extraits [coller textes anonymisés], liste les prescriptions obligatoires pour le lot [X] : matériaux, performances, essais, entreprises types. Tableau : prescription | source | niveau (imposé / à préciser).',
  },
  {
    name: 'Rédiger le brouillon par lot (méthode CRAFT)',
    text: 'Contexte, rôle MOE, action, format et ton : une section à la fois, sans copier-coller aveugle du marché précédent.',
    prompt:
      'Contexte : MOE rédige le CCTP lot [gros œuvre]. Rôle : rédacteur technique BTP. Action : rédige l’article « [thème] » en respectant [normes]. Format : titres numérotés style CCTP public. Ton : prescriptif, sans promesse de performance inventée. Base-toi uniquement sur : [faits fournis].',
  },
  {
    name: 'Contrôler CCTP ↔ DPGF ↔ plans',
    text: 'Recoupez unités, postes manquants, doublons entre lots et mentions contradictoires avec les plans.',
    prompt:
      'Compare ce CCTP lot [X] avec cette DPGF [extrait] et cette liste de plans [indices]. Signale : poste CCTP absent de DPGF, unité incohérente, lot en chevauchement, référence plan manquante. Priorise par criticité.',
  },
  {
    name: 'Relecture MOE avant diffusion',
    text: 'Le maître d’œuvre valide conformité contractuelle, technique et juridique avant envoi au MOA ou aux entreprises.',
    prompt:
      'Check-list finale MOE : 12 points de contrôle avant publication du CCTP (DTU, coordination lots, maintenance, essais, DOE, interfaces). Pour chaque point : statut OK / à corriger / N/A et action.',
  },
] as const;

const FAQ_ITEMS: FAQItem[] = [
  {
    q: 'Peut-on rédiger un CCTP entier avec ChatGPT ou Claude ?',
    a: 'L’IA accélère la structuration et la rédaction de brouillons par article. Elle ne remplace pas la responsabilité du maître d’œuvre : normes, interfaces, quantités et visa restent humains.',
  },
  {
    q: 'Quelle différence entre rédiger un CCTP et analyser un CCTP ?',
    a: `Côté MOE, on <strong>rédige</strong> le document (marché neuf, lotissement, MOP). Côté entreprise en réponse à un appel d’offres, on <strong>analyse</strong> le CCTP du DCE — voir le <a href="${LINKS.blogAnalyserCctpMethode20Min}">tutoriel analyse CCTP</a> et <a href="${LINKS.iaAnalyseDce}">analyser un DCE avec l’IA</a>.`,
  },
  {
    q: 'L’IA évite-t-elle les incohérences CCTP / DPGF ?',
    a: 'Elle peut signaler des écarts probables si vous lui fournissez les deux textes. Le recoupement final avec les plans et le métré reste une tâche du MOE ou du métreur.',
  },
  {
    q: 'Peut-on partir d’un CCTP type ou contrat cadre ?',
    a: 'Oui : c’est la pratique la plus sûre. L’IA adapte la trame aux spécificités du projet — vous contrôlez chaque dérogation et chaque prescription nouvelle.',
  },
  {
    q: 'Mes données de marché sont-elles protégées ?',
    a: 'Ne déposez pas de dossiers MOA sensibles dans une IA grand public sans cadre (compte pro, anonymisation, charte d’usage). La formation MOE traite ces règles en premier.',
  },
  {
    q: 'Quelle formation pour rédiger des CCTP avec l’IA ?',
    a: `La <a href="${LINKS.formationIaMaitriseOeuvre}">formation IA maîtrise d’œuvre</a> (7 h, présentiel Île-de-France) travaille CCTP, DPGF et DCE sur vos pièces anonymisées. ${FINANCEMENT_FORMULATION_PRUDENTE}`,
  },
];

export default function IaRedactionCctpPage() {
  const faqSchema = getFAQSchema(FAQ_ITEMS);
  const base = SITE_CONFIG.url.replace(/\/$/, '');

  return (
    <>
      <BreadcrumbJsonLd
        id="schema-breadcrumb-ia-redaction-cctp"
        items={[
          { name: 'Accueil', url: `${base}/` },
          { name: 'Ressources', url: `${base}${LINKS.ressources}` },
          { name: 'Rédiger un CCTP avec l’IA', url: `${base}${PATH}` },
        ]}
      />
      <SchemaHowTo
        name="Rédiger un CCTP avec l’IA — méthode maîtrise d’œuvre"
        description="Méthode en 5 étapes pour structurer la rédaction d’un CCTP avec ChatGPT ou Claude, sous validation MOE."
        totalTime="PT60M"
        steps={STEPS.map((s) => ({ name: s.name, text: `${s.text} Prompt type : ${s.prompt}` }))}
      />
      {faqSchema ? <JsonLd id="schema-ia-redaction-cctp-faq" schema={faqSchema} /> : null}

      <article className="ofc-editorial">
        <PublicHeroFrame>
          <div className={`${PUBLIC_HERO_INNER} max-w-4xl`}>
            <h1 className={PUBLIC_HERO_H1}>
              <PublicHeroTitleText title="Rédiger un CCTP avec l’IA. Une méthode pour la maîtrise d’œuvre." />
            </h1>
            <p className={PUBLIC_HERO_LEAD}>
              Rédiger un CCTP, c&apos;est prescrire sans ambiguïté ce que les entreprises doivent exécuter.
              L&apos;IA ne signe pas le document : elle vous aide à structurer, reformuler et contrôler — vous
              validez chaque article avant diffusion. En présentiel en Île-de-France, la{' '}
              <Link href={LINKS.formationIaMaitriseOeuvre} className={OFC_LINK}>
                formation IA maîtrise d&apos;œuvre
              </Link>{' '}
              et le{' '}
              <Link href={LINKS.parcoursMaitreOeuvre} className={OFC_LINK}>
                parcours maître d&apos;œuvre
              </Link>{' '}
              reprennent cette méthode sur vos trames réelles.
            </p>
          </div>
        </PublicHeroFrame>

        <section className={OFC_SEC.muted} aria-labelledby="cctp-moe-ia">
          <div className="ofc-section-inner max-w-4xl">
            <h2 id="cctp-moe-ia" className="font-display text-2xl font-bold text-slate-900">
              Où l&apos;IA intervient — et où le MOE tranche
            </h2>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="min-w-full text-left text-sm text-slate-700">
                <thead className="bg-[#F2F2F2] text-slate-900">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Tâche</th>
                    <th className="px-4 py-3 font-semibold">Aide possible de l&apos;IA</th>
                    <th className="px-4 py-3 font-semibold">Validation MOE</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium">Plan du CCTP par lot</td>
                    <td className="px-4 py-3">Proposer une trame à partir du contrat cadre</td>
                    <td className="px-4 py-3">Oui — périmètre et lots</td>
                  </tr>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium">Articles techniques</td>
                    <td className="px-4 py-3">Brouillons, reformulation, harmonisation du style</td>
                    <td className="px-4 py-3">Oui — conformité normes et MOA</td>
                  </tr>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium">Cohérence CCTP / DPGF</td>
                    <td className="px-4 py-3">Repérage d&apos;écarts textuels</td>
                    <td className="px-4 py-3">Oui — métré et plans</td>
                  </tr>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium">Visa et diffusion</td>
                    <td className="px-4 py-3">Check-list de relecture</td>
                    <td className="px-4 py-3">Oui — signature et envoi</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-500">
              Formulation de principe : l&apos;IA prépare, le maître d&apos;œuvre valide.
            </p>
            <h3 className="mt-10 font-display text-xl font-semibold text-slate-900">
              Exemple fictif : un article de CCTP trop vague, puis reformulé
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Cas pédagogique, sans chantier réel. L&apos;extrait d&apos;origine laisse trop de
              latitude à l&apos;entreprise. L&apos;IA peut proposer une reformulation ; le MOE
              conserve les choix techniques, les normes citées et les essais.
            </p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Formulation trop ouverte
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  « Les menuiseries seront de bonne qualité, posées selon les règles de l&apos;art.
                  L&apos;entreprise prévoira les joints nécessaires. »
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#377CF3]">
                  Brouillon à valider par le MOE
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  « Menuiseries extérieures aluminium à rupture de pont thermique, Uw ≤ [valeur
                  notice MOA]. Pose en applique selon DTU 36.5. Calfeutrement : [type de joint
                  prescrit]. Essais d&apos;étanchéité à l&apos;air : [protocole prévu au marché].
                  Toute variante est soumise au visa du MOE. »
                </p>
              </div>
            </div>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Points à contrôler avant diffusion : performances issues de la notice MOA (pas
              inventées), DTU réellement applicable, interfaces avec le gros œuvre et le second
              œuvre, et cohérence avec la DPGF du même lot. Si une valeur manque, le brouillon doit
              écrire [À COMPLÉTER] plutôt que de la combler.
            </p>
          </div>
        </section>

        <section className={OFC_SEC.white} aria-labelledby="methode-cctp">
          <div className="ofc-section-inner max-w-4xl">
            <h2 id="methode-cctp" className="font-display text-2xl font-bold text-slate-900">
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
              Cadrer une session CCTP / MOE
            </h2>
            <p className="mt-3 text-blue-100">
              Rendez-vous découverte gratuit — puis formation en présentiel en Île-de-France sur vos trames.
            </p>
            <div className="mt-6">
              <CtaVisio
                src="ia-redaction-cctp-mid"
                className="inline-flex items-center rounded-lg bg-white px-5 py-3 font-semibold text-[#377CF3] hover:bg-slate-50"
              />
            </div>
          </div>
        </section>

        <section className={OFC_SEC.white} aria-labelledby="suite-cctp">
          <div className="ofc-section-inner max-w-4xl">
            <h2 id="suite-cctp" className="font-display text-2xl font-bold text-slate-900">
              Après le CCTP : DCE, offres et DPGF
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Une fois le CCTP stabilisé, la consultation mobilise DCE, analyses d&apos;offres et quantitatifs.
              Voir{' '}
              <Link href={LINKS.iaAnalyseDce} className={OFC_LINK}>
                analyser un DCE avec l&apos;IA
              </Link>
              , la{' '}
              <Link href={LINKS.iaAnalyseOffresMoe} className={OFC_LINK}>
                méthode comparatif des offres et RAO
              </Link>
              , les{' '}
              <Link href={LINKS.iaDpgfQuantitatifs} className={OFC_LINK}>
                DPGF et quantitatifs avec l&apos;IA
              </Link>
              , le{' '}
              <Link href={LINKS.blogIaCctpPlansExecution} className={OFC_LINK}>
                tutoriel CCTP et plans d&apos;exécution
              </Link>{' '}
              , le{' '}
              <Link href={LINKS.guideMaitriseOeuvreIa} className={OFC_LINK}>
                guide maîtrise d&apos;œuvre et IA
              </Link>
              {' '}et les modalités de{' '}
              <Link href={LINKS.financement} className={OFC_LINK}>
                financement OPCO selon éligibilité
              </Link>
              .
            </p>
          </div>
        </section>

        <FAQSection
          id="faq-redaction-cctp"
          title="FAQ"
          subtitle="Rédiger un CCTP avec l’IA — réponses pour MOE."
          items={FAQ_ITEMS}
        />

        <RelatedLinks
          path={PATH}
          excludeHrefs={[
            LINKS.formationIaMaitriseOeuvre,
            LINKS.formationIaBtp,
            LINKS.guideMaitriseOeuvreIa,
            LINKS.parcoursMaitreOeuvre,
          ]}
        />

        <section className={`${OFC_SEC.accent} scroll-mt-24`}>
          <div className="ofc-section-inner max-w-4xl text-center">
            <h2 className="font-display text-2xl font-bold md:text-2xl">{CTA_RDV_LABEL}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-blue-100">
              15 minutes pour cadrer CCTP, DPGF et usages MOE — présentiel Île-de-France.
            </p>
            <div className="mt-8">
              <CtaVisio
                src="ia-redaction-cctp-footer"
                className="inline-flex items-center rounded-lg bg-white px-6 py-3.5 font-semibold text-[#377CF3] hover:bg-slate-50"
              />
            </div>
          </div>
        </section>
      </article>
    </>
  );
}