import {
  Bot,
  BriefcaseBusiness,
  Calculator,
  FileSearch,
  HardHat,
  Workflow,
} from 'lucide-react';
import { getPillarPageContentUpdatedAt } from '@/lib/content-updated-at';
import { FINANCEMENT_FORMULATION_PRUDENTE } from '@/lib/financement-copy';
import type { FormateurProfilePageSpec } from '@/lib/formateurs/formateur-profile-page-spec';
import { getFormateurProfileComputedStats } from '@/lib/formateurs/formateur-profile-computed-stats';
import type { FormateurProfile } from '@/lib/formateurs';
import {
  MANUEL_FORMATIONS_INTRO,
  MANUEL_FORMATIONS_SECTION_ID,
  MANUEL_MAILLAGE,
  MANUEL_OUTILS_IA,
  MANUEL_PARCOURS_VALIDE_COURT,
  MANUEL_PEDAGOGIE,
  MANUEL_PUBLIC_CIBLE,
  getManuelGomezFaqItems,
} from '@/lib/formateurs/manuel-gomez/manuel-gomez-content';
import { getManuelGomezPageJsonLd } from '@/lib/formateurs/manuel-gomez/manuel-gomez-schema';

const EXPERTISE_SECTION_ID = 'manuel-expertises';
const PARCOURS_SECTION_ID = 'manuel-parcours';
const OUTILS_SECTION_ID = 'manuel-outils-pedagogie';

export function buildManuelGomezPageSpec(formateur: FormateurProfile): FormateurProfilePageSpec {
  const stats = getFormateurProfileComputedStats(formateur);

  return {
    displayName: 'Manuel G.',
    jsonLdId: 'schema-manuel-gomez-profile',
    getPageJsonLd: getManuelGomezPageJsonLd,
    h1Id: 'manuel-gomez-h1',
    contentUpdatedAt: getPillarPageContentUpdatedAt('/formateurs/manuel-g'),
    hero: {
      badge: 'Formateur IA BTP',
      subtitle: 'Formateur IA BTP — conduite de travaux et automatisation',
      lead:
        'Dirigeant d’entreprise de travaux publics et ancien conducteur de travaux chez Eiffage, Manuel G. anime les formations IA du catalogue (niveaux 1 à 3) sur vos documents métier : DCE, devis, comptes rendus et assistants IA.',
      portraitBadge: 'Consultant-formateur',
      primaryCta: 'visio',
      secondaryFormationsHref: `#${MANUEL_FORMATIONS_SECTION_ID}`,
      secondaryFormationsLabel: 'Voir ses formations',
      visioSrc: 'formateur-manuel-gomez-hero',
    },
    stats: [
      {
        key: 'programmes',
        value: stats.formationCountLabel,
        label: `${stats.niveauxLabel} du catalogue IA`,
      },
      {
        key: 'terrain',
        value: 'Direction TP',
        label: 'et conduite de travaux (Eiffage)',
      },
      {
        key: 'zones',
        value: stats.zoneCountLabel,
        label: 'présentiel selon disponibilités',
      },
    ],
    nav: [
      { href: `#${EXPERTISE_SECTION_ID}`, label: 'Expertises' },
      { href: `#${PARCOURS_SECTION_ID}`, label: 'Parcours' },
      { href: `#${OUTILS_SECTION_ID}`, label: 'Outils & pédagogie' },
      { href: `#${MANUEL_FORMATIONS_SECTION_ID}`, label: 'Formations' },
    ],
    expertise: {
      sectionId: EXPERTISE_SECTION_ID,
      headingId: 'manuel-intervention-heading',
      title: 'L’intelligence artificielle appliquée aux métiers du BTP',
      intro:
        'Domaines d’intervention pédagogique — exemples d’exercices, pas de références de missions clients individuelles.',
      gridClassName: 'sm:grid-cols-2 lg:grid-cols-3',
      icons: {
        ao: FileSearch,
        devis: Calculator,
        travaux: HardHat,
        gestion: BriefcaseBusiness,
        assistants: Bot,
        auto: Workflow,
      },
      cards: [
        {
          key: 'ao',
          title: 'Appels d’offres et marchés de travaux',
          body: 'Analyse des DCE, RC, CCTP, CCAP et DPGF. Préparation des mémoires techniques et aide à la décision de candidater.',
          example: 'Extraire les exigences d’un CCTP et préparer une grille de conformité.',
        },
        {
          key: 'devis',
          title: 'Devis et chiffrage',
          body: 'Structuration des devis, analyse des prestations et préparation des documents commerciaux.',
          example: 'Réorganiser un devis en postes clairs pour le client.',
        },
        {
          key: 'travaux',
          title: 'Conduite de travaux',
          body: 'Préparation des comptes rendus de chantier, suivi des actions, plannings, réserves et DOE.',
          example: 'Transformer des notes chantier en compte rendu structuré.',
        },
        {
          key: 'gestion',
          title: 'Gestion et direction d’entreprise',
          body: 'Utilisation de l’IA pour simplifier les tâches administratives, commerciales et organisationnelles des PME du BTP.',
          example: 'Préparer un plan d’actions hebdomadaire à partir d’un compte rendu.',
        },
        {
          key: 'assistants',
          title: 'Assistants et agents IA',
          body: 'Création d’assistants personnalisés et d’agents adaptés aux documents et procédures de l’entreprise.',
          example: 'Configurer un assistant dédié à l’analyse de DPGF.',
        },
        {
          key: 'auto',
          title: 'Automatisation et outils métier',
          body: 'Identification des tâches répétitives, automatisation des processus et création d’applications métier assistée par l’IA.',
          example: 'Cartographier une tâche répétitive avant automatisation.',
        },
      ],
    },
    parcours: {
      sectionId: PARCOURS_SECTION_ID,
      headingId: 'manuel-parcours-heading',
      title: 'Parcours professionnel',
      /** Pas de dates inventées — uniquement les éléments validés côté organisme. */
      steps: [
        {
          titre: 'Dirigeant d’entreprise de travaux publics',
          detail:
            'Direction d’entreprise TP : organisation des équipes, devis, appels d’offres et suivi opérationnel.',
        },
        {
          titre: 'Conducteur de travaux — Eiffage',
          detail:
            'Expérience de conduite de travaux documentée dans le profil publié : suivi de chantier, documents contractuels et coordination.',
        },
        {
          titre: 'Formateur IA BTP — organisme Laure Olivié',
          detail: MANUEL_PARCOURS_VALIDE_COURT,
        },
      ],
      asideNote:
        'Aucun diplôme ni période complémentaire n’est affiché sans justificatif validé par l’organisme.',
    },
    outils: {
      sectionId: OUTILS_SECTION_ID,
      headingId: 'manuel-outils-heading',
      title: 'Des outils IA au service des professionnels du BTP',
      intro:
        'ChatGPT et Claude sont les outils enseignés. Confidentialité des documents et vérification humaine des productions.',
      items: MANUEL_OUTILS_IA,
    },
    pedagogie: {
      headingId: 'manuel-pedagogie-heading',
      title: 'Des formations centrées sur les situations professionnelles du BTP',
      items: MANUEL_PEDAGOGIE,
    },
    formations: {
      kind: 'catalogue-niv',
      sectionId: MANUEL_FORMATIONS_SECTION_ID,
      headingId: 'manuel-formations-heading',
      title: 'Les formations IA BTP dispensées par Manuel G.',
      intro: MANUEL_FORMATIONS_INTRO,
    },
    zones: {
      headingId: 'manuel-zones-heading',
      title: 'Zones d’intervention',
    },
    audience: {
      headingId: 'manuel-public-heading',
      title: 'À qui s’adressent ses formations ?',
      items: MANUEL_PUBLIC_CIBLE,
      modaliteLine: `Présentiel — Île-de-France, Lyon, Nantes, Rennes et Bordeaux selon disponibilités. ${FINANCEMENT_FORMULATION_PRUDENTE}`,
    },
    faq: {
      title: 'Questions fréquentes sur Manuel G.',
      getItems: getManuelGomezFaqItems,
    },
    closing: {
      kind: 'available',
      title: 'Formez vos équipes à l’IA appliquée au BTP',
      body: `Équipe pédagogique de l’organisme de formation Laure Olivié, certifié Qualiopi au titre des actions de formation. ${FINANCEMENT_FORMULATION_PRUDENTE}`,
      visioSrc: 'formateur-manuel-gomez-closing',
    },
    maillage: MANUEL_MAILLAGE,
  };
}
