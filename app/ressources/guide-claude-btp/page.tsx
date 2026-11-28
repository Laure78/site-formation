import Link from 'next/link';
import { GuidePage } from '@/components/guides/GuidePage';
import { JsonLd } from '@/components/JsonLd';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { LINKS } from '@/lib/internal-links';
import { buildPageMetadata, SITE_CONFIG } from '@/lib/seo';
import { GUIDES, SITE_TARIFS } from '@/lib/site-config';
import { buildGuidePageGraphJsonLd, type GuideFaqItem } from '@/lib/schema/guide';

const guide = GUIDES.claude;
const PATH = guide.path;
const CANONICAL = `${SITE_CONFIG.url.replace(/\/$/, '')}${PATH}`;
const META_DESCRIPTION =
  'Guide gratuit de 25 pages : prompts, projets, skills, connecteurs et Claude in Chrome pour le conducteur de travaux. Captures d’écran et 10 prompts.';

export const metadata = buildPageMetadata({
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
    alt: 'Guide Claude BTP — conducteur de travaux, PDF gratuit',
  },
  alternates: { canonical: CANONICAL },
});

const EN_BREF =
  'Le guide Claude BTP explique, en 25 pages et avec des captures d’écran, comment un conducteur de travaux utilise Claude au quotidien : comptes rendus de chantier, courriers, synthèse de CCTP, planning et suivi des réserves. Il est gratuit, sans inscription, et a été rédigé par Laure Olivié (OFC Création d’Entreprise, certifié Qualiopi) à partir de ses formations en entreprise.';

const FAQ_SCHEMA: GuideFaqItem[] = [
  {
    question: 'Le guide Claude BTP est-il gratuit ?',
    answer:
      'Oui : le PDF se télécharge librement depuis cette page, sans formulaire ni inscription.',
  },
  {
    question: 'Faut-il savoir coder pour utiliser Claude ?',
    answer:
      'Non. Les usages conducteur de travaux se font en français ; même Claude Code se pilote en décrivant le résultat attendu.',
  },
  {
    question: 'Quelle offre Claude choisir pour une PME du BTP ?',
    answer:
      'L’offre Team convient dès deux utilisateurs ; le guide détaille les tarifs relevés le 28/11/2026.',
  },
  {
    question: 'Claude peut-il se tromper sur un DTU ou une norme ?',
    answer:
      'Oui : il faut exiger la source et vérifier le texte en vigueur avant toute décision chantier.',
  },
  {
    question: 'Existe-t-il le même guide pour ChatGPT ?',
    answer: 'Oui — voir le guide ChatGPT BTP sur laureolivie.fr.',
  },
];

const jsonLd = buildGuidePageGraphJsonLd({
  guideId: 'claude',
  headline: `${guide.title} — ${guide.subtitle}`,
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
        relatedLinks={[
          { href: LINKS.guideChatgptBtpConducteur, label: 'Le guide ChatGPT BTP (PDF gratuit)' },
          { href: LINKS.formationIaConducteurDeTravaux, label: 'Formation IA conducteur de travaux' },
          { href: LINKS.iaCompteRenduChantier, label: 'IA et compte rendu de chantier — méthode' },
          { href: LINKS.formations, label: 'Catalogue des formations IA BTP' },
        ]}
        faq={[
          {
            question: FAQ_SCHEMA[0].question,
            answer: FAQ_SCHEMA[0].answer,
          },
          {
            question: FAQ_SCHEMA[1].question,
            answer: FAQ_SCHEMA[1].answer,
          },
          {
            question: FAQ_SCHEMA[2].question,
            answer: FAQ_SCHEMA[2].answer,
          },
          {
            question: FAQ_SCHEMA[3].question,
            answer: FAQ_SCHEMA[3].answer,
          },
          {
            question: FAQ_SCHEMA[4].question,
            answer: (
              <>
                Oui :{' '}
                <Link href={LINKS.guideChatgptBtpConducteur} className={OFC_LINK}>
                  le guide ChatGPT BTP
                </Link>{' '}
                reprend la même logique terrain avec ChatGPT.
              </>
            ),
          },
        ]}
        sections={[
          {
            title: 'Que contient le guide Claude BTP ?',
            content: (
              <>
                <p>
                  Vous y trouvez un parcours complet pour installer Claude dans la routine d’un conducteur de
                  travaux : prise en main, méthode CRAFT, démonstration pas à pas d’un compte rendu, dix prompts
                  chantier prêts à adapter, puis la montée en puissance (projets, skills, artefacts, connecteurs,
                  Claude in Chrome, application de bureau, Claude Code, intégration Microsoft 365).
                </p>
                <p>
                  Les chapitres couvrent aussi la sécurité et le RGPD, un comparatif des offres et un plan de
                  démarrage sur 30 jours pour ancrer les usages au bureau comme sur le chantier, toujours avec
                  relecture humaine avant envoi.
                </p>
              </>
            ),
          },
          {
            title: 'Pour qui est ce guide ?',
            content: (
              <p>
                Il s’adresse aux conducteurs de travaux, chefs de chantier, chargés d’affaires, assistants travaux
                et dirigeants de PME du bâtiment et des travaux publics qui veulent gagner du temps sur
                l’administratif chantier sans perdre le contrôle des livrables. Aucun prérequis technique : savoir
                rédiger en français et organiser ses dossiers suffit pour démarrer en présentiel ou au bureau.
              </p>
            ),
          },
          {
            title: 'Un exemple concret : le compte rendu de chantier',
            content: (
              <p>
                Le guide montre comment passer d’une dictée ou de notes brutes à un compte rendu structuré dans
                Word, en s’appuyant sur un skill métier et la méthode CRAFT. Claude propose la mise en forme et
                les formulations ; le conducteur de travaux relit chaque ligne, corrige les points techniques et
                signe la version finale avant diffusion à la maîtrise d’œuvre ou au maître d’ouvrage.
              </p>
            ),
          },
          {
            title: 'Les règles de prudence',
            content: (
              <p>
                Utilisez un compte professionnel, interdisez les données personnelles ou contractuelles sensibles
                dans les prompts, et imposez une relecture systématique des sorties. Pour tout point normatif
                (DTU, normes, textes réglementaires), exigez la citation de la source et vérifiez le texte en
                vigueur — l’IA accélère la rédaction, elle ne se substitue pas au jugement métier.
              </p>
            ),
          },
          {
            title: 'Aller plus loin : la formation en présentiel en Île-de-France',
            content: (
              <>
                <p>
                  Pour pratiquer sur vos dossiers réels, OFC propose trois niveaux en présentiel en
                  Île-de-France : sessions inter à Paris 12e ou intra dans vos locaux (départements 75-95). Tarifs
                  catalogue : {SITE_TARIFS.participant4hNiveau1} € HT (bases 4 h),{' '}
                  {SITE_TARIFS.participant7hJournee} € HT (journée 7 h) et{' '}
                  {SITE_TARIFS.participant14hApprofondi} € HT (approfondi 14 h) par participant — prise en charge
                  OPCO/Constructys selon éligibilité.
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