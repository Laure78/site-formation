import type { FormateurZoneId } from '@/lib/formateurs/types';
import { LINKS } from '@/lib/internal-links';

export type FormateurZoneLink = {
  id: FormateurZoneId;
  label: string;
  href: string | null;
};

/** Pages locales formation IA — uniquement si route publiée dans LINKS. */
export const FORMATEUR_ZONE_LOCAL_HREFS: Readonly<Record<FormateurZoneId, string | null>> = {
  idf: LINKS.formationIaBtpIleDeFrance,
  lyon: LINKS.formationIaBtpLyon,
  nantes: LINKS.formationIaBtpNantes,
  rennes: LINKS.formationIaBtpRennes,
  bordeaux: LINKS.formationIaBtpBordeaux,
};

export function getFormateurZoneLinks(
  zoneIds: readonly FormateurZoneId[],
  zoneLabels: Readonly<Record<FormateurZoneId, string>>,
): FormateurZoneLink[] {
  return zoneIds.map((id) => ({
    id,
    label: zoneLabels[id] ?? id,
    href: FORMATEUR_ZONE_LOCAL_HREFS[id] ?? null,
  }));
}