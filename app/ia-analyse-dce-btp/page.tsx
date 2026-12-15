import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { FAQSection } from '@/components/landing/FAQSection';
import { SchemaHowTo } from '@/components/seo/SchemaHowTo';
import { CtaVisio } from '@/components/CtaVisio';
import { EnBref } from '@/app/components/EnBref';
import { buildMetadata, getFAQSchema } from '@/lib/seo';
import type { FAQItem } from '@/lib/faq';
import { CTA_RDV_LABEL } from '@/lib/cta-rdv-label';
import { LINKS } from '@/lib/internal-links';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { OFC_SEC } from '@/lib/ofc-section-classes';
import { FINANCEMENT_FORMULATION_PRUDENTE } from '@/lib/financement-copy';
import { RelatedLinks } from '@/components/RelatedLinks';
import { GuideIaBtpEncart } from '@/components/guides/GuideIaBtpEncart';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { SITE_CONFIG } from '@/lib/seo';

export const revalidate = 3600;

const PATH = '/ia-analyse-dce-btp';

const META_TITLE = 'IA et analyse de DCE dans le BTP';
const META_DESCRIPTION =
  "Analyse DCE (CCTP, CCAP, RC) avec l'IA : méthode et points de vigilance. Formation IA BTP, présentiel IDF, Qualiopi, OPCO selon éligibilité.";

const EN_BREF =
  'Un DCE, ou dossier de consultation des entreprises, regroupe les pièces transmises aux candidats d’un marché. L’IA (Claude ou ChatGPT) aide à extraire exigences, délais, pénalités et points de vigilance à partir du CCTP, du CCAP et du RC. La décision GO/NO GO et la validation commerciale restent humaines.';

export const metadata = buildMetadata({
  title: META_TITLE,
  description: META_DESCRIPTION,
  descriptionFinal: true,
  path: PATH,
  openGraphType: 'website',
  keywords: [
    'analyser DCE avec IA',
    'analyse CCTP IA BTP',
    'ChatGPT DCE appel offres',
    'Claude analyse DCE',
    "formation IA appels d'offres BTP",
  ],
});

const STEPS = [
  {
    name: 'Préparer les pièces (CCTP, CCAP, RC)',
    text: "Regroupez CCTP, CCAP, règlement de consultation (RC) et extraits DPGF utiles. Anonymisez les données sensibles si besoin.",
    prompt:
      "Tu es assistant appels d'offres BTP. Voici la liste des pièces de mon DCE : [liste]. Indique ce qui manque (CCTP, CCAP, RC, DPGF, AE) pour une analyse GO/NO GO structurée.",
  },
  {
    name: 'Extraire les 15 infos critiques',
    text: "Faites sortir délai, pénalités, seuils, modalités de variante, critères d'attribution, lots et assujettissements.",
    prompt:
      "À partir de ces pièces DCE BTP, extrais exactement 15 infos critiques (délais, pénalités, variantes, pondération RC, lots, assurances, conditions d'exécution). Tableau : info | pièce source | impact commercial.",
  },
  {
    name: 'Repérer les clauses à risque / éliminatoires',
    text: "Ciblez ce qui peut vous sortir du marché : références exigées, capacités, certifications, clauses financières. Vous validez chaque point.",
    prompt:
      'Repère les clauses potentiellement éliminatoires ou à fort risque pour une PME BTP (références, capacité technique/financière, certifications, pénalités). Classe : critique / à vérifier / mineur. Cite la pièce.',
  },
  {
    name: 'Synthétiser les exigences pour le mémoire',
    text: "Transformez l'analyse en brief pour la rédaction du mémoire technique (méthode, moyens, QSE, planning).",
    prompt:
      "À partir de mon analyse DCE, rédige un brief mémoire technique : attentes du RC, preuves à fournir, sections priorisées, points où mon offre peut se différencier. Liste à puces actionnable.",
  },
  {
    name: 'Décider Go / No Go',
    text: "L'IA structure le scoring ; la décision commerciale reste la vôtre.",
    prompt:
      'Propose une grille GO/NO GO BTP (charge, marge probable, risques clauses, capacité à répondre). Score chaque critère 1–5 avec justification. Ne décide pas à ma place : conclus par les 3 questions à trancher en comité.',
  },
] as const;

const FAQ_ITEMS: FAQItem[] = [
  {
    q: "Peut-on analyser un CCTP avec l'IA ?",
    a: "Oui. L'IA aide à extraire exigences, incohérences et points de vigilance d'un CCTP volumineux. Vous relisez, croisez avec le CCAP/RC et validez toute décision commerciale ou technique.",
  },
  {
    q: "L'IA remplace-t-elle le chargé d'affaires ?",
    a: "Non. Elle assiste : elle accélère la lecture et la synthèse. Le GO/NO GO, le positionnement prix et la responsabilité de l'offre restent humains.",
  },
  {
    q: "Mes données d'appel d'offres sont-elles protégées ?",
    a: "Ne déposez jamais un DCE sensible dans une IA grand public sans cadre. Préférez un environnement pro (ex. Claude Pro / entreprises) ou anonymisez. La formation couvre les pratiques adaptées aux dossiers clients. Voir aussi les recommandations de la CNIL sur l'IA.",
  },
  {
    q: 'Combien de temps gagne-t-on sur un DCE ?',
    a: "Selon le volume et la qualité des pièces, beaucoup d'équipes passent d'une lecture brute longue à une première synthèse structurée en une fraction du temps — toujours avec relecture métier. Les gains dépendent du dossier.",
  },
  {
    q: 'Comment croiser CCTP et CCAP sans se perdre dans le DCE ?',
    a: `Demandez une synthèse par lot (prestations CCTP) puis une grille risques/délais (CCAP). Recoupez les deux tableaux à la main avant le GO/NO GO. Mémoire technique : <a href="${LINKS.iaMemoireTechnique}">IA mémoire technique BTP</a>.`,
  },
  {
    q: "Quelle formation pour analyser un DCE avec l'IA ?",
    a: `La formation IA dédiée aux appels d'offres BTP travaille sur vos vrais DCE en présentiel en Île-de-France. ${FINANCEMENT_FORMULATION_PRUDENTE}`,
  },
  {
    q: 'Peut-on déposer tout le DCE d’un coup ?',
    a: 'C’est possible, mais l’analyse est plus fiable pièce par pièce. Commencez toujours par le règlement de la consultation.',
  },
  {
    q: 'L’IA peut-elle vérifier que j’ai les qualifications demandées ?',
    a: 'Elle peut lister les qualifications et références exigées par le RC. C’est à vous de vérifier que vous les avez, et de rassembler les justificatifs.',
  },
  {
    q: 'Comment éviter qu’elle oublie une pièce à fournir ?',
    a: 'Demandez une liste des pièces avec l’article du RC pour chacune, puis cochez-la vous-même en relisant le RC.',
  },
];

export default function IaAnalyseDceBtpPage() {
  const faqSchema = getFAQSchema(FAQ_ITEMS);
  const base = SITE_CONFIG.url.replace(/\/$/, '');

  return (
    <>
      <BreadcrumbJsonLd
        id="schema-breadcrumb-ia-analyse-dce"
        items={[
          { name: 'Accueil', url: `${base}/` },
          { name: 'Ressources', url: `${base}${LINKS.ressources}` },
          { name: 'Analyser un DCE avec l’IA', url: `${base}${PATH}` },
        ]}
      />
      <SchemaHowTo
        name="Analyser un DCE avec l'IA — méthode BTP"
        description="Méthode en 5 étapes pour structurer l'analyse d'un DCE (CCTP, CCAP, RC) avec l'IA, sous validation métier."
        totalTime="PT45M"
        steps={STEPS.map((s) => ({ name: s.name, text: `${s.text} Prompt type : ${s.prompt}` }))}
      />
      {faqSchema ? <JsonLd id="schema-ia-analyse-dce-faq" schema={faqSchema} /> : null}

      <article className="ofc-editorial">
        <section className={`${OFC_SEC.white} border-b border-slate-200`}>
          <div className="ofc-section-inner max-w-4xl">
            <h1 className="mt-6 font-display text-2xl font-bold leading-tight text-slate-900 md:text-2xl">
              Analyser un DCE avec l&apos;IA : la méthode pour le BTP
            </h1>
            <EnBref className="mt-5">
              <p>{EN_BREF}</p>
            </EnBref>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              Un DCE, c&apos;est souvent des heures de lecture — et le risque de rater une clause
              éliminatoire. L&apos;IA ne décide pas à votre place : elle structure l&apos;analyse pour
              que vous alliez plus vite, sans déléguer le GO / NO GO. Les cabinets de maîtrise
              d&apos;œuvre peuvent prolonger cette lecture avec la{' '}
              <Link href={LINKS.formationIaMaitriseOeuvre} className={OFC_LINK}>
                formation IA pour maîtres d&apos;œuvre
              </Link>{' '}
              (CCTP, DPGF, consultation).
            </p>
          </div>
        </section>

        <section className={OFC_SEC.muted} aria-labelledby="pieces-dce-ia">
          <div className="ofc-section-inner max-w-4xl">
            <h2 id="pieces-dce-ia" className="font-display text-2xl font-bold text-slate-900">
              Pièces du DCE : ce que l&apos;IA peut aider à faire
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Un DCE, ou dossier de consultation des entreprises, regroupe les documents transmis aux
              entreprises candidates. Voici le rôle typique de l&apos;IA — et la validation obligatoire.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="min-w-full text-left text-sm text-slate-700">
                <thead className="bg-[#F2F2F2] text-slate-900">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Pièce</th>
                    <th className="px-4 py-3 font-semibold">Aide possible de l&apos;IA</th>
                    <th className="px-4 py-3 font-semibold">Validation nécessaire</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium">CCTP</td>
                    <td className="px-4 py-3">Extraire exigences techniques, DTU, incohérences</td>
                    <td className="px-4 py-3">Oui — contrôle métier</td>
                  </tr>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium">CCAP</td>
                    <td className="px-4 py-3">Repérer délais, pénalités, assurances, variantes</td>
                    <td className="px-4 py-3">Oui — impact contractuel</td>
                  </tr>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium">RC</td>
                    <td className="px-4 py-3">Critères d&apos;attribution, pondération, pièces à remettre</td>
                    <td className="px-4 py-3">Oui — stratégie d&apos;offre</td>
                  </tr>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium">DPGF / DQE</td>
                    <td className="px-4 py-3">Structurer la lecture des postes (pas le chiffrage)</td>
                    <td className="px-4 py-3">Oui — quantités et prix humains</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-500">
              Les productions générées par l&apos;IA doivent être contrôlées avant utilisation commerciale
              ou contractuelle.
            </p>
            <h3 className="mt-8 font-display text-xl font-semibold text-slate-900">
              Analyse des offres côté maîtrise d&apos;œuvre
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Après consultation, le MOE ou le MOA compare mémoires techniques, bordereaux et
              variantes. L&apos;IA prépare des grilles d&apos;écarts et des synthèses — la note et la
              décision restent humaines. La{' '}
              <Link href={LINKS.formationIaMaitriseOeuvre} className={OFC_LINK}>
                formation IA pour maîtres d&apos;œuvre
              </Link>{' '}
              , la{' '}
              <Link href={LINKS.iaAnalyseOffresMoe} className={OFC_LINK}>
                méthode comparatif des offres et RAO
              </Link>{' '}
              et le tutoriel{' '}
              <Link href={LINKS.blogTutoDepouillementOffresIa} className={OFC_LINK}>
                dépouillement des offres avec l&apos;IA
              </Link>{' '}
              couvrent ces usages en présentiel Île-de-France.
            </p>
            <h3 className="mt-8 font-display text-xl font-semibold text-slate-900">
              Réponse entreprise aux appels d&apos;offres
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Côté entreprise, le même DCE sert à construire le GO/NO GO et le mémoire. L&apos;IA
              accélère la lecture du CCTP et du CCAP ; le chargé d&apos;affaires valide prix, risques et
              engagement. Programme catalogue :{' '}
              <Link href={LINKS.formationAO} className={OFC_LINK}>
                formation IA appels d&apos;offres BTP
              </Link>{' '}
              (analyse DCE, mémoire technique, chiffrage assisté).
            </p>
          </div>
        </section>

        <section className={OFC_SEC.white} aria-labelledby="methode-dce">
          <div className="ofc-section-inner max-w-4xl">
            <h2 id="methode-dce" className="font-display text-2xl font-bold text-slate-900">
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

        <section className={OFC_SEC.muted} aria-labelledby="dce-mh-complexe">
          <div className="ofc-section-inner max-w-4xl">
            <h2 id="dce-mh-complexe" className="font-display text-2xl font-bold text-slate-900">
              DCE long ou complexe : l&apos;exemple d&apos;un monument historique
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Dans les questionnaires de positionnement sur les marchés publics, beaucoup de
              participants visent le même objectif : analyser plus vite un DCE de monument
              historique. Ces dossiers cumulent les difficultés.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-600">
              <li>
                <strong>Des pièces nombreuses et longues</strong> : RC, CCAP, CCTP, études
                préalables, rapports d&apos;architecte, annexes patrimoniales.
              </li>
              <li>
                <strong>Des exigences spécifiques</strong> : qualifications et références sur
                monuments historiques, compétences particulières, méthodes de restauration imposées.
              </li>
              <li>
                <strong>Des contraintes de site</strong> : visites obligatoires, site occupé ou
                ouvert au public, horaires restreints, protections.
              </li>
              <li>
                <strong>Un risque d&apos;élimination</strong> : une pièce manquante ou une
                qualification non fournie peut écarter l&apos;offre.
              </li>
            </ul>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              La méthode reste la même que pour tout DCE, mais pièce par pièce : RC d&apos;abord
              (critères, pondération, pièces, visite, date limite), puis CCAP, CCTP, études et
              annexes. Pour chaque pièce, exigez la citation de l&apos;article et « non trouvé »
              quand l&apos;information manque. Terminez par une fiche go / no go d&apos;une page.
            </p>
            <pre className="mt-4 overflow-x-auto rounded-xl bg-slate-900 p-4 text-sm leading-relaxed text-slate-100 whitespace-pre-wrap">
              {`Action : à partir de l'analyse des pièces ci-dessus, prépare une fiche
go / no go : qualifications et références exigées (les avons-nous ?),
visite obligatoire (date), délai d'exécution, pénalités, risques
principaux, pièces à fournir. Pour chaque point, cite la pièce
et l'article. Termine par les questions à poser à l'acheteur.
Format : 1 page, tableau puis liste.`}
            </pre>
            <h3 className="mt-8 font-display text-xl font-semibold text-slate-900">
              Quel outil pour un DCE de plusieurs centaines de pages ?
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              ChatGPT et Claude acceptent tous deux de longs documents. Trois règles valent pour
              les deux : <strong>découper</strong> (une pièce à la fois),{' '}
              <strong>organiser</strong> (un projet par appel d&apos;offres),{' '}
              <strong>vérifier</strong> chaque information importante dans la pièce d&apos;origine.
              Une fois l&apos;analyse faite, le mémoire technique se construit à partir du RC, du
              CCTP et de votre devis : voir{' '}
              <Link href="/blog/ia-memoire-technique-devis" className={OFC_LINK}>
                rédiger un mémoire technique avec l&apos;IA depuis son devis
              </Link>
              . Programme catalogue :{' '}
              <Link href={LINKS.formationAO} className={OFC_LINK}>
                formation IA appels d&apos;offres BTP
              </Link>
              .
            </p>
          </div>
        </section>

        <section className={OFC_SEC.mutedCompact}>
          <div className="ofc-section-inner max-w-4xl rounded-2xl border border-[#377CF3]/25 bg-[#377CF3] px-6 py-8 text-white md:px-10">
            <h2 className="font-display text-xl font-bold md:text-2xl">
              Cadrer une session sur vos DCE
            </h2>
            <p className="mt-3 text-blue-100">
              Prendre RDV (30 min) — présentiel Île-de-France ensuite, sur vos dossiers.
            </p>
            <div className="mt-6">
              <CtaVisio
                src="ia-analyse-dce-mid"
                className="inline-flex items-center rounded-lg bg-white px-5 py-3 font-semibold text-[#377CF3] hover:bg-slate-50"
              />
            </div>
          </div>
        </section>

        <section className={OFC_SEC.white} aria-labelledby="confidentialite-dce">
          <div className="ofc-section-inner max-w-4xl">
            <h2 id="confidentialite-dce" className="font-display text-2xl font-bold text-slate-900">
              Confidentialité : ne jamais déposer un DCE sensible dans une IA grand public
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Les dossiers d&apos;appel d&apos;offres contiennent des données clients, des prix et
              parfois des clauses confidentielles. Privilégiez un environnement adapté (compte
              professionnel type Claude Pro / offres entreprises), anonymisez les identifiants si
              besoin, et interdisez le dépôt « ouvert » sur des outils sans cadre. En formation, on
              pose ces règles avant le premier fichier.
            </p>
          </div>
        </section>

        <section className={OFC_SEC.muted} aria-labelledby="vers-memoire">
          <div className="ofc-section-inner max-w-4xl">
            <h2 id="vers-memoire" className="font-display text-2xl font-bold text-slate-900">
              De l&apos;analyse au mémoire technique
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Une fois le DCE décortiqué, la suite logique est de structurer la réponse technique.
              Voir la méthode{' '}
              <Link href={LINKS.iaMemoireTechnique} className={OFC_LINK}>
                rédiger un mémoire technique BTP avec l&apos;IA
              </Link>
              . Pour le suivi terrain (autre workflow) :{' '}
              <Link href={LINKS.iaCompteRenduChantier} className={OFC_LINK}>
                comptes rendus de chantier avec l&apos;IA
              </Link>
              .
            </p>
          </div>
        </section>

        <section className={OFC_SEC.white} aria-labelledby="sources-dce">
          <div className="ofc-section-inner max-w-4xl">
            <h2 id="sources-dce" className="font-display text-2xl font-bold text-slate-900">
              Sources
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-600">
              <li>
                <a
                  href="https://www.cnil.fr/fr/intelligence-artificielle"
                  className={OFC_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  CNIL — Intelligence artificielle
                </a>{' '}
                (cadre et vigilance sur les traitements de données)
              </li>
              <li>
                <a
                  href="https://www.anthropic.com/claude"
                  className={OFC_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Anthropic — Claude
                </a>{' '}
                (documentation éditeur)
              </li>
              <li>
                <a
                  href="https://openai.com/chatgpt"
                  className={OFC_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  OpenAI — ChatGPT
                </a>{' '}
                (documentation éditeur)
              </li>
            </ul>
          </div>
        </section>

        <FAQSection
          id="faq-analyse-dce"
          title="FAQ"
          subtitle="Analyser un DCE avec l'IA — réponses concrètes pour le BTP."
          items={FAQ_ITEMS}
        />

        <div className="ofc-section-inner max-w-4xl pb-4">
          <GuideIaBtpEncart variant="guide-pratique" />
        </div>

        <RelatedLinks
          path={PATH}
          excludeHrefs={[
            LINKS.formationIaBtp,
            LINKS.formationIaAppelsOffresBtp,
            LINKS.formationIaMaitriseOeuvre,
            LINKS.formationIaAssistanceMaitriseOuvrage,
            LINKS.appelsOffres,
          ]}
        />

        <section className={OFC_SEC.muted} aria-labelledby="se-former-dce">
          <div className="ofc-section-inner max-w-4xl">
            <h2 id="se-former-dce" className="font-display text-2xl font-bold text-slate-900">
              Se former
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              La{' '}
              <Link href={LINKS.formationAO} className={OFC_LINK}>
                formation IA appels d&apos;offres BTP
              </Link>{' '}
              permet de travailler cette méthode sur des dossiers réels, en présentiel en
              Île-de-France. Pour repérer les consultations en cours :{' '}
              <Link href={LINKS.appelsOffres} className={OFC_LINK}>
                veille appels d&apos;offres travaux et maîtrise d&apos;œuvre
              </Link>
              . En amont, le{' '}
              <Link href={LINKS.guideRepondreAoBtpOfc2026} className={OFC_LINK}>
                guide AO BTP 2026 (PDF v4, 24 pages, 6 prompts, Claude et ChatGPT)
              </Link>{' '}
              et le{' '}
              <Link href={LINKS.tutoAnalyseDce} className={OFC_LINK}>
                tutoriel PDF analyse DCE
              </Link>{' '}
              reprennent la même logique pas à pas. Vue d&apos;ensemble :{' '}
              <Link href={LINKS.formationIaBtp} className={OFC_LINK}>
                formation IA pour le BTP
              </Link>
              {' · '}
              <Link href={LINKS.formationIaConstruction} className={OFC_LINK}>
                formations IA pour la construction
              </Link>{' '}
              (présentiel en Île-de-France). {FINANCEMENT_FORMULATION_PRUDENTE}
            </p>
          </div>
        </section>

        <section className={`${OFC_SEC.accent} scroll-mt-24`}>
          <div className="ofc-section-inner max-w-4xl text-center">
            <h2 className="font-display text-2xl font-bold md:text-2xl">
              {CTA_RDV_LABEL}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-blue-100">
              30 minutes pour cadrer votre besoin — formation en présentiel en Île-de-France.
            </p>
            <div className="mt-8">
              <CtaVisio
                src="ia-analyse-dce-footer"
                className="inline-flex items-center rounded-lg bg-white px-6 py-3.5 font-semibold text-[#377CF3] hover:bg-slate-50"
              />
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
