import Link from 'next/link';
import { GuidePage } from '@/components/guides/GuidePage';
import { JsonLd } from '@/components/JsonLd';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { GUIDE_CONDUCTEUR_PROMPTS } from '@/lib/guides-conducteur-btp-prompts';
import { LINKS } from '@/lib/internal-links';
import { buildMetadata } from '@/lib/seo';
import { GUIDES } from '@/lib/site-config';
import { buildGuidePageGraphJsonLd, type GuideFaqItem } from '@/lib/schema/guide';

const guide = GUIDES.claude;
const PATH = guide.path;
const META_DESCRIPTION =
  'Guide gratuit de 25 pages : prompts, projets, skills, connecteurs et Claude in Chrome pour le conducteur de travaux. Captures d’écran et 10 prompts.';

export const metadata = buildMetadata({
  title: 'Guide Claude BTP : conducteur de travaux',
  description: META_DESCRIPTION,
  descriptionFinal: true,
  path: PATH,
  appendAuthorSuffix: false,
  openGraphType: 'article',
  image: {
    url: guide.ogImage,
    width: 1200,
    height: 630,
    alt: 'Guide Claude BTP : conducteur de travaux, PDF gratuit',
  },
  article: {
    publishedTime: guide.datePublished,
    modifiedTime: guide.dateModified,
    section: 'Ressources IA BTP',
  },
});

const EN_BREF =
  'Le guide Claude BTP explique, en 25 pages et avec des captures d’écran, comment un conducteur de travaux utilise Claude au quotidien : comptes rendus de chantier, courriers, synthèse de CCTP, planning et suivi des réserves. Gratuit et sans inscription, il a été rédigé par Laure Olivié (OFC Création d’Entreprise, certifié Qualiopi) à partir de ses formations en entreprise.';

const A_RETENIR = [
  'Un projet Claude par chantier garde les instructions, le CCTP, le planning et l’historique.',
  'Un skill applique la trame maison du compte rendu à chaque fois, sans recoller de consigne.',
  'Claude prépare des brouillons : le conducteur de travaux relit, valide et signe.',
  'Les références (DTU, normes) citées par l’IA doivent toujours être vérifiées.',
  'Pour une PME, l’offre Team convient dès 2 utilisateurs.',
] as const;

const FAQ_SCHEMA: GuideFaqItem[] = [
  {
    question: 'Le guide Claude BTP est-il gratuit ?',
    answer: 'Oui, il se télécharge librement en PDF, sans inscription.',
  },
  {
    question: 'Faut-il savoir coder pour utiliser Claude ?',
    answer: 'Non. Tout se fait en français, et même Claude Code se pilote en décrivant ce que l’on veut.',
  },
  {
    question: 'Quelle offre Claude choisir pour une PME du BTP ?',
    answer: 'L’offre Team, dès 2 utilisateurs. Le guide détaille les tarifs relevés le 28 novembre 2026.',
  },
  {
    question: 'Claude peut-il se tromper sur un DTU ou une norme ?',
    answer: 'Oui. Il faut lui demander la source et vérifier le texte en vigueur.',
  },
  {
    question: 'Existe-t-il le même guide pour ChatGPT ?',
    answer: 'Oui, le guide ChatGPT BTP, gratuit lui aussi.',
  },
];

const jsonLd = buildGuidePageGraphJsonLd({
  guideId: 'claude',
  headline: `${guide.title} : ${guide.subtitle}`,
  description: META_DESCRIPTION,
  faq: FAQ_SCHEMA,
});

export default function GuideClaudeBtpPage() {
  return (
    <>
      <JsonLd id="schema-guide-claude-btp" schema={jsonLd} />
      <GuidePage
        guide={guide}
        guideId="claude"
        enBref={EN_BREF}
        aRetenir={A_RETENIR}
        prompts={GUIDE_CONDUCTEUR_PROMPTS}
        relatedLinks={[
          { href: LINKS.guideChatgptBtpConducteur, label: 'Le guide ChatGPT BTP (gratuit, PDF)' },
          { href: LINKS.guideConducteurTravauxIaBtp, label: 'Guide conducteur de travaux — pack TRAVAUX (édition 2)' },
          { href: LINKS.formationIaConducteurDeTravaux, label: 'Formation IA conducteur de travaux' },
          { href: LINKS.iaCompteRenduChantier, label: 'IA et compte rendu de chantier — méthode' },
          { href: LINKS.formations, label: 'Catalogue des formations IA BTP' },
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
                <Link href={LINKS.guideChatgptBtpConducteur} className={OFC_LINK}>
                  le guide ChatGPT BTP
                </Link>
                , gratuit lui aussi.
              </>
            ),
          },
        ]}
        sections={[
          {
            id: 'contenu',
            title: 'Que contient le guide Claude BTP ?',
            content: (
              <>
                <p>
                  Le PDF parcourt la prise en main de Claude, la méthode CRAFT, une démonstration de compte rendu, le
                  skill CR en action, dix prompts chantier, puis les briques avancées : projets, skills, artefacts,
                  connecteurs, Claude in Chrome et Claude Design, application de bureau, Claude Code, Claude pour
                  Microsoft 365.
                </p>
                <p>
                  Vous y trouvez aussi la sécurité et le RGPD, un comparatif d’outils, les tarifs des abonnements tels
                  qu’observés fin novembre 2026, et un plan de démarrage sur 30 jours pour ancrer les usages au bureau
                  comme sur le chantier.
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
                bâtiment et des travaux publics qui veulent structurer l’administratif chantier sans perdre le contrôle
                des livrables. Aucun prérequis informatique avancé : rédiger en français et organiser ses dossiers
                suffit pour démarrer.
              </p>
            ),
          },
          {
            id: 'exemple-cr',
            title: 'Exemple : le compte rendu de chantier, de la dictée au Word',
            content: (
              <p>
                Le guide montre comment un skill applique votre trame maison, reprend les points non soldés et signale
                les zones « À confirmer » au lieu d’inventer. La sortie Word reste un brouillon : le conducteur de
                travaux relit chaque ligne, corrige le technique et signe avant envoi à la maîtrise d’œuvre ou au maître
                d’ouvrage.
              </p>
            ),
          },
          {
            id: 'prudence',
            title: 'Les règles de prudence',
            content: (
              <p>
                Compte entreprise, anonymisation des pièces sensibles, relecture systématique et vérification des
                références réglementaires (DTU, normes) avant toute décision. Les données personnelles ou contractuelles
                critiques n’ont pas leur place dans les prompts : l’IA accélère la rédaction, elle ne se substitue pas au
                jugement métier.
              </p>
            ),
          },
          {
            id: 'formation',
            title: 'Se former en présentiel en Île-de-France',
            content: (
              <>
                <p>
                  Pour pratiquer sur vos dossiers réels, OFC propose un parcours en trois niveaux — Débutant, Avancé et
                  Approfondi — en présentiel en Île-de-France : sessions inter à Paris 12e ou intra dans vos locaux.
                  Prise en charge OPCO/Constructys selon éligibilité.
                </p>
                <p>
                  Consultez le{' '}
                  <Link href={LINKS.formations} className={OFC_LINK}>
                    catalogue des formations
                  </Link>{' '}
                  et la session{' '}
                  <Link href={LINKS.formationMaitriserClaudeAiBtp} className={OFC_LINK}>
                    Maîtriser Claude AI pour le BTP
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