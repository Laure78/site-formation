/**
 * Niveaux pédagogiques IA BTP — libellés et descriptions uniques (menu, accueil, catalogue, cartes).
 */
import { FORMATION_NIVEAU_OFFICIEL } from '@/lib/formation-niveaux-officiels';

/** Aligné sur `data/formations` — type local pour le chrome client. */
type FormationNiveau = 1 | 2 | 3;

export type FormationNiveauIaDefinition = {
  niveau: FormationNiveau;
  /** Ex. « Niveau 1 — Débutant » */
  labelComplet: string;
  /** Ex. « Débutant » */
  sousTitre: string;
  /** Accroche courte — ex. « Prendre en main l’IA » */
  accrocheNiveau: string;
  /** Badge court cartes — même libellé que labelComplet sans le numéro répété inutilement */
  badge: string;
  publicCible: string;
  objectif: string;
  /** Description une ligne — méga-menu */
  descriptionMenu: string;
  anchorId: string;
  sectionHeading: string;
  /** Accroche carte accueil (progression IA). */
  accueilAccroche: string;
  /** Durée typique affichée sur l’accueil (formations IA de la progression). */
  accueilDuree: string;
  /** Prérequis pédagogiques — cartes accueil, catalogue, orientation. */
  prerequis: string;
  /** Exemples de réalisations après formation (2–3). */
  exemplesRealisations: readonly string[];
};

export const FORMATIONS_NIVEAUX_IA: readonly FormationNiveauIaDefinition[] = [
  {
    niveau: 1,
    labelComplet: FORMATION_NIVEAU_OFFICIEL[1],
    sousTitre: 'Débutant',
    accrocheNiveau: 'Prendre en main l’IA',
    badge: FORMATION_NIVEAU_OFFICIEL[1],
    publicCible:
      'Personnes qui découvrent l’IA ou l’utilisent occasionnellement sur quelques tâches.',
    objectif:
      'Formuler une demande claire, produire un premier document et vérifier la réponse.',
    descriptionMenu:
      'Découvrir les outils et réaliser ses premières tâches.',
    anchorId: 'catalogue-niveau-1',
    sectionHeading: FORMATION_NIVEAU_OFFICIEL[1],
    accueilAccroche:
      'Découvrir l’IA et réaliser ses premiers usages professionnels.',
    accueilDuree: '4 h',
    prerequis:
      'Aucun prérequis technique — documents métier BTP (devis, emails, notes de chantier).',
    exemplesRealisations: [
      'Premier devis ou désignation structurée',
      'Compte rendu à partir de notes',
      'Email ou courrier professionnel relu avant envoi',
    ],
  },
  {
    niveau: 2,
    labelComplet: FORMATION_NIVEAU_OFFICIEL[2],
    sousTitre: 'Avancé',
    accrocheNiveau: 'Appliquer l’IA à son métier',
    badge: FORMATION_NIVEAU_OFFICIEL[2],
    publicCible:
      'Personnes disposant des bases et souhaitant structurer leurs usages sur leurs documents métier.',
    objectif:
      'Analyser des documents, comparer des informations et produire des livrables métier avec une méthode de contrôle.',
    descriptionMenu:
      'Analyser ses documents, produire et contrôler ses livrables.',
    anchorId: 'catalogue-niveau-2',
    sectionHeading: FORMATION_NIVEAU_OFFICIEL[2],
    accueilAccroche: 'Utiliser l’IA sur ses documents et ses tâches métier.',
    accueilDuree: '7 h',
    prerequis:
      'Niveau 1 ou pratique régulière de ChatGPT ou Claude sur des documents professionnels.',
    exemplesRealisations: [
      'Checklist d’analyse DCE ou CCTP',
      'Mémoire technique ou CR structuré',
      'Assistant documentaire avec protocole de relecture',
    ],
  },
  {
    niveau: 3,
    labelComplet: FORMATION_NIVEAU_OFFICIEL[3],
    sousTitre: 'Approfondi',
    accrocheNiveau: 'Créer ses assistants et ses outils',
    badge: FORMATION_NIVEAU_OFFICIEL[3],
    publicCible:
      'Utilisateurs autonomes souhaitant personnaliser leurs outils et assistants.',
    objectif:
      'Concevoir des assistants ou applications métier et organiser leurs tests et leur utilisation.',
    descriptionMenu:
      'Concevoir des usages réutilisables et des outils adaptés à son activité.',
    anchorId: 'catalogue-niveau-3',
    sectionHeading: FORMATION_NIVEAU_OFFICIEL[3],
    accueilAccroche:
      'Créer des assistants et des outils adaptés à son activité.',
    accueilDuree: '14 h',
    prerequis:
      'Usages intermédiaires maîtrisés sur documents BTP, ou projet d’outil / prototype déjà cadré.',
    exemplesRealisations: [
      'Prototype d’outil métier (suivi, relances, planning)',
      'Workflow Claude ou assistant réutilisable',
      'Application métier avec contrôle humain sur les outputs IA',
      'Agents Make pour relances, devis ou échéances chantier (formation 14 h)',
    ],
  },
] as const;

export function getFormationNiveauIaDefinition(
  niveau: FormationNiveau,
): FormationNiveauIaDefinition {
  const found = FORMATIONS_NIVEAUX_IA.find((n) => n.niveau === niveau);
  if (!found) {
    throw new Error(`Niveau IA inconnu : ${niveau}`);
  }
  return found;
}

export function formationNiveauBadge(niveau: FormationNiveau): string {
  return getFormationNiveauIaDefinition(niveau).badge;
}

export function formationNiveauLabelCourt(niveau: FormationNiveau): string {
  return getFormationNiveauIaDefinition(niveau).labelComplet;
}
