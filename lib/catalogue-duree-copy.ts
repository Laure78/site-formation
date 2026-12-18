/**
 * Libellés durée catalogue — source unique `data/formations.ts`.
 * À utiliser à la place de « 4 h » / « 7 h » en dur hors contexte NIV-01 explicite.
 */
import {
  CATALOGUE_DUREE_BASES_IA_ONLY,
  CATALOGUE_DUREE_NIV09,
  CATALOGUE_DUREE_NIV10,
  CATALOGUE_DUREE_NIV13,
  CATALOGUE_DUREE_SESSION_METIER,
  CATALOGUE_DUREE_STANDARD,
  CATALOGUE_FORMATIONS_TOTAL,
  FORMATION_NIV01,
  getFormationByCode,
  libelleDureeFormation,
  type FormationCode,
} from '@/data/formations';

export {
  CATALOGUE_DUREE_BASES_IA_ONLY,
  CATALOGUE_DUREE_NIV09,
  CATALOGUE_DUREE_NIV10,
  CATALOGUE_DUREE_NIV13,
  CATALOGUE_DUREE_SESSION_METIER,
  CATALOGUE_DUREE_STANDARD,
  CATALOGUE_FORMATIONS_TOTAL,
};

export function dureeCatalogueNiv01(): string {
  return libelleDureeFormation(FORMATION_NIV01);
}

export function dureeCatalogueParCode(code: FormationCode): string {
  return getFormationByCode(code)!.duree;
}

/** Phrase FAQ / blog — durées du catalogue sans valeurs codées en dur. */
export function faqDureesCatalogueSentence(): string {
  return `Les formations du catalogue IA BTP durent ${CATALOGUE_DUREE_STANDARD} au niveau 1, ${CATALOGUE_DUREE_SESSION_METIER} au niveau 2 · avancé, et ${CATALOGUE_DUREE_NIV10} sur 2 jours au niveau 3 · approfondi (agents IA autonomes Make : ${CATALOGUE_DUREE_NIV13}). Format intra (dans vos locaux) ou en session collective, exclusivement en présentiel en Île-de-France.`;
}

export function phraseSessionCatalogueMetierQualiopi(): string {
  return `Session catalogue ${CATALOGUE_DUREE_SESSION_METIER}, organisme certifié Qualiopi`;
}

export function phraseSessionCataloguePresentielIdf(): string {
  return `Session catalogue ${CATALOGUE_DUREE_SESSION_METIER}, en présentiel uniquement, en Île-de-France uniquement`;
}

/** Résumé grille durées — pages géo, encarts catalogue. */
export function libelleGrilleDureesCatalogue(): string {
  return `${CATALOGUE_DUREE_STANDARD} (niveau 1), ${CATALOGUE_DUREE_SESSION_METIER} (niveau 2) ou ${CATALOGUE_DUREE_NIV10} sur 2 jours (niveau 3)`;
}
