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

export const PARCOURS_MOE_HERO_EYEBROW = 'Parcours métier — Niveaux 2 et 3';

export const PARCOURS_MOE_HERO_LEAD =
  'Maîtrisez l’intelligence artificielle dans vos missions MOE et MOEX, automatisez vos processus avec des agents IA et développez vos propres applications métier sans coder manuellement.';

export const PARCOURS_MOE_JOURS_FORMATION = 5;

export function buildParcoursMoeEnBref(p: ParcoursComputed): string {
  const duree = libelleDureeParcoursHeures(p.dureeHeures);
  const prix = formatNumberFr(p.prixInterHt);
  return (
    `Le parcours Formation IA maîtrise d’œuvre de Laure Olivié comprend trois formations de niveaux avancé et approfondi, pour une durée totale de ${duree} réparties sur ${PARCOURS_MOE_JOURS_FORMATION} jours. ` +
    `Il s’adresse aux maîtres d’œuvre, MOEX, architectes, économistes de la construction, bureaux d’études et responsables OPC. ` +
    `Les participants apprennent à exploiter l’IA pour leurs missions documentaires, à construire des agents IA et à développer des prototypes d’applications métier sans coder manuellement. ` +
    `Le tarif inter-entreprises est de ${prix} € HT par participant. ` +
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

export const PARCOURS_MOE_AGENTS: readonly {
  titre: string;
  points: readonly string[];
}[] = [
  {
    titre: 'Agent IA de suivi des actions de chantier',
    points: [
      'Exploite les comptes rendus validés',
      'Extrait les actions, responsables et échéances',
      'Actualise le tableau de suivi',
      'Prépare les relances',
    ],
  },
  {
    titre: 'Agent IA de suivi des visas',
    points: [
      'Identifie les documents reçus',
      'Classe par entreprise, lot et indice',
      'Actualise le registre documentaire',
      'Détecte les échéances dépassées',
    ],
  },
  {
    titre: 'Agent IA de suivi des réserves',
    points: [
      'Centralise les réserves',
      'Identifie celles non levées',
      'Prépare les relances aux entreprises',
      'Génère un projet de synthèse',
    ],
  },
  {
    titre: 'Agent IA de contrôle documentaire des DOE',
    points: [
      'Compare les pièces reçues aux documents attendus',
      'Identifie les documents manquants',
      'Prépare les demandes de compléments',
    ],
  },
  {
    titre: 'Agent IA de reporting maître d’ouvrage',
    points: [
      'Consolide les données de suivi',
      'Identifie les écarts',
      'Prépare les rapports périodiques',
    ],
  },
  {
    titre: 'Agent IA de suivi des travaux modificatifs',
    points: [
      'Centralise les demandes',
      'Classe les pièces justificatives',
      'Identifie les informations manquantes',
      'Prépare les tableaux de suivi',
    ],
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
    title: 'Formation 1 : IA et maîtrise d’œuvre',
    niveau: 'Niveau 2 — Avancé · 7 h · 310 € HT / participant',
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
    title: 'Formation 2 : construire ses agents IA pour le BTP',
    niveau: 'Niveau 3 — Approfondi · 14 h · 620 € HT / participant',
    href: LINKS.formationAgentsIaAutonomesBtp,
    competences: [
      'Identifier un processus métier automatisable',
      'Définir les déclencheurs, sources et actions',
      'Connecter les outils compatibles',
      'Construire un prototype d’agent IA',
      'Tester les différents scénarios',
      'Paramétrer les validations humaines',
      'Suivre les erreurs et coûts d’exécution',
    ],
    livrable:
      'Prototype d’agent IA testé, fiche de mission, grille de tests et plan de supervision.',
  },
  {
    title: 'Formation 3 : créer ses applications métier avec l’IA',
    niveau: 'Niveau 3 — Approfondi · 14 h · 620 € HT / participant',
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
    a: 'Non pour les usages documentaires (formation 1). Les modules agents et applications s’appuient sur des outils de prototypage guidés : l’objectif est un prototype testé, pas un logiciel industrialisé sans accompagnement.',
  },
  {
    q: 'Peut-on ne suivre que la formation IA maîtrise d’œuvre ?',
    a: 'Oui : le module est accessible à la carte sur la fiche dédiée, après positionnement sur vos pratiques IA et votre exposition aux dossiers MOE/MOEX.',
  },
  {
    q: 'Quelle différence entre ce parcours et la fiche IA maîtrise d’œuvre ?',
    a: 'La fiche couvre les usages documentaires MOE/MOEX (7 h). Ce parcours enchaîne cette formation avec la création d’agents IA et d’une application métier pour automatiser et centraliser vos processus.',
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