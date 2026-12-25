/**
 * Parsing durées et livrables — modules programme catalogue (affichage + audit).
 */
import type { CatalogueProgramModule, CatalogueProgramModuleSection } from '@/lib/catalogue-formation-page-content';

const LIVRABLE_POINT = /^Livrable\s*:\s*(.+)$/iu;

export function parseDurationFromModuleTitle(title: string): string | null {
  const paren = title.match(/\(([^)]+)\)\s*$/);
  if (paren) return paren[1].trim();
  const emDash = title.match(/[—–-]\s*([^—–-]+)$/);
  return emDash ? emDash[1].trim() : null;
}

/** Convertit « 45 min », « 1 h 10 », « 60 min », « 90 min » en minutes (null si non parseable). */
export function parseDurationToMinutes(raw: string): number | null {
  const s = raw.trim().toLowerCase();
  const hMin = s.match(/^(\d+)\s*h(?:\s*(\d+))?/);
  if (hMin) {
    const h = Number(hMin[1]);
    const m = hMin[2] ? Number(hMin[2]) : 0;
    return h * 60 + m;
  }
  const minOnly = s.match(/^(\d+)\s*min/);
  if (minOnly) return Number(minOnly[1]);
  return null;
}

export function formatDurationMinutesLabel(raw: string): string {
  const minutes = parseDurationToMinutes(raw);
  if (minutes != null) return `Durée : ${minutes} minutes`;
  if (raw.trim()) return `Durée : ${raw.trim()}`;
  return '';
}

export function stripModuleHeading(title: string): string {
  const withoutParen = title.replace(/\s*\([^)]+\)\s*$/, '').trim();
  const withoutMeta = withoutParen.replace(/[—–-]\s*[^—–-]+$/, '').trim();
  return (
    withoutMeta
      .replace(/^MODULE\s+\d+\s*[—–-]\s*/i, '')
      .replace(/^Module\s+\d+\s*[—–-]\s*/i, '')
      .trim() || withoutParen
  );
}

export function splitModulePoints(points: readonly string[]): {
  body: string[];
  livrable?: string;
} {
  const body: string[] = [];
  let livrable: string | undefined;
  for (const p of points) {
    const m = p.match(LIVRABLE_POINT);
    if (m) livrable = m[1].trim();
    else body.push(p);
  }
  return { body, livrable };
}

export type ProgrammeModuleCard = {
  numero: string;
  /** Eyebrow (MODULE 1, ACCUEIL…) — peut être vide. */
  label: string;
  titre: string;
  dureeRaw: string;
  dureeLabel: string;
  points: string[];
  sections?: CatalogueProgramModuleSection[];
  competence?: string;
  practice?: string;
  livrable?: string;
};

export function isTeachingModuleTitle(title: string): boolean {
  return /^MODULE\s+\d/i.test(title) || /^Module\s+\d/i.test(title);
}

/** Ouverture de session (émargement / positionnement) — exclu des cartes programme. */
export function isAccueilProgrammeModule(
  mod: Pick<CatalogueProgramModule, 'title' | 'label'>,
): boolean {
  const label = (mod.label ?? '').trim();
  const title = stripModuleHeading(mod.title);
  if (/^ACCUEIL$/i.test(label)) return true;
  if (/^accueil\b/i.test(title)) return true;
  if (/ACCUEIL\s*[—–-]/i.test(label) || /ACCUEIL\s*[—–-]/i.test(mod.title)) return true;
  return false;
}

/** Clôture / bilan de session — exclu des cartes programme. */
export function isClotureProgrammeModule(
  mod: Pick<CatalogueProgramModule, 'title' | 'label'>,
): boolean {
  const label = (mod.label ?? '').trim();
  const title = stripModuleHeading(mod.title);
  if (/^CL[OÔ]TURE$/i.test(label)) return true;
  if (
    /\bBILAN\b/i.test(label) &&
    !/^MODULE/i.test(label) &&
    !/^J\d\s*·\s*E/i.test(label) &&
    !/^J\d\s*·\s*M/i.test(label)
  ) {
    return true;
  }
  if (/^Bilan,\s*plan d['’]action/i.test(title)) return true;
  if (/^Bilan du jour\b/i.test(title)) return true;
  if (/CL[OÔ]TURE\s*[—–-]/i.test(label) || /CL[OÔ]TURE\s*[—–-]/i.test(mod.title)) return true;
  return false;
}

function isMetaSessionProgrammeModule(
  mod: Pick<CatalogueProgramModule, 'title' | 'label'>,
): boolean {
  return isAccueilProgrammeModule(mod) || isClotureProgrammeModule(mod);
}

/**
 * Livrables déjà saisis dans les modules pédagogiques.
 * Exclut l’accueil et la clôture (auto-positionnement, questionnaire).
 */
export function livrablesFormationDepuisModules(
  modules: readonly CatalogueProgramModule[],
): string[] {
  const items: string[] = [];
  const seen = new Set<string>();
  for (const mod of modules) {
    if (isMetaSessionProgrammeModule(mod)) continue;
    const fromSections = mod.sections
      ? splitModulePoints(mod.sections.flatMap((section) => [...section.points])).livrable
      : undefined;
    const livrable =
      mod.deliverable?.trim() ||
      splitModulePoints(mod.points).livrable ||
      fromSections;
    if (!livrable || seen.has(livrable)) continue;
    seen.add(livrable);
    items.push(livrable);
  }
  return items;
}

export function getTeachingModules(modules: readonly CatalogueProgramModule[]): CatalogueProgramModule[] {
  const withoutMeta = modules.filter((m) => !isMetaSessionProgrammeModule(m));
  const teaching = withoutMeta.filter(
    (m) => isTeachingModuleTitle(m.title) || isTeachingModuleTitle(m.label ?? ''),
  );
  return teaching.length > 0 ? teaching : [...withoutMeta];
}

/**
 * Cartes programme — toutes les séquences fournies, accueil et clôture inclus.
 * Titre = titre réel ; durée depuis `duration` ou le titre.
 */
export function buildProgrammeModuleCards(
  modules: readonly CatalogueProgramModule[],
  fixedLabels?: readonly string[],
  maxPointsPerModule?: number,
): ProgrammeModuleCard[] {
  const source = modules.length > 0 ? modules : [];
  const count = fixedLabels?.length ? Math.max(fixedLabels.length, source.length) : source.length;

  return Array.from({ length: count }, (_, index) => {
    const mod = source[index];
    const dureeRaw = mod
      ? (mod.duration?.trim() || parseDurationFromModuleTitle(mod.title) || '')
      : '';
    const { body, livrable: livrableFromPoints } = mod
      ? splitModulePoints(mod.points)
      : { body: [] as string[] };
    const titre =
      fixedLabels?.[index] ?? (mod ? stripModuleHeading(mod.title) : `Module ${index + 1}`);
    const pointsFromSections =
      mod?.sections?.flatMap((s) => (s.title ? [s.title, ...s.points] : [...s.points])) ?? null;
    const rawPoints = pointsFromSections ?? body;
    const points =
      mod && maxPointsPerModule != null && maxPointsPerModule > 0
        ? rawPoints.slice(0, maxPointsPerModule)
        : rawPoints;
    const label =
      mod?.label?.trim() ||
      (isTeachingModuleTitle(mod?.title ?? '') ? `MODULE ${String(index + 1).padStart(2, '0')}` : '');

    return {
      numero: String(index + 1).padStart(2, '0'),
      label,
      titre,
      dureeRaw,
      dureeLabel: formatDurationMinutesLabel(dureeRaw),
      points,
      sections: mod?.sections && !maxPointsPerModule ? [...mod.sections] : undefined,
      competence: mod?.competence,
      practice: mod?.practice,
      livrable: mod?.deliverable ?? livrableFromPoints,
    };
  }).filter((card) => card.titre.trim().length > 0);
}

/** Somme des durées déclarées dans les modules (minutes). */
export function sumProgrammeModulesMinutes(modules: readonly CatalogueProgramModule[]): number {
  let total = 0;
  for (const mod of modules) {
    const raw = mod.duration?.trim() || parseDurationFromModuleTitle(mod.title);
    if (!raw) continue;
    const min = parseDurationToMinutes(raw);
    if (min != null) total += min;
  }
  return total;
}
