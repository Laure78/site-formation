/**
 * Publication catalogue — dates et masquage (module léger, sans `data/formations`).
 * Utilisable depuis le chrome client (Header) sans tirer le graphe tarifs.
 */
import { LINKS } from '@/lib/internal-links';

export type FormationCatalogueCode =
  | 'NIV-01'
  | 'NIV-02'
  | 'NIV-03'
  | 'NIV-04'
  | 'NIV-05'
  | 'NIV-06'
  | 'NIV-07'
  | 'NIV-08'
  | 'NIV-09'
  | 'NIV-10'
  | 'NIV-11'
  | 'NIV-12'
  | 'NIV-13'
  | 'NIV-14';

/** Date de première publication (YYYY-MM-DD, inclusive, fuseau Europe/Paris). */
export const FORMATION_CATALOGUE_PUBLISH_FROM: Partial<
  Record<FormationCatalogueCode, string>
> = {
  'NIV-03': '2026-08-25',
};

export const NIV03_FORMATION_PATH = LINKS.formationConduiteTravauxSuiviChantier;

function calendarDateParis(date: Date): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(date);
}

export function isFormationCataloguePublished(
  code: string,
  at: Date = new Date(),
): boolean {
  const from = FORMATION_CATALOGUE_PUBLISH_FROM[code as FormationCatalogueCode];
  if (!from) return true;
  return calendarDateParis(at) >= from;
}

export function isFormationPathPublished(pathname: string, at: Date = new Date()): boolean {
  if (
    pathname === NIV03_FORMATION_PATH ||
    pathname.startsWith(`${NIV03_FORMATION_PATH}/`)
  ) {
    return isFormationCataloguePublished('NIV-03', at);
  }
  return true;
}

/** Formations retirées du catalogue public (page supprimée, 301 → /formations). */
export const FORMATION_CATALOGUE_RETIRED = new Set<FormationCatalogueCode>([
  'NIV-06',
  'NIV-07',
  'NIV-08',
  'NIV-12',
]);

export function isFormationCatalogueRetired(code: string): boolean {
  return FORMATION_CATALOGUE_RETIRED.has(code as FormationCatalogueCode);
}
