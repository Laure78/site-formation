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
import { GuideIaBtpEncart } from '@/components/guides/GuideIaBtpEncart';

export const revalidate = 3600;

const PATH = '/ia-compte-rendu-chantier';

const META_TITLE = "Compte rendu de chantier avec l'IA";
/** 151 car. — brief à 162, allégée pour ≤160 */
const META_DESCRIPTION =
  "Rédigez vos comptes rendus de chantier avec l'IA à partir de notes ou d'une dictée : méthode et prompts BTP. Vous validez. Présentiel IDF. Rendez-vous découverte gratuit.";

export const metadata = buildMetadata({
  title: META_TITLE,
  description: META_DESCRIPTION,
  descriptionFinal: true,
  path: PATH,
  openGraphType: 'website',
  keywords: [
    'compte rendu chantier IA',
    'CR chantier ChatGPT',
    'rédiger CR chantier Claude',
    'compte rendu réunion de chantier IA',
  ],
});

const STEPS = [
  {
    name: "Capter l'info (notes, dictée)",
    text: 'Notes brutes, dictée vocale transcrite ou puces prises en réunion : l’important est de capturer l’essentiel sans rédiger au propre sur place.',
    prompt:
      'Tu es assistant conducteur de travaux. Voici mes notes brutes de réunion de chantier : [coller]. Trie : faits, décisions, points ouverts, risques. N’invente rien.',
  },
  {
    name: "Structurer par lot / corps d'état",
    text: 'Le CR devient lisible quand chaque sujet est rangé par lot ou intervenant.',
    prompt:
      'Structure ce compte rendu de chantier par lot / corps d’état. Format : titre lot, avancement, points bloquants, prochaine échéance. Vocabulaire BTP, phrases courtes.',
  },
  {
    name: 'Reprendre les points non soldés',
    text: 'Les points ouverts d’une réunion précédente doivent réapparaître jusqu’à clôture documentée.',
    prompt:
      'Compare ce CR avec la liste des points non soldés précédente : [liste]. Indique soldé / en cours / reporté. Signale tout point oublié dans les notes du jour.',
  },
  {
    name: 'Formuler les actions (qui / quoi / quand)',
    text: 'Chaque action a un responsable et une date — sinon le CR ne pilote rien.',
    prompt:
      'Transforme les décisions en plan d’actions : Qui | Quoi | Quand | Comment vérifier. Si une info manque, écris [À COMPLÉTER] — n’invente pas de nom ni de date.',
  },
  {
    name: 'Relire et diffuser',
    text: 'Vous relisez, signez le sens métier, puis diffusez (PDF, mail, GED).',
    prompt:
      'Relis ce CR avant envoi à la MOE : clair, factuel, sans jugement, actions traçables. Liste 5 corrections de formulation. Ne change pas les faits.',
  },
] as const;

const FAQ_ITEMS: FAQItem[] = [
  {
    q: 'Peut-on faire un CR à partir d\'une note vocale ?',
    a: 'Oui. Vous dictez ou déposez une transcription, puis l’IA structure le document. Vous validez les faits, les responsabilités et les dates avant diffusion.',
  },
  {
    q: 'L\'IA invente-t-elle des informations ?',
    a: 'Elle peut « combler » si le prompt est flou. La règle : fournir des notes réelles, interdire l’invention, et valider chaque action (qui / quoi / quand) avant envoi.',
  },
  {
    q: 'Est-ce adapté aux réunions de chantier MOE ?',
    a: 'Oui, à condition d’une trame claire (lots, décisions, points non soldés) et d’une relecture par la personne responsable du suivi. L’IA accélère la rédaction ; la responsabilité du compte rendu reste humaine.',
  },
  {
    q: 'Combien de temps gagne-t-on sur un CR de chantier ?',
    a: 'Beaucoup d’équipes passent de plusieurs heures de mise au propre à une relecture courte — selon la qualité des notes. Les gains varient ; la validation reste obligatoire.',
  },
  {
    q: 'Quelle formation pour automatiser les CR de chantier ?',
    a: `La formation IA pour conducteurs de travaux couvre les comptes rendus et le suivi chantier en présentiel en Île-de-France. ${FINANCEMENT_FORMULATION_PRUDENTE}`,
  },
  {
    q: 'Existe-t-il un retour terrain sur les CR vocaux ?',
    a: `Oui — étude de cas documentée (FFB / CSFE) sur la structuration de CR à partir de notes : <a href="${LINKS.etudesCasCrVocalChantier}">compte rendu vocal chantier BTP</a>.`,
  },
  {
    q: "L'IA peut-elle utiliser les photos du chantier ?",
    a: 'Elle peut décrire une photo et l’intégrer au compte rendu, mais vérifiez chaque description : elle peut se tromper sur un matériau ou un défaut.',
  },
  {
    q: 'Comment vérifier les noms et les dates ?',
    a: 'Comparez le tableau d’actions avec vos notes d’origine et la feuille de présence. C’est la relecture la plus importante, car les engagements y figurent.',
  },
];

export default function IaCompteRenduChantierPage() {
  const faqSchema = getFAQSchema(FAQ_ITEMS);

  return (
    <>
      <SchemaHowTo
        name="Rédiger un compte rendu de chantier avec l'IA"
        description="Méthode en 5 étapes pour transformer notes ou dictée en compte rendu de chantier structuré, sous validation métier."
        totalTime="PT20M"
        steps={STEPS.map((s) => ({ name: s.name, text: `${s.text} Prompt type : ${s.prompt}` }))}
      />
      {faqSchema ? <JsonLd id="schema-ia-cr-chantier-faq" schema={faqSchema} /> : null}

      <article className="ofc-editorial">
        <PublicHeroFrame>
          <div className={`${PUBLIC_HERO_INNER} max-w-4xl`}>
            <h1 className={PUBLIC_HERO_H1}>
              <PublicHeroTitleText title="Rédiger ses comptes rendus de chantier. Une méthode IA, avec relecture." />
            </h1>
            <p className={PUBLIC_HERO_LEAD}>
              Trois à cinq heures par semaine perdues sur les CR : l&apos;IA transforme des notes
              brutes en document clair. Vous validez et signez le sens métier avant diffusion —
              cette page est la méthode transactionnelle, pas un article de blog.
            </p>
          </div>
        </PublicHeroFrame>

        <section className={OFC_SEC.muted} aria-labelledby="comment-ia-cr">
          <div className="ofc-section-inner max-w-4xl">
            <h2 id="comment-ia-cr" className="font-display text-2xl font-bold text-slate-900">
              Comment l&apos;IA rédige un CR de chantier ?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-700 md:text-lg">
              <strong>
                Rédiger un compte rendu de chantier avec l&apos;IA, c&apos;est passer de notes ou
                d&apos;une dictée à un document structuré (faits, décisions, actions), sous
                validation humaine avant envoi.
              </strong>
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Le flux type : capture terrain → structuration par lot → points non soldés → plan
              d&apos;actions → relecture → diffusion. L&apos;outil accélère ; le responsable de
              chantier reste garant du contenu. Pour la rédaction côté MOE (CR, OS, réserves),
              l&apos;article{' '}
              <Link href={LINKS.blogIaMaitriseOeuvreUsages} className={OFC_LINK}>
                l&apos;IA en maîtrise d&apos;œuvre
              </Link>{' '}
              détaille les autres usages courants.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="min-w-full text-left text-sm text-slate-700">
                <thead className="bg-[#F2F2F2] text-slate-900">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Étape</th>
                    <th className="px-4 py-3 font-semibold">Rôle de l&apos;IA</th>
                    <th className="px-4 py-3 font-semibold">Votre contrôle</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium">Notes / dictée</td>
                    <td className="px-4 py-3">Trier faits, décisions, risques</td>
                    <td className="px-4 py-3">Fournir des notes réelles</td>
                  </tr>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium">Structure par lot</td>
                    <td className="px-4 py-3">Organiser le document</td>
                    <td className="px-4 py-3">Corriger les attributions</td>
                  </tr>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium">Plan d&apos;actions</td>
                    <td className="px-4 py-3">Proposer qui / quoi / quand</td>
                    <td className="px-4 py-3">Valider noms et dates</td>
                  </tr>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium">Diffusion</td>
                    <td className="px-4 py-3">Reformuler avant envoi</td>
                    <td className="px-4 py-3">Signature métier obligatoire</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-500">
              Les productions générées par l&apos;IA doivent être contrôlées avant diffusion aux
              intervenants du chantier.
            </p>
          </div>
        </section>

        <section className={OFC_SEC.white} aria-labelledby="cr-par-role">
          <div className="ofc-section-inner max-w-4xl">
            <h2 id="cr-par-role" className="font-display text-2xl font-bold text-slate-900">
              Compte rendu : selon votre rôle sur le chantier
            </h2>
            <h3 className="mt-8 font-display text-xl font-semibold text-slate-900">
              Pour le conducteur de travaux
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Vous transformez des notes de réunion ou une dictée en CR interne, tableau
              d&apos;actions sous-traitants et relances à envoyer le jour même. L&apos;IA propose
              la structure par lot ; vous vérifiez qui fait quoi, les montants évoqués et les
              délais avant diffusion au MOE ou aux partenaires. Pour ancrer la méthode en équipe, la{' '}
              <Link href={LINKS.formationConducteurTravaux} className={OFC_LINK}>
                formation IA conducteur de travaux
              </Link>{' '}
              en présentiel Île-de-France couvre CR, CCTP et suivi documentaire.
            </p>
            <h3 className="mt-8 font-display text-xl font-semibold text-slate-900">
              Pour le maître d&apos;œuvre
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Le CR de réunion de coordination doit être opposable : décisions, ordres de service,
              réserves, participants et diffusion aux entreprises. L&apos;IA rédige le brouillon à
              partir de vos notes ; le MOE valide chaque engagement avant envoi. La{' '}
              <Link href={LINKS.formationIaMaitriseOeuvre} className={OFC_LINK}>
                formation IA maîtrise d&apos;œuvre
              </Link>{' '}
              traite CR, OS et visas en atelier sur dossiers anonymisés.
            </p>
            <h3 className="mt-8 font-display text-xl font-semibold text-slate-900">
              Pour le MOE et l&apos;OPC
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              En exécution, le MOE et l&apos;OPC consolident les comptes rendus de réunion de
              chantier, les tableaux d&apos;actions et les relances entreprise. L&apos;IA structure
              les puces et propose un plan d&apos;actions — les jalons, les responsabilités
              contractuelles et la diffusion MOA restent validés par le MOE ou le pilote OPC. Même
              méthode de prompts, avec une relecture croisée du tableau d&apos;actions avant
              diffusion.
            </p>
          </div>
        </section>

        <section className={OFC_SEC.white} aria-labelledby="methode-cr">
          <div className="ofc-section-inner max-w-4xl">
            <h2 id="methode-cr" className="font-display text-2xl font-bold text-slate-900">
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

        <section className={OFC_SEC.muted} aria-labelledby="cr-planning-ppsps">
          <div className="ofc-section-inner max-w-4xl">
            <h2 id="cr-planning-ppsps" className="font-display text-2xl font-bold text-slate-900">
              Du compte rendu au planning et au PPSPS : ce que l&apos;IA fait bien, ce qu&apos;elle fait mal
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Dans les questionnaires remplis avant nos formations, plusieurs participants citent les
              comptes rendus de chantier et de réunion parmi les tâches à accélérer. Les mêmes
              personnes demandent souvent davantage : le planning, le PPSPS, le suivi des actions.
              Voici où l&apos;IA est fiable, et où elle ne l&apos;est pas.
            </p>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="min-w-full text-left text-sm text-slate-700">
                <thead className="bg-[#F2F2F2] text-slate-900">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Document</th>
                    <th className="px-4 py-3 font-semibold">Ce que l&apos;IA fait bien</th>
                    <th className="px-4 py-3 font-semibold">Ce qu&apos;il faut vérifier soi-même</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium">Compte rendu de réunion</td>
                    <td className="px-4 py-3">
                      Structurer des notes brutes ou une dictée, sortir un tableau d&apos;actions
                      avec responsable et échéance
                    </td>
                    <td className="px-4 py-3">Les noms, les dates, les engagements pris en réunion</td>
                  </tr>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium">Planning court</td>
                    <td className="px-4 py-3">
                      Proposer un enchaînement logique des tâches à partir d&apos;une liste et de
                      durées
                    </td>
                    <td className="px-4 py-3">
                      Les durées réelles, les contraintes du site, les interfaces entre lots
                    </td>
                  </tr>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium">PPSPS</td>
                    <td className="px-4 py-3">
                      Structurer le document, proposer une analyse des risques à partir du mode
                      opératoire
                    </td>
                    <td className="px-4 py-3">
                      Tout le contenu : la validation reste humaine et engage l&apos;entreprise
                    </td>
                  </tr>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3 font-medium">Suivi des observations</td>
                    <td className="px-4 py-3">
                      Regrouper les observations de plusieurs CR, repérer celles qui ne sont pas
                      levées
                    </td>
                    <td className="px-4 py-3">L&apos;état réel sur le chantier</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              La règle est la même partout : l&apos;IA met en forme ce que vous lui donnez. Elle ne
              doit rien ajouter que vous n&apos;ayez pas dit. Dans vos prompts, exigez qu&apos;elle
              écrive [À COMPLÉTER] quand une information manque. Pour ancrer la méthode en équipe, la{' '}
              <Link href={LINKS.formationConduiteTravauxSuiviChantier} className={OFC_LINK}>
                formation IA conduite de travaux et suivi de chantier
              </Link>{' '}
              travaille ces cas en présentiel en Île-de-France.
            </p>
            <h3 className="mt-8 font-display text-xl font-semibold text-slate-900">
              Exemple : des notes brutes au compte rendu (exemple fictif)
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              <strong>Notes dictées en sortie de réunion :</strong> réunion n°7 chantier école,
              présents MOE, plombier, électricien, nous. Retard livraison menuiseries, arrivée
              prévue mardi prochain. Électricien doit finir les gaines niveau 1 avant jeudi. MOE
              demande les fiches techniques des portes coupe-feu. Prochaine réunion même heure dans
              15 jours.
            </p>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
              <table className="min-w-full text-left text-sm text-slate-700">
                <thead className="bg-[#F2F2F2] text-slate-900">
                  <tr>
                    <th className="px-4 py-3 font-semibold">N°</th>
                    <th className="px-4 py-3 font-semibold">Action</th>
                    <th className="px-4 py-3 font-semibold">Responsable</th>
                    <th className="px-4 py-3 font-semibold">Échéance</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3">1</td>
                    <td className="px-4 py-3">Confirmer la date de livraison des menuiseries</td>
                    <td className="px-4 py-3">Entreprise menuiserie</td>
                    <td className="px-4 py-3">Mardi [date à compléter]</td>
                  </tr>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3">2</td>
                    <td className="px-4 py-3">Terminer les gaines du niveau 1</td>
                    <td className="px-4 py-3">Électricien</td>
                    <td className="px-4 py-3">Jeudi [date à compléter]</td>
                  </tr>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3">3</td>
                    <td className="px-4 py-3">Transmettre les fiches techniques des portes coupe-feu</td>
                    <td className="px-4 py-3">[À COMPLÉTER]</td>
                    <td className="px-4 py-3">[À COMPLÉTER]</td>
                  </tr>
                  <tr className="border-t border-slate-200">
                    <td className="px-4 py-3">4</td>
                    <td className="px-4 py-3">Prochaine réunion de chantier n°8</td>
                    <td className="px-4 py-3">Tous</td>
                    <td className="px-4 py-3">[date à compléter], même heure</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-500">
              Notez les repères [À COMPLÉTER] : les notes ne disent pas qui doit transmettre les
              fiches techniques. Une IA bien guidée le signale au lieu de l&apos;inventer. Voir aussi{' '}
              <Link href={LINKS.blogIaRapportInterventionDoe} className={OFC_LINK}>
                rapports d&apos;intervention et DOE avec l&apos;IA
              </Link>
              .
            </p>
            <h3 className="mt-8 font-display text-xl font-semibold text-slate-900">
              Check-list de relecture avant diffusion
            </h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-600">
              <li>Présents, absents et destinataires correspondent à la feuille de présence.</li>
              <li>Chaque action a un responsable nommé et une échéance réelle, ou [À COMPLÉTER].</li>
              <li>Les décisions opposables (OS, réserves, reports) sont distinguées des simples constats.</li>
              <li>Aucun montant, délai ou nom n&apos;a été ajouté s&apos;il n&apos;était pas dans les notes.</li>
              <li>Le CR du MOE et le CR interne entreprise ne sont pas fusionnés sans le vouloir.</li>
            </ul>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              L&apos;IA prépare, le conducteur de travaux ou le MOE valide. Un compte rendu diffusé
              sans cette relecture peut créer un engagement que personne n&apos;a pris en réunion.
            </p>
          </div>
        </section>

        <section className={OFC_SEC.mutedCompact}>
          <div className="ofc-section-inner max-w-4xl rounded-2xl border border-[#377CF3]/25 bg-[#377CF3] px-6 py-8 text-white md:px-10">
            <h2 className="font-display text-xl font-bold md:text-2xl">
              Former vos équipes chantier à cette méthode
            </h2>
            <p className="mt-3 text-blue-100">
              Prendre RDV (15 min) — sessions présentiel Île-de-France sur vos cas réels.
            </p>
            <div className="mt-6">
              <CtaVisio
                src="ia-cr-chantier-mid"
                className="inline-flex items-center rounded-lg bg-white px-5 py-3 font-semibold text-[#377CF3] hover:bg-slate-50"
              />
            </div>
          </div>
        </section>

        <section className={OFC_SEC.white} aria-labelledby="aller-plus-loin-cr">
          <div className="ofc-section-inner max-w-4xl">
            <h2 id="aller-plus-loin-cr" className="font-display text-2xl font-bold text-slate-900">
              Aller plus loin
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Pour des exemples d&apos;usages terrain et le panorama des cas ChatGPT côté chantier,
              lire l&apos;article{' '}
              <Link href={LINKS.blog5CasUsageChatgptBtp} className={OFC_LINK}>
                5 cas d&apos;usage ChatGPT pour le BTP
              </Link>
              . Cette page reste la porte d&apos;entrée <strong>méthode + formation</strong> — distincte
              du guide métier conducteur et des tutos PDF, et complémentaire de l&apos;article
              informationnel sur l&apos;automatisation des CR.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Côté appels d&apos;offres (autre famille de documents) :{' '}
              <Link href={LINKS.iaAnalyseDce} className={OFC_LINK}>
                analyser un DCE avec l&apos;IA
              </Link>
              .
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Deux guides PDF gratuits détaillent les prompts conducteur de travaux :{' '}
              <Link href={LINKS.guideClaudeBtpConducteur} className={OFC_LINK}>
                le guide Claude BTP
              </Link>{' '}
              et{' '}
              <Link href={LINKS.guideChatgptBtpConducteur} className={OFC_LINK}>
                le guide ChatGPT BTP
              </Link>
              .
            </p>
          </div>
        </section>

        <FAQSection
          id="faq-cr-chantier"
          title="FAQ"
          subtitle="Comptes rendus de chantier et IA — validation métier obligatoire."
          items={FAQ_ITEMS}
        />

        <div className="ofc-section-inner max-w-4xl pb-4">
          <GuideIaBtpEncart variant="guide-ia-btp-gratuit" />
        </div>

        <RelatedLinks
          path={PATH}
          excludeHrefs={[
            LINKS.formationIaMaitriseOeuvre,
            LINKS.formationIaConducteurDeTravaux,
            LINKS.formationIaBtp,
          ]}
        />

        <section className={OFC_SEC.muted} aria-labelledby="se-former-cr">
          <div className="ofc-section-inner max-w-4xl">
            <h2 id="se-former-cr" className="font-display text-2xl font-bold text-slate-900">
              Se former
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              La formation IA pour conducteurs de travaux travaille les comptes rendus et le suivi
              chantier en présentiel en Île-de-France.
              Vue d&apos;ensemble :{' '}
              <Link href={LINKS.formationIaBtp} className={OFC_LINK}>
                formation IA pour le BTP
              </Link>
              . {FINANCEMENT_FORMULATION_PRUDENTE}
            </p>
          </div>
        </section>

        <section className={`${OFC_SEC.accent} scroll-mt-24`}>
          <div className="ofc-section-inner max-w-4xl text-center">
            <h2 className="font-display text-2xl font-bold md:text-2xl">
              {CTA_RDV_LABEL}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-blue-100">
              15 minutes pour cadrer votre besoin — présentiel Île-de-France.
            </p>
            <div className="mt-8">
              <CtaVisio
                src="ia-cr-chantier-footer"
                className="inline-flex items-center rounded-lg bg-white px-6 py-3.5 font-semibold text-[#377CF3] hover:bg-slate-50"
              />
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
