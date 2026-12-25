/**
 * Publication programmée des fiches catalogue — masquage URL, nav, sitemap et listes
 * jusqu'à la date incluse (minuit Europe/Paris).
 *
 * Les helpers « publish » légers (sans `data/formations`) sont dans
 * `lib/formation-catalogue-publish.ts` — à préférer pour le chrome client.
 */
import {
  CATALOGUE_DUREE_BASES_IA_ONLY,
  CATALOGUE_DUREE_SESSION_METIER,
  CATALOGUE_FORMATIONS_TOTAL,
  FORMATIONS,
  CATALOGUE_NIV_RANGE,
  type Formation,
} from '@/data/formations';
import { clampMetaDescription } from '@/lib/meta-description';
import {
  isFormationCataloguePublished,
  isFormationCatalogueRetired,
  NIV03_FORMATION_PATH,
} from '@/lib/formation-catalogue-publish';

export type { FormationCatalogueCode } from '@/lib/formation-catalogue-publish';
export {
  FORMATION_CATALOGUE_PUBLISH_FROM,
  FORMATION_CATALOGUE_RETIRED,
  NIV03_FORMATION_PATH,
  isFormationCataloguePublished,
  isFormationCatalogueRetired,
  isFormationPathPublished,
} from '@/lib/formation-catalogue-publish';

export function getPublishedFormations(at: Date = new Date()): readonly Formation[] {
  return FORMATIONS.filter(
    (f) =>
      !isFormationCatalogueRetired(f.code) && isFormationCataloguePublished(f.code, at),
  );
}

/** Meta description page `/formations` — 25–160 car. (Bing / Google SERP). */
export function getCataloguePageMetaDescription(at: Date = new Date()): string {
  const raw = isFormationCataloguePublished('NIV-03', at)
    ? 'Catalogue des formations IA BTP Qualiopi : devis, appels d’offres, chantier, Claude, applications métier et MOE. Présentiel IDF — Constructys selon éligibilité.'
    : 'Catalogue des formations IA BTP Qualiopi : devis, appels d’offres, Claude, applications métier et MOE. Présentiel IDF — Constructys selon éligibilité.';
  return clampMetaDescription(raw);
}

export function getCatalogueFormationsCount(at: Date = new Date()): number {
  return getPublishedFormations(at).length;
}

export function getCatalogueLabelWithCount(at: Date = new Date()): string {
  return `Catalogue des ${getCatalogueFormationsCount(at)} formations IA BTP`;
}

/** Description pilier — bloc Liens connexes métier. */
export function getCataloguePilierConnexeDescription(at: Date = new Date()): string {
  const count = getCatalogueFormationsCount(at);
  if (count >= 6) {
    return 'Sessions Qualiopi — devis, appels d\'offres, chantier, Claude, applications métier, MOE.';
  }
  if (count >= 5) {
    return 'Cinq sessions Qualiopi — devis, appels d\'offres, chantier, Claude, MOE.';
  }
  return 'Quatre sessions Qualiopi — devis, appels d\'offres, Claude, MOE.';
}

/** Description page catalogue — recherche interne. */
export function getCatalogueSiteSearchDescription(at: Date = new Date()): string {
  const base = `${CATALOGUE_FORMATIONS_TOTAL} formations`;
  if (isFormationCataloguePublished('NIV-03', at)) {
    return `${base} IA BTP Qualiopi — sessions ${CATALOGUE_DUREE_SESSION_METIER} (applications métier 14 h sur 2 jours). Devis, AO, chantier, Claude.`;
  }
  return `${base} IA BTP Qualiopi — sessions catalogue ${CATALOGUE_DUREE_SESSION_METIER} (exception applications métier 14 h sur 2 jours). Devis, AO, Claude, maîtrise d'œuvre.`;
}

/** Description lien catalogue — landings métier (ex. métreur). */
export function getCatalogueSessionsRangeDescription(at: Date = new Date()): string {
  const count = getCatalogueFormationsCount(at);
  return `${count} sessions ${CATALOGUE_NIV_RANGE} — organisme Qualiopi.`;
}

/** Chemin catalogue masqué (IA conduite de travaux) — pour filtrer maillage et FAQ. */
export function isHiddenCatalogueFormationPath(path: string, at: Date = new Date()): boolean {
  return path === NIV03_FORMATION_PATH && !isFormationCataloguePublished('NIV-03', at);
}

/** @deprecated Alias — préférer CATALOGUE_DUREE_BASES_IA_ONLY depuis data/formations si besoin. */
export { CATALOGUE_DUREE_BASES_IA_ONLY };
