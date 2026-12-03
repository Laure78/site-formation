/**
 * Regroupe les références catalogue NIV affectées à un formateur par niveau pédagogique.
 */
import type { FormationNiveau } from '@/data/formations';
import { getFormationByCode } from '@/data/formations';
import { getFormateurFormationLinks, type FormateurProfile } from '@/lib/formateurs';
import { getFormationCatalogueByRef } from '@/lib/formations-catalogue-display';
import { getFormateurInterventionNiveaux } from '@/lib/formateurs/ia-formateurs-config';

export function getFormateurCatalogueRefsByNiveau(
  formateur: FormateurProfile,
  at: Date = new Date(),
): Record<FormationNiveau, string[]> {
  const links = getFormateurFormationLinks(formateur, at);
  const byNiveau: Record<FormationNiveau, string[]> = { 1: [], 2: [], 3: [] };
  for (const link of links) {
    const formation = getFormationByCode(link.code);
    if (!formation) continue;
    if (!getFormationCatalogueByRef(link.code)) continue;
    byNiveau[formation.niveau].push(link.code);
  }
  return byNiveau;
}

/** Niveaux catalogue à afficher sur la fiche (selon affectation formateur). */
export function getFormateurDisplayNiveaux(formateur: FormateurProfile): FormationNiveau[] {
  const assigned = getFormateurInterventionNiveaux(formateur);
  if (assigned.length > 0) {
    return [...assigned].sort((a, b) => a - b) as FormationNiveau[];
  }
  return [1, 2, 3];
}