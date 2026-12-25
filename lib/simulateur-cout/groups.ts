import type { SimulateurRepartition } from '@/lib/simulateur-cout/types';

/**
 * Répartition équilibrée en groupes respectant min/max pédagogiques.
 * Ne suppose jamais qu’un dernier groupe peut descendre sous le minimum.
 */
export function repartirGroupes(
  participants: number,
  effectifMin: number,
  effectifMax: number,
): SimulateurRepartition {
  const groupes = Math.ceil(participants / effectifMax);
  if (groupes <= 1) {
    const faisable = participants >= effectifMin && participants <= effectifMax;
    return { groupes: 1, tailles: [participants], faisable };
  }

  const base = Math.floor(participants / groupes);
  const reste = participants % groupes;
  const tailles = Array.from({ length: groupes }, (_, index) =>
    index < reste ? base + 1 : base,
  );
  const faisable = tailles.every((taille) => taille >= effectifMin && taille <= effectifMax);
  return { groupes, tailles, faisable };
}

export function nombreGroupesMinimum(participants: number, effectifMax: number): number {
  return Math.ceil(participants / effectifMax);
}
