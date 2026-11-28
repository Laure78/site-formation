/**
 * Maillage interne du cluster /ressources.
 * Source unique des liens montant / latéraux / blog pour tutos et guides.
 *
 * Pages orphelines (hors 1 clic hub guides/tutos/thématique) : aucune à ce jour
 * après ajout de guide-maitrise-oeuvre-ia dans le hub thématique.
 */
import { LINKS } from '@/lib/internal-links';

export type MaillageLink = {
  readonly href: string;
  readonly label: string;
};

export type MaillageRessourceConfig = {
  readonly pilier: MaillageLink;
  /** Pages sœurs du même thème (1–2 affichées ; self filtré). */
  readonly soeurs: readonly MaillageLink[];
  /** Articles blog (thème Appels d’offres uniquement — 1 max affiché). */
  readonly blog?: readonly MaillageLink[];
};

const RETOUR_RESSOURCES: MaillageLink = {
  href: LINKS.ressources,
  label: 'Toutes les ressources IA BTP gratuites',
};

/** Thème Appels d’offres & marchés */
const PILIER_AO: MaillageLink = {
  href: LINKS.formationAO,
  label: 'Formation IA pour répondre aux appels d’offres BTP',
};

/** Thème études de prix & chiffrage */
const PILIER_ETUDES_PRIX: MaillageLink = {
  href: LINKS.formationIaEtudesPrixChiffrageBtp,
  label: 'Formation IA études de prix et chiffrage BTP',
};

/** Thème Chantier / Prévention — même pilier CDT */
const PILIER_CDT: MaillageLink = {
  href: LINKS.formationConducteurTravaux,
  label: 'Formation IA pour conducteurs de travaux BTP',
};

/** Thème Productivité & outils */
const PILIER_CLAUDE: MaillageLink = {
  href: LINKS.formationMaitriserClaudeAiBtp,
  label: 'Formation Claude AI appliquée au BTP',
};

const TUTO_MEMOIRE: MaillageLink = {
  href: LINKS.tutoMemoireTechnique,
  label: 'Tuto PDF — skill mémoire technique AO',
};
const TUTO_ANALYSE_DCE: MaillageLink = {
  href: LINKS.tutoAnalyseDce,
  label: 'Tuto PDF — analyser un DCE avec l’IA',
};
const TUTO_METRE_EXCEL: MaillageLink = {
  href: LINKS.tutoSkillMetreExcelOfc,
  label: 'Tuto PDF — skill métré Excel',
};
const TUTO_CHIFFRAGE_DEVIS: MaillageLink = {
  href: LINKS.tutoSkillChiffrageDevisOfc,
  label: 'Tuto PDF — skill chiffrage de devis',
};
const TUTO_TRI_DCE: MaillageLink = {
  href: LINKS.tutoTriDceClaudeChrome,
  label: 'Tuto PDF — trier un DCE avec Claude in Chrome',
};
const TUTO_MEMOIRE_RECLAMATION: MaillageLink = {
  href: LINKS.tutoSkillMemoireReclamationBework,
  label: 'Tuto — skill mémoire de réclamation',
};
const TUTO_RECOUVREMENT_RG: MaillageLink = {
  href: LINKS.tutoSkillRecouvrementRgOfc,
  label: 'Tuto — skill recouvrement & retenue de garantie',
};
const TUTO_PLANNING: MaillageLink = {
  href: LINKS.tutoSkillPlanningOfc,
  label: 'Tuto — skill planning chantier',
};
const TUTO_DC4: MaillageLink = {
  href: LINKS.tutoSkillDc4Ofc,
  label: 'Tuto — skill DC4 sous-traitance',
};
const TUTO_SOGED: MaillageLink = {
  href: LINKS.tutoSkillSogedOfc,
  label: 'Tuto — skill SOGED',
};
const TUTO_RDV_CLIENT: MaillageLink = {
  href: LINKS.tutoSkillRdvClientOfc,
  label: 'Tuto — skill préparation RDV client',
};
const TUTO_OS: MaillageLink = {
  href: LINKS.tutoSkillOsOfc,
  label: 'Tuto — skill ordre de service',
};
const TUTO_CR: MaillageLink = {
  href: LINKS.tutoCrChantier,
  label: 'Tuto PDF — compte rendu de chantier',
};
const TUTO_DOE: MaillageLink = {
  href: LINKS.tutoDoeDossierOuvragesExecutes,
  label: 'Tuto PDF — constituer un DOE',
};
const TUTO_DIUO: MaillageLink = {
  href: LINKS.tutoSkillDiuoOfc,
  label: 'Tuto — pièces DIUO pour le SPS',
};
const TUTO_PV: MaillageLink = {
  href: LINKS.tutoPvLeveeReserves,
  label: 'Tuto PDF — PV de levée de réserves',
};
const TUTO_CONSTAT: MaillageLink = {
  href: LINKS.tutoConstatRetard,
  label: 'Tuto PDF — constater un retard de chantier',
};
const TUTO_PPSPS: MaillageLink = {
  href: LINKS.tutoPpsps,
  label: 'Tuto PDF — rédiger un PPSPS avec l’IA',
};
const TUTO_DUERP: MaillageLink = {
  href: LINKS.tutoDuerp,
  label: 'Tuto PDF — mettre à jour le DUERP',
};
const TUTO_LIVRET_INTEGRATION: MaillageLink = {
  href: LINKS.tutoSkillLivretIntegrationOfc,
  label: "Tuto — skill livret d'intégration",
};
const TUTO_DISPATCH: MaillageLink = {
  href: LINKS.tutoDispatchBtp,
  label: 'Tuto PDF — Dispatch BTP (terrain → bureau)',
};
const TUTO_SKILL_PIC: MaillageLink = {
  href: LINKS.tutoSkillPic,
  label: 'Tuto — skill Claude pour préparer un PIC',
};
const TUTO_ANALYSE_CCAP: MaillageLink = {
  href: LINKS.tutoSkillAnalyseCcapOfc,
  label: 'Tuto — skill Analyse CCAP',
};
const TUTO_ANALYSE_CCTP: MaillageLink = {
  href: LINKS.tutoSkillAnalyseCctpOfc,
  label: 'Tuto — skill Analyse CCTP',
};

/**
 * Config par chemin canonique (`/ressources/...`).
 * Commentaire routes absentes : aucune sœur de la carte utilisateur manquante
 * (tous les tutos listés existent via app/ressources/[slug]).
 */
export const MAILLAGE_RESSOURCES_BY_PATH: Readonly<Record<string, MaillageRessourceConfig>> = {
  [LINKS.tutoMemoireTechnique]: {
    pilier: PILIER_AO,
    soeurs: [TUTO_ANALYSE_DCE, TUTO_MEMOIRE_RECLAMATION],
    blog: [
      {
        href: LINKS.blogIaMemoireTechniqueAppelOffresGuide2026,
        label: 'Article — répondre aux AO BTP avec l’IA (guide 2026)',
      },
    ],
  },
  [LINKS.tutoAnalyseDce]: {
    pilier: PILIER_AO,
    soeurs: [TUTO_ANALYSE_CCTP, TUTO_ANALYSE_CCAP],
    blog: [
      {
        href: LINKS.blogIaAnalyseCctpMethode,
        label: 'Article — analyser un CCTP avec l’IA en 20 minutes',
      },
    ],
  },
  [LINKS.tutoSkillAnalyseCcapOfc]: {
    pilier: PILIER_AO,
    soeurs: [TUTO_ANALYSE_CCTP, TUTO_DC4],
  },
  [LINKS.tutoSkillDc4Ofc]: {
    pilier: PILIER_AO,
    soeurs: [TUTO_ANALYSE_CCAP, TUTO_ANALYSE_DCE],
  },
  [LINKS.tutoSkillAnalyseCctpOfc]: {
    pilier: PILIER_AO,
    soeurs: [TUTO_ANALYSE_CCAP, TUTO_MEMOIRE],
    blog: [
      {
        href: LINKS.blogIaAnalyseCctpMethode,
        label: 'Article — analyser un CCTP avec l’IA en 20 minutes',
      },
    ],
  },
  [LINKS.tutoSkillMetreExcelOfc]: {
    pilier: PILIER_ETUDES_PRIX,
    soeurs: [TUTO_CHIFFRAGE_DEVIS, TUTO_ANALYSE_DCE],
    blog: [
      {
        href: LINKS.blogChiffrageCctpBpu,
        label: 'Article — chiffrage CCTP et BPU sur appels d’offres BTP',
      },
    ],
  },
  [LINKS.tutoSkillChiffrageDevisOfc]: {
    pilier: PILIER_ETUDES_PRIX,
    soeurs: [TUTO_METRE_EXCEL, TUTO_ANALYSE_DCE],
    blog: [
      {
        href: LINKS.blogChiffrageCctpBpu,
        label: 'Article — chiffrage CCTP et BPU sur appels d’offres BTP',
      },
    ],
  },
  [LINKS.tutoTriDceClaudeChrome]: {
    pilier: PILIER_AO,
    soeurs: [TUTO_ANALYSE_DCE, TUTO_MEMOIRE_RECLAMATION],
    blog: [
      {
        href: LINKS.blogIaAnalyseCcap,
        label: 'Article — analyser un CCAP avec l’IA',
      },
    ],
  },
  [LINKS.tutoSkillMemoireReclamationBework]: {
    pilier: PILIER_AO,
    soeurs: [TUTO_RECOUVREMENT_RG, TUTO_MEMOIRE],
    blog: [
      {
        href: LINKS.blogMemoireReclamationBtpIa,
        label: 'Article — mémoire de réclamation BTP (délais et méthode IA)',
      },
    ],
  },
  [LINKS.tutoSkillRecouvrementRgOfc]: {
    pilier: PILIER_CLAUDE,
    soeurs: [TUTO_MEMOIRE_RECLAMATION, TUTO_CONSTAT],
  },
  [LINKS.tutoCrChantier]: {
    pilier: PILIER_CDT,
    soeurs: [
      TUTO_PLANNING,
      TUTO_SKILL_PIC,
      {
        href: LINKS.etudesCasCrVocalChantier,
        label: 'Étude de cas — compte rendu vocal de chantier',
      },
    ],
  },
  [LINKS.tutoSkillPlanningOfc]: {
    pilier: PILIER_CDT,
    soeurs: [TUTO_OS, TUTO_CR],
  },
  [LINKS.tutoSkillOsOfc]: {
    pilier: PILIER_CDT,
    soeurs: [TUTO_PLANNING, TUTO_CONSTAT, TUTO_MEMOIRE_RECLAMATION],
  },
  [LINKS.tutoDoeDossierOuvragesExecutes]: {
    pilier: {
      href: LINKS.formationConduiteTravauxSuiviChantier,
      label: 'Formation IA conduite de travaux et suivi de chantier',
    },
    soeurs: [TUTO_PV, TUTO_DIUO],
    blog: [
      {
        href: LINKS.blogDoePvReceptionIaBtp,
        label: 'Article — DOE et PV de réception avec l’IA',
      },
    ],
  },
  [LINKS.tutoSkillDiuoOfc]: {
    pilier: PILIER_CDT,
    soeurs: [TUTO_DOE, TUTO_SKILL_PIC],
  },
  [LINKS.tutoSkillPic]: {
    pilier: PILIER_CDT,
    soeurs: [TUTO_CR, TUTO_DOE],
    blog: [
      {
        href: LINKS.blogGuideSkillIaConducteurTravaux,
        label: 'Article — guide skill IA conducteur de travaux',
      },
    ],
  },
  [LINKS.tutoPvLeveeReserves]: {
    pilier: PILIER_CDT,
    soeurs: [TUTO_DOE, TUTO_CONSTAT],
  },
  [LINKS.tutoConstatRetard]: {
    pilier: PILIER_CDT,
    soeurs: [TUTO_CR, TUTO_PV],
  },
  [LINKS.tutoPpsps]: {
    pilier: {
      href: LINKS.formationConducteurTravaux,
      label: 'Formation IA chantier : PPSPS et conduite de travaux',
    },
    soeurs: [TUTO_SOGED, TUTO_DUERP],
  },
  [LINKS.tutoSkillSogedOfc]: {
    pilier: PILIER_CDT,
    soeurs: [TUTO_PPSPS, TUTO_DUERP],
  },
  [LINKS.tutoDuerp]: {
    pilier: {
      href: LINKS.formationConducteurTravaux,
      label: 'Formation IA pour la prévention et le suivi chantier BTP',
    },
    soeurs: [TUTO_PPSPS, TUTO_SOGED],
  },
  [LINKS.tutoSkillLivretIntegrationOfc]: {
    pilier: {
      href: LINKS.formationIaDirigeantBtp,
      label: 'Formation IA pour dirigeants de PME BTP',
    },
    soeurs: [
      TUTO_DUERP,
      TUTO_PPSPS,
      {
        href: LINKS.guideRhBtpIaOfc,
        label: 'Guide RH BTP × IA — cas d’usage Claude',
      },
    ],
  },
  [LINKS.tutoSkillRdvClientOfc]: {
    pilier: PILIER_CLAUDE,
    soeurs: [
      TUTO_DISPATCH,
      TUTO_CHIFFRAGE_DEVIS,
      {
        href: LINKS.guideChargeAffairesOfc,
        label: 'Guide chargé d’affaires BTP × IA',
      },
    ],
  },
  [LINKS.tutoDispatchBtp]: {
    pilier: PILIER_CLAUDE,
    soeurs: [
      TUTO_RDV_CLIENT,
      {
        href: LINKS.guideClaudeBtpOfc,
        label: 'Guide Claude BTP — Projets, Skills et MCP',
      },
    ],
  },
  [LINKS.guideDirigeantBtpOfc]: {
    pilier: {
      href: LINKS.formationIaDirigeantBtp,
      label: 'Formation IA pour dirigeants de PME BTP',
    },
    soeurs: [
      {
        href: LINKS.guideRhBtpIaOfc,
        label: 'Guide RH du BTP × IA — 18 cas d’usage',
      },
      {
        href: LINKS.guideClaudeBtpOfc,
        label: 'Guide pratique Claude pour le BTP',
      },
    ],
  },
  [LINKS.guideRhBtpIaOfc]: {
    pilier: {
      href: LINKS.formationIaAssistanteBtp,
      label: 'Formation IA assistante administrative & gestion BTP',
    },
    soeurs: [
      {
        href: LINKS.guideDirigeantBtpOfc,
        label: 'Guide du dirigeant BTP — 6 leviers IA',
      },
      {
        href: LINKS.guideAssistantsTravauxOfc,
        label: 'Guide des Assistants Travaux — 12 missions',
      },
    ],
  },
  [LINKS.guideChargeAffairesOfc]: {
    pilier: {
      href: LINKS.formationChargeAffairesBtp,
      label: 'Formation IA chargé d’affaires BTP — présentiel IDF',
    },
    soeurs: [
      PILIER_ETUDES_PRIX,
      {
        href: LINKS.guideRepondreAoBtpOfc2026,
        label: 'Répondre AO BTP — méthode en 5 étapes (PDF 2026)',
      },
      {
        href: LINKS.tutoMemoireTechnique,
        label: 'Tuto — skill mémoire technique',
      },
    ],
  },
  [LINKS.guideRepondreAoBtpOfc2026]: {
    pilier: PILIER_AO,
    soeurs: [
      PILIER_ETUDES_PRIX,
      {
        href: LINKS.guideChargeAffairesOfc,
        label: 'Guide chargé d’affaires — 12 cas Claude',
      },
      {
        href: LINKS.tutoAnalyseDce,
        label: 'Tuto — analyse de DCE',
      },
    ],
  },
  [LINKS.guideChefDeChantierOfc]: {
    pilier: {
      href: LINKS.formationIaChefChantierTp,
      label: 'Formation IA chef de chantier TP — présentiel IDF',
    },
    soeurs: [
      {
        href: LINKS.guideConducteurTravauxIaBtp,
        label: 'Guide conducteur de travaux — édition 2',
      },
      TUTO_CR,
    ],
  },
  [LINKS.guideConducteurTravauxIaBtp]: {
    pilier: {
      href: LINKS.formationConducteurTravaux,
      label: 'Formation IA conducteur de travaux — présentiel IDF',
    },
    soeurs: [
      {
        href: LINKS.guideChefDeChantierOfc,
        label: 'Guide du chef de chantier — 6 skills Claude',
      },
      {
        href: LINKS.guideChargeAffairesOfc,
        label: 'Guide chargé d’affaires — 12 cas Claude',
      },
      TUTO_CR,
    ],
  },
  [LINKS.guideClaudeBtpConducteur]: {
    pilier: PILIER_CLAUDE,
    soeurs: [
      {
        href: LINKS.guideChatgptBtpConducteur,
        label: 'Guide ChatGPT BTP — V9, 10 prompts',
      },
      {
        href: LINKS.guideConducteurTravauxIaBtp,
        label: 'Guide conducteur de travaux — édition 2',
      },
      {
        href: LINKS.guideChefDeChantierOfc,
        label: 'Guide du chef de chantier — 6 skills Claude',
      },
    ],
  },
  [LINKS.guideChatgptBtpConducteur]: {
    pilier: {
      href: LINKS.formationIaBtpNiveau1BatimentTp,
      label: 'Formation IA pour les pros du BTP — niveau 1',
    },
    soeurs: [
      {
        href: LINKS.guideClaudeBtpConducteur,
        label: 'Le guide Claude BTP — V9, 10 prompts',
      },
      {
        href: LINKS.guideConducteurTravauxIaBtp,
        label: 'Guide conducteur de travaux — édition 2',
      },
      TUTO_CR,
    ],
  },
  [LINKS.guideAssistantsTravauxOfc]: {
    pilier: {
      href: LINKS.formationIaAssistanteTravaux,
      label: 'Formation IA pour assistantes travaux BTP',
    },
    soeurs: [
      {
        href: LINKS.formationIaAssistanteBtp,
        label: 'Formation IA assistante administrative BTP',
      },
      {
        href: LINKS.guideConducteurTravauxIaBtp,
        label: 'Guide conducteur de travaux — édition 2',
      },
    ],
  },
  [LINKS.guideMaitriseOeuvreIa]: {
    pilier: {
      href: LINKS.formationIaMarchePublicTravaux,
      label: 'Formation IA marchés publics de travaux',
    },
    soeurs: [
      {
        href: LINKS.bibliothequeSkills,
        label: 'Skills Claude — DCE, mémoire, conformité',
      },
      TUTO_MEMOIRE,
    ],
  },
  [LINKS.guideClaudeBtpOfc]: {
    pilier: {
      href: LINKS.formationMaitriserClaudeAiBtp,
      label: 'Formation Claude AI pour les pros du BTP',
    },
    soeurs: [
      {
        href: LINKS.skillsClaudeBtp,
        label: '5 skills Claude gratuits pour le BTP',
      },
      {
        href: LINKS.guideDirigeantBtpOfc,
        label: 'Guide du dirigeant BTP — 6 leviers',
      },
    ],
  },
  [LINKS.skillsClaudeBtp]: {
    pilier: {
      href: LINKS.ressources,
      label: 'Hub ressources IA BTP — guides et tutos',
    },
    soeurs: [
      {
        href: LINKS.guideClaudeBtpOfc,
        label: 'Guide Claude BTP — Projets, Skills et connecteurs',
      },
      {
        href: LINKS.skillsChatgptBtp,
        label: 'Skills ChatGPT pour le BTP — tutoriel et 6 modèles',
      },
    ],
  },
  [LINKS.skillsChatgptBtp]: {
    pilier: {
      href: LINKS.formations,
      label: 'Catalogue des formations IA pour le BTP',
    },
    soeurs: [
      {
        href: LINKS.skillsClaudeBtp,
        label: 'Skills Claude pour le BTP',
      },
      {
        href: LINKS.guideClaudeBtpOfc,
        label: 'Guide Claude BTP — Projets, Skills et connecteurs',
      },
    ],
  },
  [LINKS.bibliothequePromptsBtpParMetier]: {
    pilier: {
      href: LINKS.formations,
      label: 'Catalogue des formations IA pour le BTP',
    },
    soeurs: [
      {
        href: LINKS.guideDirigeantBtpOfc,
        label: 'Guide du dirigeant BTP (PDF)',
      },
      {
        href: LINKS.guideConducteurTravauxIaBtp,
        label: 'Guide conducteur de travaux (PDF)',
      },
    ],
  },
  [LINKS.bibliothequeSkills]: {
    pilier: {
      href: LINKS.formationAO,
      label: 'Formation catalogue — IA appels d’offres BTP',
    },
    soeurs: [TUTO_ANALYSE_DCE, TUTO_MEMOIRE],
    blog: [
      {
        href: LINKS.blogMemoireReclamationBtpIa,
        label: 'Article — mémoire de réclamation BTP et IA',
      },
    ],
  },
  [LINKS.charteIaBtp]: {
    pilier: {
      href: LINKS.formationIaHub,
      label: 'Formation IA pour les professionnels du BTP',
    },
    soeurs: [
      {
        href: LINKS.blogSecuriteDonneesChatgptBtp,
        label: 'Sécurité des données ChatGPT en entreprise BTP',
      },
      {
        href: LINKS.tutoSkillAnalyseCctpOfc,
        label: 'Tuto — analyser un CCTP avec l’IA',
      },
      {
        href: LINKS.tutoCrChantier,
        label: 'Tuto — compte rendu de chantier avec l’IA',
      },
    ],
    blog: [
      {
        href: LINKS.blogFormationIaBtpGuide2026,
        label: 'Guide formation IA BTP 2026',
      },
    ],
  },
};

export const MAILLAGE_RETOUR_RESSOURCES = RETOUR_RESSOURCES;

export function getMaillageRessourceConfig(path: string): MaillageRessourceConfig | null {
  const normalized = path.replace(/\/$/, '') || '/';
  return MAILLAGE_RESSOURCES_BY_PATH[normalized] ?? null;
}

/** Piliers affichés en tête des rubriques du hub /ressources. */
export const RESSOURCES_HUB_PILIERS: Readonly<
  Record<string, MaillageLink>
> = {
  'marches-et-veille': {
    href: LINKS.formationAO,
    label: 'Découvrir la formation IA appels d’offres BTP',
  },
  'chantier-livrables': {
    href: LINKS.formationConducteurTravaux,
    label: 'Voir la formation IA conducteur de travaux',
  },
  'qse-conformite': {
    href: LINKS.formationConducteurTravaux,
    label: 'Formation IA prévention et conduite de chantier',
  },
  'productivite-outils': {
    href: LINKS.formationMaitriserClaudeAiBtp,
    label: 'Découvrir la formation Claude AI pour le BTP',
  },
  'cadre-professionnel': {
    href: LINKS.formationIaDirigeantBtp,
    label: 'Formation IA pour dirigeants de PME BTP',
  },
};
