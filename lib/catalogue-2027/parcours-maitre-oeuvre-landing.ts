/**
 * Contenus éditoriaux — parcours Maître d’œuvre augmenté par l’IA (landing SEO/GEO).
 */
import type { ParcoursComputed } from '@/data/catalogue-2027/parcours';
import { formatNumberFr } from '@/lib/format-number-fr';
import { IDF_ZONE_INTERVENTION } from '@/lib/constants';
import { PARCOURS_QUALIOPI_ORGANISME } from '@/lib/catalogue-2027/parcours-commercial-copy';
import { PARCOURS_MODALITE_GEO } from '@/lib/catalogue-2027/parcours-commercial-copy';
import { LINKS } from '@/lib/internal-links';
import { libelleDureeParcoursHeures } from '@/data/catalogue-2027/parcours';
import {
  libelleTarifParticipantCatalogue,
  TARIF_PARTICIPANT_NIV01_HT,
  TARIF_PARTICIPANT_NIV02_HT,
  TARIF_PARTICIPANT_NIV10_14H_HT,
} from '@/lib/tarifs-catalogue-participant';

export const PARCOURS_MOE_HERO_EYEBROW = 'Parcours métier — 3 modules · 25 h';

export const PARCOURS_MOE_HERO_LEAD =
  'Consolidez les bases IA, maîtrisez les usages documentaires MOE et MOEX, puis prototypage d’une application métier pour centraliser vos suivis — sans coder manuellement, avec validation humaine à chaque étape.';

export const PARCOURS_MOE_JOURS_FORMATION = 4;

export function buildParcoursMoeEnBref(p: ParcoursComputed): string {
  const duree = libelleDureeParcoursHeures(p.dureeHeures);
  const prix = formatNumberFr(p.prixInterHt);
  return (
    `Le parcours IA maître d’œuvre de Laure Olivié comprend trois modules (initiation, usages MOE/MOEX et application métier), pour une durée totale de ${duree} réparties sur ${PARCOURS_MOE_JOURS_FORMATION} jours. ` +
    `Il s’adresse aux maîtres d’œuvre, MOEX, bureaux d’études, économistes de la construction, pilotes OPC, conducteurs de travaux MOE et assistants travaux. ` +
    `Les participants consolident les bases IA, exploitent l’IA sur leurs missions documentaires puis prototypent un outil métier — avec validation humaine à chaque étape. ` +
    `Le tarif inter-entreprises est de ${prix} € HT par participant (grille identique en intra). ` +
    `${PARCOURS_MODALITE_GEO} (${IDF_ZONE_INTERVENTION}) : inter-entreprises à Paris 12e ou intra dans vos locaux. ` +
    `${PARCOURS_QUALIOPI_ORGANISME} organisme de formation Laure Olivié.`
  );
}

export const PARCOURS_MOE_PHASES_TABLE: readonly {
  phase: string;
  usages: string;
  livrables: string;
}[] = [
  {
    phase: 'APS / APD',
    usages: 'Analyse des besoins et synthèse documentaire',
    livrables: 'Notes de synthèse',
  },
  {
    phase: 'PRO / DCE',
    usages: 'Assistance à la rédaction des prescriptions et contrôle documentaire',
    livrables: 'Projets de CCTP, tableaux DPGF',
  },
  {
    phase: 'ACT',
    usages: 'Comparaison des offres selon les critères définis',
    livrables: 'Tableau comparatif, projet de rapport',
  },
  {
    phase: 'VISA',
    usages: 'Organisation du suivi documentaire',
    livrables: 'Registre des visas',
  },
  {
    phase: 'DET',
    usages: 'Exploitation des notes de chantier et suivi des décisions',
    livrables: 'CR, projets de courriers et OS',
  },
  {
    phase: 'OPC',
    usages: 'Suivi des tâches, jalons et échéances',
    livrables: 'Tableau de pilotage',
  },
  {
    phase: 'AOR',
    usages: 'Préparation et suivi de la réception',
    livrables: 'Listes de réserves, projets de PV',
  },
  {
    phase: 'DOE / GPA',
    usages: 'Suivi des documents et des interventions',
    livrables: 'Registre documentaire, tableau de suivi',
  },
];

export const PARCOURS_MOE_FORMATION_DETAILS: readonly {
  title: string;
  niveau: string;
  href: string;
  competences: readonly string[];
  livrable: string;
}[] = [
  {
    title: 'Formation 1 : les bases de l’IA pour le BTP',
    niveau: `Niveau 1 — 4 h · ${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV01_HT)}`,
    href: LINKS.formationIaBtpNiveau1BatimentTp,
    competences: [
      'Formuler des prompts avec la méthode CRAFT',
      'Choisir ChatGPT ou Claude selon le livrable',
      'Poser les règles de confidentialité et de relecture',
      'Tester sur documents MOE anonymisés',
    ],
    livrable: 'Charte d’usage courte et prompts de prise en main.',
  },
  {
    title: 'Formation 2 : IA et maîtrise d’œuvre',
    niveau: `Niveau 2 — Avancé · 7 h · ${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV02_HT)}`,
    href: LINKS.formationIaMaitriseOeuvre,
    competences: [
      'Analyser les dossiers de consultation',
      'Structurer les CCTP et DPGF',
      'Comparer les offres des entreprises',
      'Rédiger des comptes rendus de chantier',
      'Préparer les projets d’ordres de service',
      'Organiser le suivi des visas',
      'Préparer les OPR et suivre les réserves',
      'Contrôler les pièces documentaires des DOE',
    ],
    livrable: 'Trames IA et méthodes réutilisables dans les missions de maîtrise d’œuvre.',
  },
  {
    title: 'Formation 3 : créer ses applications métier avec l’IA',
    niveau: `Approfondi · 14 h · ${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV10_14H_HT)}`,
    href: LINKS.formationDeveloppementWebIaSansCoder,
    competences: [
      'Identifier un besoin métier',
      'Définir les fonctionnalités prioritaires',
      'Concevoir les interfaces utilisateurs',
      'Structurer les données',
      'Utiliser l’IA pour générer et modifier le code',
      'Tester les fonctionnalités',
      'Préparer une feuille de route pour poursuivre le projet',
    ],
    livrable: 'Première version testable d’une application métier.',
  },
];

export const PARCOURS_MOE_APPLICATIONS: readonly {
  titre: string;
  besoin: string;
  fonctionnalites: string;
  benefice: string;
  perimetre: string;
}[] = [
  {
    titre: 'Application de pilotage multi-opérations',
    besoin: 'Consolider l’avancement de plusieurs opérations',
    fonctionnalites: 'Tableaux de bord, jalons, alertes',
    benefice: 'Vue partagée pour l’équipe MOE',
    perimetre: 'Prototype sur 1 à 2 opérations pilotes',
  },
  {
    titre: 'Application de gestion des réserves et OPR',
    besoin: 'Centraliser réserves, photos et levées',
    fonctionnalites: 'Fiches réserves, statuts, relances',
    benefice: 'Suivi structuré avant et après réception',
    perimetre: 'Écrans essentiels testés en atelier',
  },
  {
    titre: 'Application de suivi des visas',
    besoin: 'Tenir le registre documentaire à jour',
    fonctionnalites: 'Index par lot, échéances, relances',
    benefice: 'Moins d’oublis sur les dépôts',
    perimetre: 'Registre simplifié sur un lot type',
  },
  {
    titre: 'Application de gestion documentaire',
    besoin: 'Classer pièces MOE et entreprises',
    fonctionnalites: 'Classement, recherche, historique',
    benefice: 'Gain de temps sur la recherche',
    perimetre: 'Arborescence limitée à un chantier',
  },
  {
    titre: 'Application de suivi financier des marchés',
    besoin: 'Croiser situations et engagements',
    fonctionnalites: 'Tableaux situations, écarts',
    benefice: 'Aide au contrôle — sans remplacer la validation MOE',
    perimetre: 'Export tableur + écran de synthèse',
  },
  {
    titre: 'Application de suivi des travaux modificatifs',
    besoin: 'Tracer demandes et pièces',
    fonctionnalites: 'Dossiers TM, statuts, pièces jointes',
    benefice: 'Historique partagé',
    perimetre: 'Workflow simplifié sur cas fictif',
  },
  {
    titre: 'Application de suivi des situations de travaux',
    besoin: 'Préparer le contrôle des situations',
    fonctionnalites: 'Import DPGF, écarts, commentaires',
    benefice: 'Préparation du contrôle MOE',
    perimetre: 'Lot unique en démonstration',
  },
  {
    titre: 'Application de reporting maître d’ouvrage',
    besoin: 'Périodicité et format MOA',
    fonctionnalites: 'Modèles de rapports, indicateurs',
    benefice: 'Rapports homogènes',
    perimetre: 'Modèle sur une opération',
  },
  {
    titre: 'Application de gestion des CR et actions',
    besoin: 'Lier CR, actions et responsables',
    fonctionnalites: 'CR, tableau d’actions, relances',
    benefice: 'Continuité entre réunions',
    perimetre: '1 chantier, 2 réunions types',
  },
];

export const PARCOURS_MOE_REASSURANCE: readonly string[] = [
  'Organisme de formation certifié Qualiopi',
  'Formations spécialisées BTP',
  'Exercices sur des situations professionnelles',
  'Prise en charge OPCO selon éligibilité et accord du financeur',
];

export const PARCOURS_MOE_FAQ_EXTRA: readonly { q: string; a: string }[] = [
  {
    q: 'Comment utiliser l’IA en maîtrise d’œuvre sans fragiliser la mission ?',
    a: 'L’IA assiste la préparation des livrables : synthèses, tableaux, projets de courriers. Chaque acte engageant, visa et contrôle technique reste validé par le professionnel. Les formations insistent sur les sources autorisées et la relecture systématique.',
  },
  {
    q: 'Faut-il savoir coder pour suivre le parcours complet ?',
    a: 'Non pour l’initiation et les usages documentaires. Le module application métier s’appuie sur un prototypage guidé : l’objectif est une première version testée, pas un logiciel industrialisé sans accompagnement.',
  },
  {
    q: 'Peut-on ne suivre que la formation IA maîtrise d’œuvre ?',
    a: 'Oui : le module est accessible à la carte sur la fiche dédiée, après positionnement sur vos pratiques IA et votre exposition aux dossiers MOE/MOEX.',
  },
  {
    q: 'Quelle différence entre ce parcours et la fiche IA maîtrise d’œuvre ?',
    a: `La <a href="${LINKS.formationIaMaitriseOeuvre}">formation IA maîtrise d’œuvre</a> couvre les usages documentaires MOE/MOEX (7 h). Ce parcours ajoute une initiation IA et un module application métier pour centraliser vos suivis.`,
  },
  {
    q: 'Le parcours est-il finançable par mon OPCO ?',
    a: 'Une prise en charge Constructys (BTP) ou Atlas (MOE, BET, économistes) peut être étudiée selon éligibilité et accord du financeur — sans garantie de remboursement.',
  },
];

export const PARCOURS_MOE_COMPARATIF_IA: readonly {
  solution: string;
  fonctionnement: string;
  exemple: string;
}[] = [
  {
    solution: 'IA générative',
    fonctionnement: 'Produit une réponse à partir d’une demande',
    exemple: 'Rédiger un compte rendu',
  },
  {
    solution: 'Assistant IA',
    fonctionnement: 'Exécute une tâche spécialisée selon des instructions',
    exemple: 'Structurer les réserves',
  },
  {
    solution: 'Agent IA',
    fonctionnement: 'Enchaîne des actions dans un processus défini',
    exemple: 'Identifier les réserves en retard et préparer les relances',
  },
  {
    solution: 'Application métier',
    fonctionnement: 'Centralise les données et fonctionnalités dans une interface',
    exemple: 'Gérer les réserves de plusieurs opérations',
  },
];