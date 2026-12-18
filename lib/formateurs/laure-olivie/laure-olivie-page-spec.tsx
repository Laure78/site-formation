import {
  Bot,
  BriefcaseBusiness,
  Calculator,
  FileSearch,
  HardHat,
  Workflow,
} from 'lucide-react';
import { LinkedInButton } from '@/components/LinkedInButton';
import { FormateurLaureOlivieExtras } from '@/components/formateurs/laure-olivie/FormateurLaureOlivieExtras';
import { getPillarPageContentUpdatedAt } from '@/lib/content-updated-at';
import { formatAnneesExperienceBTPCourt } from '@/lib/data/indicateurs-resultats';
import { FINANCEMENT_FORMULATION_PRUDENTE } from '@/lib/financement-copy';
import type { FormateurProfilePageSpec } from '@/lib/formateurs/formateur-profile-page-spec';
import {
  LAURE_DIPLOMES,
  LAURE_FORMATIONS_INTRO,
  LAURE_FORMATIONS_SECTION_ID,
  LAURE_MAILLAGE,
  LAURE_PEDAGOGIE,
  LAURE_PUBLIC_CIBLE,
  LAURE_TIMELINE,
  getLaureOlivieFaqItems,
} from '@/lib/formateurs/laure-olivie/laure-olivie-content';
import { getLaureOliviePageJsonLd } from '@/lib/formateurs/laure-olivie/laure-olivie-schema';
import { getFormateurProfileComputedStats } from '@/lib/formateurs/formateur-profile-computed-stats';
import type { FormateurProfile } from '@/lib/formateurs';

const EXPERTISE_SECTION_ID = 'laure-expertises';
const PARCOURS_SECTION_ID = 'laure-parcours';
const OUTILS_SECTION_ID = 'laure-outils-pedagogie';

export function buildLaureOliviePageSpec(formateur: FormateurProfile): FormateurProfilePageSpec {
  const stats = getFormateurProfileComputedStats(formateur);

  return {
    displayName: 'Laure Olivié',
    jsonLdId: 'schema-laure-olivie-profile',
    getPageJsonLd: getLaureOliviePageJsonLd,
    h1Id: 'laure-olivie-h1',
    contentUpdatedAt: getPillarPageContentUpdatedAt('/formateurs/laure-olivie'),
    hero: {
      badge: 'Fondatrice · formatrice IA spécialisée BTP',
      subtitle: 'Fondatrice et formatrice IA appliquée au BTP',
      lead:
        'Avant de former les entreprises du BTP à l’IA, j’ai dirigé ALIA BTP. Des méthodes applicables dès le retour en entreprise — ChatGPT et Claude, sur vos documents métier, en présentiel en Île-de-France.',
      portraitBadge: 'Fondatrice',
      primaryCta: 'visio',
      secondaryFormationsHref: `#${LAURE_FORMATIONS_SECTION_ID}`,
      secondaryFormationsLabel: 'Voir ses formations',
      visioSrc: 'formateur-laure-olivie-hero',
      afterPresentation: (
        <LinkedInButton
          variant="button"
          className="!bg-white/10 !text-white ring-1 ring-white/40 hover:!bg-white/20"
        />
      ),
    },
    stats: [
      {
        key: 'btp',
        value: formatAnneesExperienceBTPCourt(),
        label: 'd’expérience de direction TP (ALIA BTP)',
      },
      {
        key: 'programmes',
        value: stats.formationCountLabel,
        label: `${stats.niveauxLabel} du catalogue IA`,
      },
      {
        key: 'linkedin',
        value: '2 cours',
        label: 'LinkedIn Learning publiés',
      },
    ],
    nav: [
      { href: `#${EXPERTISE_SECTION_ID}`, label: 'Expertises' },
      { href: `#${PARCOURS_SECTION_ID}`, label: 'Parcours & diplômes' },
      { href: `#${OUTILS_SECTION_ID}`, label: 'Outils & pédagogie' },
      { href: `#${LAURE_FORMATIONS_SECTION_ID}`, label: 'Formations' },
    ],
    expertise: {
      sectionId: EXPERTISE_SECTION_ID,
      headingId: 'laure-expertise-heading',
      title: 'Expertise BTP et intelligence artificielle',
      intro:
        'Des expertises terrain et IA appliquées aux documents du BTP — illustrées par des exemples pédagogiques, pas par des missions clients.',
      gridClassName: 'sm:grid-cols-2 lg:grid-cols-3',
      icons: {
        ao: FileSearch,
        travaux: HardHat,
        devis: Calculator,
        gestion: BriefcaseBusiness,
        assistants: Bot,
        auto: Workflow,
      },
      cards: [
        {
          key: 'ao',
          title: 'Appels d’offres BTP',
          body: 'Analyse des DCE, CCTP, CCAP, DPGF et rédaction des mémoires techniques.',
          example: 'Structurer une grille de conformité à partir d’un DCE anonymisé.',
        },
        {
          key: 'travaux',
          title: 'Conduite de travaux',
          body: 'Comptes rendus de chantier, plannings, PPSPS, DOE et suivi des réserves.',
          example: 'Préparer un compte rendu de chantier à partir de notes terrain.',
        },
        {
          key: 'devis',
          title: 'Devis et chiffrage',
          body: 'Structuration des devis et assistance à la préparation des offres commerciales.',
          example: 'Réorganiser un devis en postes lisibles pour le client.',
        },
        {
          key: 'gestion',
          title: 'Direction et gestion de PME',
          body: 'Simplification des tâches administratives, commerciales et organisationnelles.',
          example: 'Rédiger un mail de relance client avec un ton professionnel adapté.',
        },
        {
          key: 'assistants',
          title: 'Assistants et agents IA',
          body: 'Création d’assistants personnalisés adaptés aux documents et processus métier.',
          example: 'Configurer un assistant dédié à l’analyse de CCTP.',
        },
        {
          key: 'auto',
          title: 'Automatisation et applications métier',
          body: 'Automatisation des tâches répétitives et création d’outils numériques adaptés aux entreprises du BTP.',
          example: 'Identifier une tâche répétitive et esquisser un flux d’automatisation.',
        },
      ],
    },
    parcours: {
      sectionId: PARCOURS_SECTION_ID,
      headingId: 'laure-parcours-heading',
      title: 'Parcours professionnel',
      steps: LAURE_TIMELINE.map((step) => ({
        periode: step.periode,
        titre: step.titre,
        intro: step.intro,
        bullets: step.bullets,
        detail: step.detail,
      })),
    },
    diplomes: {
      headingId: 'laure-diplomes-heading',
      title: 'Diplômes et certifications',
      items: LAURE_DIPLOMES.map((d) => ({
        key: d.id,
        label: d.title,
        detail: d.body,
        kind: d.id === 'master-strategie-entreprise' ? 'diplome' : 'certification',
        href: 'href' in d ? d.href : undefined,
        external: 'external' in d ? d.external : undefined,
      })),
    },
    outils: {
      sectionId: OUTILS_SECTION_ID,
      headingId: 'laure-outils-heading',
      title: 'Outils et pédagogie',
      intro:
        'ChatGPT et Claude sont les outils enseignés dans le catalogue. Confidentialité des documents et vérification humaine des productions IA.',
      items: [
        { label: 'ChatGPT', hint: 'Usages métier et prompts structurés (méthode CRAFT).' },
        { label: 'Claude', hint: 'Analyse documentaire, rédaction et projets sur pièces longues.' },
      ],
    },
    pedagogie: {
      headingId: 'laure-pedagogie-heading',
      title: 'Une pédagogie ancrée dans vos documents métier',
      items: LAURE_PEDAGOGIE,
    },
    extrasAfterPedagogie: <FormateurLaureOlivieExtras hideParcoursDiplomes />,
    formations: {
      kind: 'catalogue-niv',
      sectionId: LAURE_FORMATIONS_SECTION_ID,
      headingId: 'laure-formations-heading',
      title: 'Les formations IA BTP dispensées par Laure Olivié',
      intro: LAURE_FORMATIONS_INTRO,
    },
    zones: {
      headingId: 'laure-zones-heading',
      title: 'Zones d’intervention',
    },
    audience: {
      headingId: 'laure-public-heading',
      title: 'Publics accompagnés',
      items: LAURE_PUBLIC_CIBLE,
      modaliteLine: `Formations en présentiel en Île-de-France — session collective ou intra. ${FINANCEMENT_FORMULATION_PRUDENTE}`,
    },
    faq: {
      title: 'Questions fréquentes sur Laure Olivié',
      getItems: getLaureOlivieFaqItems,
    },
    closing: {
      kind: 'available',
      title: 'Formez vos équipes à l’IA appliquée au BTP',
      body: `Équipe pédagogique de l’organisme de formation Laure Olivié, certifié Qualiopi au titre des actions de formation. ${FINANCEMENT_FORMULATION_PRUDENTE}`,
      visioSrc: 'formateur-laure-olivie-closing',
    },
    maillage: LAURE_MAILLAGE,
  };
}
