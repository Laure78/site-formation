/**
 * Associations formateurs IA × catalogue NIV publié — source unique.
 * Intitulés et URLs : résolus via `data/formations` (jamais dupliqués ici).
 */
import type { FormationNiveau } from '@/data/formations';
import type { FormateurId, FormateurProfile, FormateurZoneId } from '@/lib/formateurs/types';

export type { FormateurZoneId };

export const FORMATEUR_ZONE_LABELS: Readonly<Record<FormateurZoneId, string>> = {
  idf: 'Île-de-France',
  lyon: 'Lyon',
  nantes: 'Nantes',
  rennes: 'Rennes',
  bordeaux: 'Bordeaux',
};

/** Les dix formations IA du catalogue public (ordre affichage filtres). */
export const IA_CATALOGUE_FORMATION_CODES = [
  'NIV-01',
  'NIV-02',
  'NIV-03',
  'NIV-04',
  'NIV-05',
  'NIV-11',
  'NIV-09',
  'NIV-10',
  'NIV-13',
  'NIV-14',
] as const;

export type IaCatalogueFormationCode = (typeof IA_CATALOGUE_FORMATION_CODES)[number];

/** Niveaux 1 et 2 uniquement — Laure et Louis. */
export const IA_FORMATION_CODES_NIV_1_2 = [
  'NIV-01',
  'NIV-02',
  'NIV-03',
  'NIV-04',
  'NIV-05',
  'NIV-11',
  'NIV-09',
] as const satisfies readonly IaCatalogueFormationCode[];

/** Catalogue complet niveaux 1 à 3 — Manuel et Christophe. */
export const IA_FORMATION_CODES_NIV_1_2_3 = IA_CATALOGUE_FORMATION_CODES;

/** Ordre neutre — alphabétique par nom de famille (hub /formateurs). */
export const IA_HUB_FORMATEUR_ORDER: readonly FormateurId[] = [
  'christophe-delgery',
  'manuel-gomez',
  'louis-ndam',
  'laure-olivie',
];

export const METIER_HUB_FORMATEUR_ORDER: readonly FormateurId[] = [
  'thomas-garnier',
  'marc-delcourt',
];

const IA_FORMATION_CODES_BY_ID: Readonly<Record<FormateurId, readonly string[] | undefined>> = {
  'laure-olivie': IA_FORMATION_CODES_NIV_1_2,
  'manuel-gomez': IA_FORMATION_CODES_NIV_1_2_3,
  'louis-ndam': IA_FORMATION_CODES_NIV_1_2,
  'christophe-delgery': IA_FORMATION_CODES_NIV_1_2_3,
  'thomas-garnier': undefined,
  'marc-delcourt': undefined,
};

const IA_INTERVENTION_NIVEAUX_BY_ID: Readonly<
  Record<FormateurId, readonly FormationNiveau[] | undefined>
> = {
  'laure-olivie': [1, 2],
  'manuel-gomez': [1, 2, 3],
  'louis-ndam': [1, 2],
  'christophe-delgery': [1, 2, 3],
  'thomas-garnier': undefined,
  'marc-delcourt': undefined,
};

const IA_ZONES_BY_ID: Readonly<Record<FormateurId, readonly FormateurZoneId[] | undefined>> = {
  'laure-olivie': ['idf'],
  'manuel-gomez': ['idf', 'lyon', 'nantes', 'rennes', 'bordeaux'],
  'louis-ndam': ['idf', 'lyon', 'nantes', 'rennes', 'bordeaux'],
  'christophe-delgery': ['idf', 'lyon', 'nantes', 'rennes', 'bordeaux'],
  'thomas-garnier': undefined,
  'marc-delcourt': undefined,
};

export function isIaCatalogueFormationCode(code: string): code is IaCatalogueFormationCode {
  return (IA_CATALOGUE_FORMATION_CODES as readonly string[]).includes(code);
}

export function isIaHubFormateurId(id: FormateurId): boolean {
  return IA_HUB_FORMATEUR_ORDER.includes(id);
}

/** Codes NIV affectés au formateur (explicites sur le profil ou table IA). */
export function getFormateurAssignedFormationCodes(
  formateur: Pick<FormateurProfile, 'id' | 'formationCodes' | 'animatesAllPublished'>,
): readonly string[] {
  if (formateur.formationCodes.length > 0) {
    return formateur.formationCodes;
  }
  const fromIa = IA_FORMATION_CODES_BY_ID[formateur.id];
  if (fromIa) return fromIa;
  if (formateur.animatesAllPublished) {
    return IA_CATALOGUE_FORMATION_CODES;
  }
  return [];
}

export function getFormateurInterventionNiveaux(
  formateur: Pick<FormateurProfile, 'id' | 'interventionNiveaux'>,
): readonly FormationNiveau[] {
  if (formateur.interventionNiveaux && formateur.interventionNiveaux.length > 0) {
    return formateur.interventionNiveaux;
  }
  return IA_INTERVENTION_NIVEAUX_BY_ID[formateur.id] ?? [];
}

export function getFormateurZonesIntervention(
  formateur: Pick<FormateurProfile, 'id' | 'zonesIntervention'>,
): readonly FormateurZoneId[] {
  if (formateur.zonesIntervention && formateur.zonesIntervention.length > 0) {
    return formateur.zonesIntervention;
  }
  return IA_ZONES_BY_ID[formateur.id] ?? [];
}

export function formatFormateurZonesLabel(
  zones: readonly FormateurZoneId[],
): string {
  if (zones.length === 0) return '';
  if (zones.length === 1 && zones[0] === 'idf') {
    return 'Paris et Île-de-France';
  }
  const labels = zones.map((z) => FORMATEUR_ZONE_LABELS[z]);
  if (zones.includes('idf')) {
    const rest = labels.filter((l) => l !== FORMATEUR_ZONE_LABELS.idf);
    return rest.length > 0
      ? `Paris et Île-de-France, ${rest.join(', ')}`
      : FORMATEUR_ZONE_LABELS.idf;
  }
  return labels.join(', ');
}

export type FormateurIaHubFiltreNiveau = 'all' | FormationNiveau;
export type FormateurIaHubFiltreZone = 'all' | FormateurZoneId;
export type FormateurIaHubFiltreFormation = 'all' | IaCatalogueFormationCode;

export type FormateurIaHubFiltres = {
  niveau: FormateurIaHubFiltreNiveau;
  zone: FormateurIaHubFiltreZone;
  formation: FormateurIaHubFiltreFormation;
};

export const FORMATEUR_IA_FILTRE_NIVEAU_OPTIONS: readonly {
  id: FormateurIaHubFiltreNiveau;
  label: string;
}[] = [
  { id: 'all', label: 'Tous les niveaux' },
  { id: 1, label: 'Niveau 1 — Débutant' },
  { id: 2, label: 'Niveau 2 — Avancé' },
  { id: 3, label: 'Niveau 3 — Approfondi' },
];

export const FORMATEUR_IA_FILTRE_ZONE_OPTIONS: readonly {
  id: FormateurIaHubFiltreZone;
  label: string;
}[] = [
  { id: 'all', label: 'Toutes les zones' },
  { id: 'idf', label: 'Île-de-France' },
  { id: 'lyon', label: 'Lyon' },
  { id: 'nantes', label: 'Nantes' },
  { id: 'rennes', label: 'Rennes' },
  { id: 'bordeaux', label: 'Bordeaux' },
];

export function formateurMatchesIaHubFiltres(
  formateur: FormateurProfile,
  filtres: FormateurIaHubFiltres,
): boolean {
  const niveaux = getFormateurInterventionNiveaux(formateur);
  const zones = getFormateurZonesIntervention(formateur);
  const codes = getFormateurAssignedFormationCodes(formateur);

  if (filtres.niveau !== 'all' && !niveaux.includes(filtres.niveau)) {
    return false;
  }
  if (filtres.zone !== 'all' && !zones.includes(filtres.zone)) {
    return false;
  }
  if (filtres.formation !== 'all' && !codes.includes(filtres.formation)) {
    return false;
  }
  return true;
}