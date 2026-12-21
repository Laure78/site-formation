/**
 * Programmes officiels OFC — source unique `programmes-ofc.json` (racine du dépôt).
 * Fiches catalogue (/formations/[slug]) + bloc « Contenu de la formation » Qualiopi.
 */
import programmesOfcJson from '../programmes-ofc.json';
import { parseDurationToMinutes } from '@/lib/formation-program-module-display';

/** Aligné sur CatalogueProgramModule — évite une dépendance circulaire runtime. */
type ProgrammeModuleDisplay = {
  title: string;
  points: readonly string[];
  label?: string;
  duration?: string;
  sections?: readonly { title: string; points: readonly string[] }[];
  deliverable?: string;
};

export type ProgrammeOfcSousSection = {
  titre: string;
  points: readonly string[];
};

export type ProgrammeOfcModule = {
  libelle: string;
  titre: string;
  duree: string;
  sous_sections: readonly ProgrammeOfcSousSection[];
  livrable: string;
};

export type ProgrammeOfc = {
  reference: string;
  fichier_pdf: string;
  niveau: string;
  titre: string;
  sous_titre: string;
  duree_heures: number;
  horaires: string;
  tarif: string;
  effectif: string;
  pratique: string;
  financement: string;
  public: string;
  prerequis: string;
  objectifs: readonly string[];
  modules: readonly ProgrammeOfcModule[];
  evaluation: readonly string[];
  mise_a_jour: string;
};

export const PROGRAMMES_OFC = programmesOfcJson as unknown as readonly ProgrammeOfc[];

const BY_REF = new Map(PROGRAMMES_OFC.map((p) => [p.reference, p]));

export const PROGRAMMES_OFC_REFS = [
  'NIV-01',
  'NIV-02',
  'NIV-03',
  'NIV-04',
  'NIV-05',
  'NIV-09',
  'NIV-10',
  'NIV-11',
  'NIV-13',
  'NIV-14',
] as const;

export type ProgrammeOfcRef = (typeof PROGRAMMES_OFC_REFS)[number];

export function isProgrammeOfcRef(ref: string): ref is ProgrammeOfcRef {
  return (PROGRAMMES_OFC_REFS as readonly string[]).includes(ref);
}

export function getProgrammeOfc(ref: string): ProgrammeOfc | undefined {
  return BY_REF.get(ref);
}

export function requireProgrammeOfc(ref: string): ProgrammeOfc {
  const p = getProgrammeOfc(ref);
  if (!p) throw new Error(`[programmes-ofc] Référence inconnue : ${ref}`);
  return p;
}

/** Parse « 8 à 12 participants (…) » → { min, max }. */
export function parseEffectifProgrammeOfc(effectif: string): { min: number; max: number } {
  const m = effectif.match(/(\d+)\s*à\s*(\d+)/i);
  if (!m) throw new Error(`[programmes-ofc] Effectif illisible : ${effectif}`);
  return { min: Number(m[1]), max: Number(m[2]) };
}

/** Horaires courts pour `data/formations.ts` (sans préfixe durée). */
export function horairesCourtsDepuisProgrammeOfc(horaires: string, dureeHeures: number): string {
  if (dureeHeures === 4) {
    const m = horaires.match(/(\d{1,2}h\d{2}\s*[–-]\s*\d{1,2}h\d{2})/i);
    return m?.[1]?.replace(/\s+/g, ' ').trim() ?? '9h00 – 13h00';
  }
  if (dureeHeures === 14) {
    return '2 jours — 9h00 – 12h30 / 13h30 – 17h00';
  }
  return '9h00 – 12h30 / 13h30 – 17h00';
}

export function formatDureeHeuresLabel(dureeHeures: number): string {
  return `${dureeHeures} h`;
}

/** Module d’ouverture de session (émargement / positionnement) — non affiché sur les fiches. */
export function isAccueilProgrammeOfcModule(
  m: Pick<ProgrammeOfcModule, 'libelle' | 'titre'>,
): boolean {
  const lib = m.libelle.trim();
  const titre = m.titre.trim();
  if (/^ACCUEIL$/i.test(lib)) return true;
  if (/^accueil\b/i.test(titre)) return true;
  if (/ACCUEIL\s*[—–-]/i.test(lib) || /ACCUEIL\s*[—–-]/i.test(titre)) return true;
  return false;
}

/** Module de clôture / bilan de session — non affiché sur les fiches. */
export function isClotureProgrammeOfcModule(
  m: Pick<ProgrammeOfcModule, 'libelle' | 'titre'>,
): boolean {
  const lib = m.libelle.trim();
  const titre = m.titre.trim();
  if (/^CL[OÔ]TURE$/i.test(lib)) return true;
  if (
    /\bBILAN\b/i.test(lib) &&
    !/^MODULE/i.test(lib) &&
    !/^J\d\s*·\s*E/i.test(lib) &&
    !/^J\d\s*·\s*M/i.test(lib)
  ) {
    return true;
  }
  if (/^Bilan,\s*plan d['’]action/i.test(titre)) return true;
  if (/^Bilan du jour\b/i.test(titre)) return true;
  if (/CL[OÔ]TURE\s*[—–-]/i.test(lib) || /CL[OÔ]TURE\s*[—–-]/i.test(titre)) return true;
  return false;
}

function modulesAffiches(ref: string): readonly ProgrammeOfcModule[] {
  const modules = requireProgrammeOfc(ref).modules;
  /** NIV-10 : les 11 séquences (accueil et bilan inclus) font partie du programme 14 h. */
  if (ref === 'NIV-10') return modules;
  return modules.filter(
    (m) => !isAccueilProgrammeOfcModule(m) && !isClotureProgrammeOfcModule(m),
  );
}

/** Libellé « Contenu de la formation » — une ligne par module (sans accueil ni clôture). */
export function programmeContenuLinesFromOfc(ref: string): readonly string[] {
  return modulesAffiches(ref).map((m) => {
    const prefix = /^MODULE\s+\d+/i.test(m.libelle)
      ? m.libelle.replace(/^MODULE\s+/i, 'Module ')
      : m.libelle;
    const isModule = /^MODULE\s+\d+/i.test(m.libelle) || /^J\d/i.test(m.libelle);
    if (isModule && m.titre) {
      return `${prefix} — ${m.titre} (${m.duree})`;
    }
    return `${m.titre} (${m.duree})`;
  });
}

/** Modules fiche catalogue — titres réels, sous-sections, livrable, durée (sans accueil ni clôture). */
export function programmeModulesFromOfc(ref: string): ProgrammeModuleDisplay[] {
  return modulesAffiches(ref).map((m) => {
    const sections = (m.sous_sections ?? [])
      .filter((s) => s.titre?.trim() || (s.points?.length ?? 0) > 0)
      .map((s) => ({
        title: s.titre.trim(),
        points: (s.points ?? []).map((pt) => pt.trim()).filter(Boolean),
      }))
      .filter((s) => s.title || s.points.length > 0);

    const flatPoints = sections.flatMap((s) => {
      if (s.title && s.points.length > 0) return [s.title, ...s.points];
      if (s.title) return [s.title];
      return [...s.points];
    });

    return {
      title: `${m.titre} (${m.duree})`,
      label: m.libelle,
      duration: m.duree,
      sections: sections.length > 0 ? sections : undefined,
      points: flatPoints,
      deliverable: m.livrable?.trim() || undefined,
    };
  });
}

export function sumModulesMinutesOfc(ref: string): number {
  return modulesAffiches(ref).reduce((sum, m) => {
    const min = parseDurationToMinutes(m.duree);
    return sum + (min ?? 0);
  }, 0);
}

export function assertProgrammesOfcDurees(): { ref: string; totalMin: number; expectedMin: number; ok: boolean }[] {
  return PROGRAMMES_OFC.map((p) => {
    const totalMin = sumModulesMinutesOfc(p.reference);
    const expectedMin = p.duree_heures * 60;
    return {
      ref: p.reference,
      totalMin,
      expectedMin,
      ok: totalMin === expectedMin,
    };
  });
}
