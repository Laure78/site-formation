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
  intitule: 'Formateur IA BTP & Management de projet',
  parcours: LOUIS_PARCOURS_COURT,
  specialites: [
    'Pilotage de projets et reporting',
    'IA générative et analyse de données',
    'IA et appels d’offres BTP',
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
      periode: 'Depuis 09/2026',
      titre: 'Formateur — CNFPT (Île-de-France)',
      detail:
        'Management de projet et IA pour les agents territoriaux : conception de modules, ateliers sur cas réels et sessions programmées en février et mars 2027.',
    },
    {
      periode: 'Depuis 08/2021',
      titre: 'Responsable reporting — Société des Grands Projets',
      detail:
        'Grand Paris Express (lignes 15 Est et 15 Ouest) : pilotage de la performance, suivi des coûts et délais, coordination multi-acteurs.',
    },
    {
      periode: '2018 – 2021',
      titre: 'Enseignant / formateur — GRETA des Yvelines',
      detail: 'Formation continue d’adultes, transmission des compétences et évaluation des acquis.',
    },
    {
      periode: '2013 – 2016',
      titre: 'Ingénieur projets et risques — EDF (Centre d’ingénierie thermique)',
      detail:
        'Évaluation des risques techniques, ingénierie et audits d’entreprises de travaux.',
    },
  ] satisfies readonly FormateurExperienceStep[],
  formationsProfessionnelles: [
    'Master 2 Management et administration des entreprises — IAE Nice (2017)',
    'Master 2 Maintenance et maîtrise des risques industriels — Université Paris-Est Créteil (2015)',
    'Claude Academy — Anthropic (2 badges)',
    'Certification LearningShelter — RS6110 (No-code & automation)',
    'Préparation PMP',
  ],
  modalite:
    'Formations en présentiel — Paris et Île-de-France, Lyon, Nantes, Rennes et Bordeaux, selon les programmes et disponibilités (base : Yvelines, 78).',
  portrait: photoPortrait(PHOTOS.formateurLouisNdam),
  status: 'confirmed',
  publie: true,
  affichageHub: 'actif',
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
  /** Nom public complet — validation Laure + formateur avant prod. */
  nom: 'Delgery',
  intitule: 'Formateur IA BTP, automatisation et agents IA',
  parcours:
    'Ingénieur diplômé (ESM2 / Centrale Méditerranée), titulaire d’un master supply chain et systèmes d’information, et ancien ingénieur principal logistique, il accompagne les équipes du BTP dans l’intégration de l’IA à leurs processus : dossiers marchés, conformité documentaire, suivi de chantier et automatisation. Formé à l’automatisation et aux agents IA (Millenium, 120 h), il anime les formations IA BTP du catalogue (niveaux 1 à 3) en présentiel selon les zones et disponibilités.',
  specialites: [
    'Appels d’offres et conformité documentaire',
    'IA et logistique chantier',
    'Automatisation et agents IA',
    'Formation et accompagnement des équipes',
  ],
  domaineIds: ['numerique-ia', 'commercial', 'travaux'],
  formationCodes: [...IA_FORMATION_CODES_NIV_1_2_3],
  interventionNiveaux: [1, 2, 3],
  zonesIntervention: ['idf', 'lyon', 'nantes', 'rennes', 'bordeaux'],
  formationsHubLabel: 'Formations IA BTP animées',
  experiences: [
    {
      periode: '2026',
      titre: 'Neoaxess — Tunnel de Fehmarn',
      detail: 'Formation des équipes de sécurité à l’hyperviseur Gemos.',
    },
    {
      periode: '2013–2015 et 2024–2025',
      titre: 'Neoaxess',
      detail:
        'Formation aux solutions WISE et Visioaxess auprès d’opérateurs et d’agents de sécurité (périodes distinctes).',
    },
    {
      periode: '2021–2023',
      titre: 'Once For All / Attestation Légale',
      detail:
        'Formation à la plateforme Sywa et conformité documentaire des fournisseurs et sous-traitants.',
    },
    {
      periode: '2016–2021',
      titre: 'Logisur, Groupe Louange',
      detail:
        'Responsabilité produit et accompagnement des équipes logistiques et d’encadrement de chantier (LSoft et application mobile).',
    },
    {
      periode: '2010–2013',
      titre: 'Vinci Construction — BATEG',
      detail: 'Ingénieur principal logistique sur grands projets BTP.',
    },
    {
      periode: '2010',
      titre: 'Bouygues Bâtiment Île-de-France',
      detail: 'Expérience professionnelle documentée dans le secteur de la construction.',
    },
  ] satisfies readonly FormateurExperienceStep[],
  formationsProfessionnelles: [
    'Ingénieur — ESM2 / Centrale Méditerranée (1999)',
    'Master supply chain et systèmes d’information',
    'Formation de formateurs — Unow (2019)',
    'Coach professionnel — MHD Formation (2020)',
    'Gestion des conflits — ISFORM (2021)',
    'Automatisation et agents IA — Millenium (2026, 120 h)',
  ],
  modalite:
    'Formations en présentiel — Île-de-France (inter et intra) ; intra sur demande à Bordeaux, Lyon, Nantes et Rennes, selon les programmes et disponibilités.',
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
  MARC_DELCOURT,
  CHRISTOPHE_DELGERY,
];