import {
  SITE_EFFECTIFS,
  SITE_FORMATION_MODALITE_DETAIL,
  SITE_INTER_LIEU,
  SITE_PAYMENT_COPY,
  siteLibelleEffectifCatalogue,
} from '@/lib/site-config';

export * from './types';
export * from './module-niveaux';
export * from './module-programmes';
export * from './tarifs';
export * from './domaines';
export * from './modules';
export * from './parcours-data';
export * from './parcours';
export * from './parcours-module-index';
export * from './metiers';
export * from './mapping-legacy';
export * from './sous-domaines-ia-chantier';

export const CATALOGUE_2027_POSITIONNEMENT = {
  marque: 'Laure Olivié',
  introductionMarque:
    'Laure Olivié accompagne les PME du bâtiment et des travaux publics en Île-de-France dans le développement des compétences de leurs équipes : direction, commercial, conduite de travaux, encadrement et gestion. L’intelligence artificielle est intégrée aux modules lorsque son usage répond au besoin métier.',
  h1: 'Des formations pour les métiers du BTP. Des parcours en Île-de-France.',
  intro:
    'Formez chaque métier de votre PME. Parcours progressifs ou modules ciblés — dont organisation de chantier et prévention avec l’IA (ChatGPT, Claude), en présentiel Île-de-France.',
  ctaParcours: 'Trouver mon parcours',
  ctaEquipe: 'Former mon équipe',
} as const;

export const CATALOGUE_2027_INFOS_PRATIQUES = {
  modalite: SITE_FORMATION_MODALITE_DETAIL,
  interLieu: SITE_INTER_LIEU,
  intraLieu: 'Intra dans les locaux de l’entreprise',
  effectifHabituel: `${SITE_EFFECTIFS.min} à ${SITE_EFFECTIFS.max} participants (${SITE_EFFECTIFS.debutantMin} à ${SITE_EFFECTIFS.debutantMax} pour la formation de 4 h)`,
  effectifNum04: `${SITE_EFFECTIFS.min} à ${SITE_EFFECTIFS.max} participants`,
  effectifIntraMin: `Intra à partir de ${SITE_EFFECTIFS.min} participants (${SITE_EFFECTIFS.debutantMin} pour la formation de 4 h)`,
  delaiMinimum: 'Délai minimum annoncé : 15 jours',
  positionnement: 'Positionnement et évaluation des acquis',
  attestations: 'Attestation de fin de formation et certificat de réalisation',
  financement:
    'Prise en charge OPCO (Atlas, Constructys, OPCO EP) selon éligibilité — une prise en charge peut être étudiée selon votre situation et les critères du financeur.',
  modalitesPaiement: SITE_PAYMENT_COPY.acompteSolde,
  subrogation: SITE_PAYMENT_COPY.subrogationOpco,
  intraTarif:
    `Intra-entreprise : même grille tarifaire qu’en session collective (HT / participant), ${siteLibelleEffectifCatalogue()}`,
  pasCpf: 'Ces formations ne sont pas éligibles au CPF.',
} as const;
