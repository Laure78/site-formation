import Link from 'next/link';
import { GuidePage } from '@/components/guides/GuidePage';
import { JsonLd } from '@/components/JsonLd';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { GUIDE_CONDUCTEUR_PROMPTS } from '@/lib/guides-conducteur-btp-prompts';
import { LINKS } from '@/lib/internal-links';
import { buildMetadata } from '@/lib/seo';
import { GUIDES } from '@/lib/site-config';
import { buildGuidePageGraphJsonLd, type GuideFaqItem } from '@/lib/schema/guide';

const guide = GUIDES.chatgpt;
const PATH = guide.path;
const META_DESCRIPTION =
  'Guide gratuit de 24 pages : prompts, projets, skills, plugins, mode Work et Codex pour le conducteur de travaux. Captures d’écran et 10 prompts.';

export const metadata = buildMetadata({
  title: 'Guide ChatGPT BTP : conducteur de travaux',
  description: META_DESCRIPTION,
  descriptionFinal: true,
  path: PATH,
  appendAuthorSuffix: false,
  openGraphType: 'article',
  image: {
    url: guide.ogImage,
    width: 1200,
    height: 630,
    alt: 'Guide ChatGPT BTP : conducteur de travaux, PDF gratuit',
  },
  article: {
    publishedTime: guide.datePublished,
    modifiedTime: guide.dateModified,
    section: 'Ressources IA BTP',
  },
});

const EN_BREF =
  'Le guide ChatGPT BTP montre, en 24 pages et avec des captures d’écran, comment un conducteur de travaux utilise ChatGPT pour ses comptes rendus, courriers, comparatifs de devis et suivi des réserves. Gratuit et sans inscription, il a été rédigé par Laure Olivié (OFC Création d’Entreprise, certifié Qualiopi) à partir de ses formations en entreprise.';

const A_RETENIR = [
  'Un projet ChatGPT par chantier regroupe instructions, fichiers et conversations.',
  'Le mode Work enchaîne seul les étapes d’une tâche longue.',
  'Dans notre test, ChatGPT a ajouté une action absente des notes : chaque ligne d’un CR doit être relue.',
  'Les références citées par l’IA doivent toujours être vérifiées.',
  'Pour une PME, l’offre Business convient dès 2 utilisateurs.',
] as const;

const FAQ_SCHEMA: GuideFaqItem[] = [
  {
    question: 'Le guide ChatGPT BTP est-il gratuit ?',
    answer: 'Oui, en PDF, sans inscription.',
  },
  {
    question: 'Quelle offre ChatGPT pour une PME du BTP ?',
    answer: 'ChatGPT Business, dès 2 utilisateurs. Tarifs relevés le 28 novembre 2026 dans le guide.',
  },
  {
    question: 'Qu’est-ce que le mode Work de ChatGPT ?',
    answer:
      'Le mode où ChatGPT enchaîne seul les étapes d’une tâche longue, avec vos fichiers et vos plugins.',
  },
  {
    question: 'ChatGPT ou Claude : lequel choisir ?',
    answer:
      'Le guide contient un comparatif d’une page. Le premier critère est l’outil que vos équipes utiliseront vraiment.',
  },
  {
    question: 'Existe-t-il le même guide pour Claude ?',
    answer: 'Oui, le guide Claude BTP.',
  },
];

const jsonLd = buildGuidePageGraphJsonLd({
  guideId: 'chatgpt',
  headline: `${guide.title} : ${guide.subtitle}`,
  description: META_DESCRIPTION,
  faq: FAQ_SCHEMA,
});

export default function GuideChatgptBtpPage() {
  return (
    <>
      <JsonLd id="schema-guide-chatgpt-btp" schema={jsonLd} />
      <GuidePage
        guide={guide}
        guideId="chatgpt"
        enBref={EN_BREF}
        aRetenir={A_RETENIR}
        prompts={GUIDE_CONDUCTEUR_PROMPTS}
        relatedLinks={[
          { href: LINKS.guideClaudeBtpConducteur, label: 'Le guide Claude BTP (gratuit, PDF)' },
          { href: LINKS.guideConducteurTravauxIaBtp, label: 'Guide conducteur de travaux — skills et tutos' },
          { href: LINKS.formationIaConducteurDeTravaux, label: 'Formation IA conducteur de travaux' },
          { href: LINKS.iaCompteRenduChantier, label: 'Compte rendu de chantier avec l’IA' },
          { href: LINKS.formations, label: 'Formations IA BTP en présentiel' },
        ]}
        faq={[
          { question: FAQ_SCHEMA[0].question, answer: FAQ_SCHEMA[0].answer },
          { question: FAQ_SCHEMA[1].question, answer: FAQ_SCHEMA[1].answer },
          { question: FAQ_SCHEMA[2].question, answer: FAQ_SCHEMA[2].answer },
          { question: FAQ_SCHEMA[3].question, answer: FAQ_SCHEMA[3].answer },
          {
            question: FAQ_SCHEMA[4].question,
            answer: (
              <>
                Oui :{' '}
                <Link href={LINKS.guideClaudeBtpConducteur} className={OFC_LINK}>
                  le guide Claude BTP
                </Link>
                .
              </>
            ),
          },
        ]}
        sections={[
          {
            id: 'contenu',
            title: 'Que contient le guide ChatGPT BTP ?',
            content: (
              <>
                <p>
                  Vous y trouvez la prise en main (Chat et Work), la méthode CRAFT, une démonstration de compte rendu,
                  dix prompts chantier, puis projets, skills, Espace partagé, plugins, navigation assistée, application
                  de bureau, Codex et usages dans Excel, Word et PowerPoint.
                </p>
                <p>
                  Des chapitres dédiés couvrent la sécurité des données, le RGPD, un comparatif Claude / ChatGPT, les
                  grilles tarifaires relevées fin novembre 2026 et un plan sur 30 jours pour installer des routines
                  fiables dans l’équipe travaux.
                </p>
              </>
            ),
          },
          {
            id: 'pour-qui',
            title: 'Pour qui est ce guide ?',
            content: (
              <p>
                Conducteurs de travaux, chefs de chantier, chargés d’affaires, assistants travaux et dirigeants de PME du
                BTP qui structurent leurs échanges écrits (MOE, MOA, entreprises) sans déléguer la responsabilité des
                contenus. Le guide reste accessible : consignes en français, captures d’écran, aucune ligne de code.
              </p>
            ),
          },
          {
            id: 'piege',
            title: 'Le piège à connaître : relire chaque ligne',
            content: (
              <p>
                Dans la démonstration du guide, ChatGPT ajoute parfois une action qui ne figurait pas dans vos notes —
                formulation plausible, mais fausse. La relecture ligne par ligne reste obligatoire : validez les faits,
                les dates, les entreprises citées et les réserves avant tout envoi ou archivage dans le dossier chantier.
              </p>
            ),
          },
          {
            id: 'prudence',
            title: 'Les règles de prudence',
            content: (
              <p>
                Comptes entreprise, interdiction des pièces confidentielles non anonymisées, double contrôle des montants
                ou des délais, vérification des références réglementaires : ces règles valent pour chaque livrable IA, du
                courrier à la synthèse de CCTP.
              </p>
            ),
          },
          {
            id: 'formation',
            title: 'Se former en présentiel en Île-de-France',
            content: (
              <>
                <p>
                  Pour aller au-delà du PDF, la formation{' '}
                  <Link href={LINKS.formationConduiteTravauxSuiviChantier} className={OFC_LINK}>
                    IA et conduite de travaux
                  </Link>{' '}
                  et le catalogue OFC permettent de pratiquer en présentiel en Île-de-France sur vos dossiers anonymisés
                  — Débutant, Avancé et Approfondi, inter ou intra. Prise en charge OPCO/Constructys selon éligibilité.
                </p>
                <p>
                  Parcourir toutes les sessions sur{' '}
                  <Link href={LINKS.formations} className={OFC_LINK}>
                    la page formations
                  </Link>
                  .
                </p>
              </>
            ),
          },
        ]}
      />
    </>
  );
}