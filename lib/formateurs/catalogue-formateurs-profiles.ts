/**
 * Intervenants catalogue parcours métiers 2027 + formateurs IA hub.
 * Biographies et codes module : source unique pour la page /formateurs.
 */
import type { ModuleCode } from '@/data/catalogue-2027';
import {
  IA_FORMATION_CODES_NIV_1_2,
  IA_FORMATION_CODES_NIV_1_2_3,
} from '@/lib/formateurs/ia-formateurs-config';
import { LOUIS_PARCOURS_COURT } from '@/lib/formateurs/louis-ndam/louis-ndam-content';
import type { FormateurExperienceStep, FormateurPortrait, FormateurProfile } from '@/lib/formateurs/types';
import { PHOTOS } from '@/lib/photos';

function moduleCodes(codes: ModuleCode[]): readonly ModuleCode[] {
  return codes;
}

function photoPortrait(
  photo: {
    src: string;
    alt: string;
    width: number;
    height: number;
    objectPosition?: string;
    objectScale?: number;
  },
): FormateurPortrait {
  return {
    kind: 'photo',
    src: photo.src,
    alt: photo.alt,
    width: photo.width,
    height: photo.height,
    objectPosition: photo.objectPosition,
    objectScale: photo.objectScale,
  };
}

const MANUEL_GOMEZ: FormateurProfile = {
  id: 'manuel-gomez',
  slug: 'manuel-g',
  prenom: 'Manuel',
  nom: 'G.',
  intitule: 'Formateur en intelligence artificielle appliquée au BTP',
  parcours:
    'Dirigeant d’entreprise de travaux publics et ancien conducteur de travaux chez Eiffage, Manuel G. met son expérience terrain au service des formations IA du catalogue OFC, du niveau débutant au niveau approfondi.',
  specialites: [
    'IA appliquée au BTP',
    'Appels d’offres',
    'Conduite de travaux',
    'Assistants et agents IA',
    'Automatisation',
  ],
  domaineIds: ['numerique-ia', 'commercial', 'travaux', 'direction'],
  formationCodes: [...IA_FORMATION_CODES_NIV_1_2_3],
  interventionNiveaux: [1, 2, 3],
  zonesIntervention: ['idf', 'lyon', 'nantes', 'rennes', 'bordeaux'],
  formationsHubLabel: 'Formations IA BTP animées',
  modalite:
    'Formations en présentiel — Paris et Île-de-France, Lyon, Nantes, Rennes et Bordeaux, selon les programmes et disponibilités.',
  portrait: photoPortrait(PHOTOS.formateurManuelGomez),
  status: 'confirmed',
  publie: true,
};

const LOUIS_NDAM: FormateurProfile = {
  id: 'louis-ndam',
  slug: 'louis-n',
  prenom: 'Louis',
  nom: 'N.',
  intitule: 'Formateur en intelligence artificielle et management de projet',
  parcours: LOUIS_PARCOURS_COURT,
  specialites: [
    'Pilotage de projets et reporting',
    'IA générative et analyse de données',
    'Maîtrise d’ouvrage et ingénierie',
    'Management des risques',
    'Formation professionnelle',
  ],
  domaineIds: ['numerique-ia', 'commercial', 'travaux'],
  formationCodes: [...IA_FORMATION_CODES_NIV_1_2],
  interventionNiveaux: [1, 2],
  zonesIntervention: ['idf', 'lyon', 'nantes', 'rennes', 'bordeaux'],
  formationsHubLabel: 'Formations IA BTP animées',
  experiences: [
    {
      periode: 'Depuis 08/2021',
      titre: 'Responsable reporting — Société des Grands Projets',
      detail:
        'Grand Paris Express (lignes 15 Est et 15 Ouest) : outils d’analyse, pilotage coûts et délais, coordination d’acteurs multiples.',
    },
    {
      periode: 'Depuis 09/2026',
      titre: 'Formateur — CNFPT (Île-de-France)',
      detail:
        'Formations management de projet et IA pour les agents territoriaux, ateliers sur cas réels et protection des données.',
    },
    {
      periode: '2018 – 2021',
      titre: 'Enseignant / formateur — GRETA des Yvelines',
      detail: 'Formation d’adultes et de jeunes publics, adaptation pédagogique et évaluation des acquis.',
    },
    {
      periode: '2013 – 2016',
      titre: 'Ingénieur projets et risques — EDF (Centre d’ingénierie thermique)',
      detail:
        'Analyse de systèmes complexes, évaluation des risques techniques et organisationnels, études d’aide à la décision.',
    },
  ] satisfies readonly FormateurExperienceStep[],
  formationsProfessionnelles: [
    'Master 2 Management et administration des entreprises — IAE Nice (2017)',
    'Master 2 Maintenance et maîtrise des risques industriels — Université Paris-Est Créteil (2015)',
  ],
  modalite:
    'Formations en présentiel — Paris et Île-de-France, Lyon, Nantes, Rennes et Bordeaux, selon les programmes et disponibilités (base : Yvelines, 78).',
  portrait: photoPortrait(PHOTOS.formateurLouisNdam),
  status: 'confirmed',
  publie: true,
  affichageHub: 'actif',
};

const THOMAS_GARNIER: FormateurProfile = {
  id: 'thomas-garnier',
  slug: 'thomas-g',
  prenom: 'Thomas',
  nom: 'G.',
  intitule: 'Ancien chargé d’affaires BTP',
  parcours:
    'Issu de la gestion d’affaires, Thomas intervient sur la préparation des offres et la structuration des réponses commerciales. Il privilégie des exercices fondés sur les devis et les dossiers de consultation.',
  specialites: ['Devis et chiffrage', 'Mémoires techniques', 'Offres commerciales'],
  domaineIds: ['commercial'],
  formationCodes: [],
  moduleCodes: moduleCodes(['COM-01', 'COM-04']),
  experiences: [
    {
      periode: '12 ans',
      titre: 'Chargé d’affaires — entreprises du bâtiment',
      detail: 'Analyse DCE, chiffrage, rédaction de mémoires techniques et suivi client.',
    },
    {
      titre: 'Réponses aux appels d’offres',
      detail: 'Structuration des dossiers commerciaux et contrôle des pièces obligatoires.',
    },
  ] satisfies readonly FormateurExperienceStep[],
  formationsProfessionnelles: [
    'Formation chargé d’affaires BTP',
    'Modules marchés publics et analyse de DCE',
  ],
  portrait: photoPortrait(PHOTOS.formateurThomasGarnier),
  zonesIntervention: ['idf'],
  status: 'confirmed',
  publie: true,
};

const MARC_DELCOURT: FormateurProfile = {
  id: 'marc-delcourt',
  slug: 'marc-d',
  prenom: 'Marc',
  nom: 'D.',
  intitule: 'Ancien dirigeant d’entreprise de travaux publics',
  parcours:
    'Issu de la direction d’entreprise, Marc intervient sur les décisions de gestion quotidiennes. Il propose une approche concrète du calcul des prix et de l’anticipation des besoins de trésorerie.',
  specialites: ['Gestion de PME', 'Prix de revient', 'Trésorerie'],
  domaineIds: ['direction'],
  formationCodes: [],
  moduleCodes: moduleCodes(['DIR-01', 'DIR-03']),
  experiences: [
    {
      periode: '15 ans',
      titre: 'Dirigeant — entreprise de travaux publics',
      detail: 'Pilotage commercial, organisation des équipes et suivi financier.',
    },
    {
      titre: 'Pilotage des marges et de la trésorerie',
      detail: 'Arbitrages de prix, plan de trésorerie et relations avec les financeurs.',
    },
  ] satisfies readonly FormateurExperienceStep[],
  formationsProfessionnelles: [
    'Formation à la direction d’entreprise BTP',
    'Modules gestion financière et pilotage PME',
  ],
  portrait: photoPortrait(PHOTOS.formateurMarcDelcourt),
  zonesIntervention: ['idf'],
  status: 'confirmed',
  publie: true,
};

const CHRISTOPHE_DELGERY: FormateurProfile = {
  id: 'christophe-delgery',
  slug: 'christophe-d',
  prenom: 'Christophe',
  nom: 'D.',
  intitule: 'Ingénieur BTP — logistique, conformité et intelligence artificielle',
  parcours:
    'Ingénieur (Centrale Méditerranée) et titulaire d’un master supply chain et systèmes d’information, il aide les professionnels du BTP à intégrer l’intelligence artificielle de façon concrète et fiable sur le terrain. Coach certifié (RNCP), formé à l’automatisation et à l’IA (Académie Millenium / Theyo), créateur de contenus assistés par IA et concepteur de sites web via l’IA, il partage des méthodes pragmatiques et vérifiables pour gagner en efficacité sur les dossiers BTP (appels d’offres, conformité, CCTP, suivi de chantier).',
  specialites: [
    'Appels d’offres et conformité fournisseurs',
    'Intégration de l’IA sur le terrain BTP',
    'CCTP et suivi de chantier',
    'Logistique et supply chain chantier',
    'Automatisation et méthodes vérifiables',
  ],
  domaineIds: ['numerique-ia', 'commercial', 'travaux'],
  formationCodes: [...IA_FORMATION_CODES_NIV_1_2_3],
  interventionNiveaux: [1, 2, 3],
  zonesIntervention: ['idf', 'lyon', 'nantes', 'rennes', 'bordeaux'],
  formationsHubLabel: 'Formations IA BTP animées',
  experiences: [
    {
      titre: 'Manager logistique — Vinci Construction et Bouygues Bâtiment',
      detail:
        'Équipes jusqu’à 80 personnes, budgets jusqu’à 25 M€ au sein de grands projets.',
    },
    {
      titre: 'Product manager et référent appels d’offres complexes — Logisur (Groupe Louange)',
      detail: 'Accompagnement de l’écosystème BTP sur les dossiers commerciaux complexes.',
    },
    {
      titre: 'Conformité fournisseurs — Attestation Légale (Once For All)',
      detail: 'Référent sur la conformité et le contrôle des pièces fournisseurs.',
    },
    {
      titre: 'Solutions sécurité, hypervision et automatisation — Neoaxess',
      detail: 'Product management sur des solutions de sécurité et d’automatisation.',
    },
  ] satisfies readonly FormateurExperienceStep[],
  formationsProfessionnelles: [
    'Ingénieur — Centrale Méditerranée',
    'Master supply chain et systèmes d’information',
    'Coach certifié (RNCP)',
    'Automatisation et IA — Académie Millenium / Theyo',
  ],
  modalite:
    'Formations en présentiel — Paris et Île-de-France, Lyon, Nantes, Rennes et Bordeaux, selon les programmes et disponibilités.',
  portrait: photoPortrait(PHOTOS.formateurChristopheDelgery),
  status: 'confirmed',
  publie: true,
};

/**
 * Hub /formateurs — intervenants catalogue parcours métiers 2027 + formateurs IA.
 * `publie: false` ou `affichageHub: 'a-confirmer'` masque un profil sur /formateurs en production.
 */
export const CATALOGUE_FORMATEURS: readonly FormateurProfile[] = [
  MANUEL_GOMEZ,
  LOUIS_NDAM,
  THOMAS_GARNIER,
  MARC_DELCOURT,
  CHRISTOPHE_DELGERY,
];