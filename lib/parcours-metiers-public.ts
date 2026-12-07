/**
 * Parcours métiers affichés publiquement (catalogue 2027 — filtrés via `PARCOURS_METIERS_PUBLISHED_IDS`).
 */
import {
  getAllParcoursComputed,
  METIERS_CATALOGUE_2027,
  type MetierCatalogue,
  type ParcoursComputed,
  type ParcoursId,
} from '@/data/catalogue-2027';
import {
  isParcoursMetierPublished,
  isParcoursMetiers2027Visible,
} from '@/lib/parcours-metiers-2027-visibility';

/** Ordre maquette page /parcours-metiers (hors parcours masqués). */
export const PARCOURS_METIERS_PAGE_ORDER: readonly ParcoursId[] = [
  'dirigeant-pme-btp',
  'charge-affaires-btp',
  'conducteur-de-travaux',
  'maitre-oeuvre',
  'amo-btp',
  'assistant-de-gestion-btp',
] as const;

/** Ordre grille accueil (5 cartes). */
export const ACCUEIL_PARCOURS_METIERS_PUBLIC_ORDER: readonly ParcoursId[] = [
  'conducteur-de-travaux',
  'maitre-oeuvre',
  'charge-affaires-btp',
  'assistant-de-gestion-btp',
  'dirigeant-pme-btp',
] as const;

export function getParcoursMetiersPublicsComputed(): ParcoursComputed[] {
  if (!isParcoursMetiers2027Visible()) return [];
  return getAllParcoursComputed().filter((p) => isParcoursMetierPublished(p.id));
}

export function getParcoursMetiersPublicsOrdered(
  order: readonly ParcoursId[] = PARCOURS_METIERS_PAGE_ORDER,
): ParcoursComputed[] {
  const byId = new Map(getParcoursMetiersPublicsComputed().map((p) => [p.id, p]));
  return order.map((id) => byId.get(id)).filter((p): p is ParcoursComputed => p != null);
}

export function getMetiersCataloguePublic(): MetierCatalogue[] {
  return [...METIERS_CATALOGUE_2027];
}
