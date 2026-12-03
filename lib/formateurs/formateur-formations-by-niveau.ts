import type { FormationNiveau } from '@/data/formations';
import { getFormationByCode } from '@/data/formations';
import { formationNiveauOfficielLabel } from '@/lib/formation-niveaux-officiels';
import { getFormateurAnimatedFormationLinks } from '@/lib/formateurs/formateur-animated-formations';
import type { FormateurAnimatedFormationLink } from '@/lib/formateurs/formateur-animated-formations';
import { getFormateurAssignedFormationCodes } from '@/lib/formateurs/ia-formateurs-config';
import type { FormateurProfile } from '@/lib/formateurs/types';

export type FormateurFormationsByNiveauGroup = {
  niveau: FormationNiveau;
  label: string;
  links: readonly FormateurAnimatedFormationLink[];
};

/** Regroupe les formations animées par niveau catalogue — ordre 1, 2, 3. */
export function getFormateurFormationsGroupedByNiveau(
  formateur: FormateurProfile,
  at: Date = new Date(),
): readonly FormateurFormationsByNiveauGroup[] {
  const allLinks = getFormateurAnimatedFormationLinks(formateur, at);
  const byCode = new Map(allLinks.map((l) => [l.key, l]));
  const assigned = getFormateurAssignedFormationCodes(formateur);

  const groups: FormateurFormationsByNiveauGroup[] = [];
  for (const niveau of [1, 2, 3] as const) {
    const codesForNiveau = assigned.filter((code) => {
      const formation = getFormationByCode(code);
      return formation?.niveau === niveau;
    });
    const links = codesForNiveau
      .map((code) => byCode.get(code))
      .filter((l): l is FormateurAnimatedFormationLink => Boolean(l));
    if (links.length === 0) continue;
    groups.push({
      niveau,
      label: formationNiveauOfficielLabel(niveau),
      links,
    });
  }
  return groups;
}