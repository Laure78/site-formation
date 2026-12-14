/**
 * Visibilité publique des parcours métiers catalogue 2027.
 *
 * Publication progressive : seuls les IDs listés dans `PARCOURS_METIERS_PUBLISHED_IDS`
 * sont accessibles (hub `/parcours-metiers`, fiches `/formations/parcours/*`, nav, sitemap).
 * Les autres parcours restent en base ; leurs URLs redirigent vers `/formations`.
 *
 * Tout publier : compléter la liste avec les 7 parcours ou étendre la logique.
 * Puis `npm run llms:sync` et vérifier nav + catalogue.
 */
import type { ParcoursId } from '@/data/catalogue-2027';
import { getParcoursBySlug } from '@/data/catalogue-2027';
import { LINKS } from '@/lib/internal-links';

/** Parcours en ligne (édition progressive — nov. 2026). */
export const PARCOURS_METIERS_PUBLISHED_IDS: readonly ParcoursId[] = [
  // 'conducteur-de-travaux' — masqué (03/12/2026) : ne pas publier ni lier
  'maitre-oeuvre',
  // 'assistant-de-gestion-btp', // assistante travaux — masqué (republier quand prêt)
  // 'referent-ia-btp' — masqué (audit 01/12/2026) : ne pas publier ni lier
] as const;

export function isParcoursMetierPublished(id: ParcoursId | string): boolean {
  return (PARCOURS_METIERS_PUBLISHED_IDS as readonly string[]).includes(id);
}

export function isParcoursMetiers2027Visible(): boolean {
  return PARCOURS_METIERS_PUBLISHED_IDS.length > 0;
}

/** Slug URL `/formations/parcours/[slug]`. */
export function isParcoursMetierSlugPublished(slug: string): boolean {
  const parcours = getParcoursBySlug(slug);
  if (!parcours) return false;
  return isParcoursMetierPublished(parcours.id);
}

function parcoursMetiersPathFromHref(href: string): string {
  return href.replace(/\/$/, '').split('#')[0] || '/';
}

/** Lien hub `/parcours-metiers` ou fiche `/formations/parcours/[slug]`. */
export function isParcoursMetiersRelatedHref(href: string): boolean {
  const path = parcoursMetiersPathFromHref(href);
  if (path === LINKS.parcoursMetiers) return true;
  return path.startsWith(`${LINKS.formations}/parcours/`);
}

/** Hub `/parcours-metiers` et fiches parcours publiées uniquement. */
export function isParcoursMetiersPublicHref(href: string): boolean {
  const path = parcoursMetiersPathFromHref(href);
  if (path === LINKS.parcoursMetiers) return isParcoursMetiers2027Visible();
  const prefix = `${LINKS.formations}/parcours/`;
  if (!path.startsWith(prefix)) return false;
  const slug = path.slice(prefix.length);
  if (!slug || slug.includes('/')) return false;
  return isParcoursMetierSlugPublished(slug);
}

/**
 * Conserve les liens hors parcours métiers.
 * Retire hub / fiches parcours non publiés (publication progressive).
 */
export function filterLinksWhenParcoursMetiersHidden<T extends { href: string }>(
  links: readonly T[],
): T[] {
  return links.filter((l) => {
    if (!isParcoursMetiersRelatedHref(l.href)) return true;
    return isParcoursMetiersPublicHref(l.href);
  });
}