import Link from 'next/link';
import { GuidePage } from '@/components/guides/GuidePage';
import { JsonLd } from '@/components/JsonLd';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { LINKS } from '@/lib/internal-links';
import { buildPageMetadata, SITE_CONFIG } from '@/lib/seo';
import { GUIDES, SITE_TARIFS } from '@/lib/site-config';
import { buildGuidePageGraphJsonLd, type GuideFaqItem } from '@/lib/schema/guide';

const guide = GUIDES.chatgpt;
const PATH = guide.path;
const CANONICAL = `${SITE_CONFIG.url.replace(/\/$/, '')}${PATH}`;
const META_DESCRIPTION =
  'Guide gratuit de 24 pages : prompts, projets, skills, plugins, mode Work et Codex pour le conducteur de travaux. Captures d’écran et 10 prompts.';

export const metadata = buildPageMetadata({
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
    alt: 'Guide ChatGPT BTP — conducteur de travaux, PDF gratuit',
  },
  alternates: { canonical: CANONICAL },
});

const EN_BREF =
  'Le guide ChatGPT BTP montre, en 24 pages et avec des captures d’écran, comment un conducteur de travaux utilise ChatGPT pour ses comptes rendus, courriers, comparatifs de devis et suivi des réserves. Gratuit et sans inscription, il a été rédigé par Laure Olivié (OFC Création d’Entreprise, certifié Qualiopi) à partir de ses formations en entreprise.';

const FAQ_SCHEMA: GuideFaqItem[] = [
  {
    question: 'Le guide ChatGPT BTP est-il gratuit ?',
    answer: 'Oui : téléchargement direct du PDF, sans compte ni formulaire.',
  },
  {
    question: 'Quelle offre ChatGPT pour une PME du BTP ?',
    answer: 'ChatGPT Business, dès deux utilisateurs ; tarifs relevés le 28/11/2026 dans le guide.',
  },
  {
    question: 'Qu’est-ce que le mode Work de ChatGPT ?',
    answer:
      'C’est le mode où ChatGPT enchaîne les étapes d’une tâche longue avec vos fichiers et plugins.',
  },
  {
    question: 'ChatGPT ou Claude : lequel choisir ?',
    answer:
      'Le guide propose un comparatif d’une page : le critère n°1 reste l’outil que vos équipes utiliseront vraiment.',
  },
  {
    question: 'Existe-t-il le même guide pour Claude ?',
    answer: 'Oui — le guide Claude BTP pour conducteur de travaux est disponible sur laureolivie.fr.',
  },
];

const jsonLd = buildGuidePageGraphJsonLd({
  guideId: 'chatgpt',
  headline: `${guide.title} — ${guide.subtitle}`,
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
        relatedLinks={[
          { href: LINKS.guideClaudeBtpConducteur, label: 'Le guide Claude BTP (PDF gratuit)' },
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
                Oui : consultez{' '}
                <Link href={LINKS.guideClaudeBtpConducteur} className={OFC_LINK}>
                  le guide Claude BTP
                </Link>{' '}
                pour les mêmes cas d’usage avec Claude.
              </>
            ),
          },
        ]}
        sections={[
          {
            title: 'Que contient le guide ChatGPT BTP ?',
            content: (
              <>
                <p>
                  Le PDF détaille la prise en main de ChatGPT (modes Chat et Work), la méthode CRAFT appliquée au
                  chantier, une démonstration de compte rendu, dix prompts à copier-coller, puis l’organisation
                  avancée : projets, skills, Espace partagé, plugins, navigation assistée, application de bureau,
                  Codex et usages dans Excel, Word et PowerPoint.
                </p>
                <p>
                  Des chapitres dédiés traitent la sécurité des données, le RGPD, les grilles tarifaires et un plan
                  sur 30 jours pour installer des routines fiables dans l’équipe travaux.
                </p>
              </>
            ),
          },
          {
            title: 'Pour qui est ce guide ?',
            content: (
              <p>
                Conducteurs de travaux, chefs de chantier, chargés d’affaires, assistants travaux et dirigeants de
                PME du BTP qui veulent structurer leurs échanges (MOE, MOA, entreprises) sans déléguer la
                responsabilité des contenus. Le guide reste accessible : pas de code, uniquement des consignes en
                français et des exemples issus du terrain.
              </p>
            ),
          },
          {
            title: 'Le piège à connaître : relire chaque ligne',
            content: (
              <p>
                Dans la démonstration du guide, ChatGPT ajoute parfois une action qui ne figurait pas dans vos notes
                de réunion — formulation plausible, mais fausse. C’est pourquoi la relecture ligne par ligne reste
                obligatoire : validez les faits, les dates, les entreprises citées et les réserves avant tout envoi
                ou archivage dans le dossier chantier.
              </p>
            ),
          },
          {
            title: 'Les règles de prudence',
            content: (
              <p>
                Comptes entreprise, interdiction des pièces confidentielles non anonymisées, vérification des
                références réglementaires et double contrôle des montants ou des délais : ces règles sont rappelées
                dans le guide et valent pour chaque livrable IA, du courrier à la synthèse de CCTP.
              </p>
            ),
          },
          {
            title: 'Aller plus loin : la formation en présentiel en Île-de-France',
            content: (
              <>
                <p>
                  Pour aller au-delà du PDF, la formation{' '}
                  <Link href={LINKS.formationConduiteTravauxSuiviChantier} className={OFC_LINK}>
                    IA et conduite de travaux
                  </Link>{' '}
                  et le catalogue OFC permettent de pratiquer en présentiel en Île-de-France sur vos dossiers
                  anonymisés. Les tarifs catalogue commencent à {SITE_TARIFS.participant4hNiveau1} € HT (4 h) et{' '}
                  {SITE_TARIFS.participant7hJournee} € HT (journée 7 h) par participant, avec prise en charge
                  OPCO/Constructys selon éligibilité.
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