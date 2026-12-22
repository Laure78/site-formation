import { getFormationByCode } from '@/data/formations';

/** Missions considérées comme confiées : le formateur peut ouvrir le cours lié. */
export const ENTRUSTED_MISSION_STATUSES = [
  'assigned',
  'confirmed',
  'in_progress',
  'completed',
] as const;

export type EntrustedMissionStatus = (typeof ENTRUSTED_MISSION_STATUSES)[number];

export function isEntrustedMissionStatus(status: string | null | undefined): boolean {
  return ENTRUSTED_MISSION_STATUSES.includes(status as EntrustedMissionStatus);
}

/**
 * Slugs LMS possibles pour un programme extranet.
 * Le slug programme, le code catalogue, ou le slug catalogue `NIV-xx`.
 */
export function courseSlugsForProgram(program: {
  slug?: string | null;
  catalogue_code?: string | null;
}): string[] {
  const slugs = new Set<string>();
  const slug = program.slug?.trim();
  if (slug) slugs.add(slug);

  const code = program.catalogue_code?.trim();
  if (code) {
    slugs.add(code);
    const formation = getFormationByCode(code);
    if (formation?.slug) slugs.add(formation.slug);
  }

  return [...slugs];
}

export function programMatchesCourseSlug(
  program: { slug?: string | null; catalogue_code?: string | null },
  courseSlug: string
): boolean {
  return courseSlugsForProgram(program).includes(courseSlug);
}
