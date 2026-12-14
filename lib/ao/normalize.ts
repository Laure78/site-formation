import {
  AO_IDF_DEPARTEMENTS,
  familleFromCpv,
  type AoFamille,
  type AoStatut,
} from '@/lib/ao/constants';
import type { AoAvisNormalized } from '@/lib/ao/types';

const IDF_SET = new Set<string>(AO_IDF_DEPARTEMENTS);

/** Résumé court (pas une copie de l'avis) à partir des champs structurés. */
export function buildResumeCourt(input: {
  titre: string;
  acheteur?: string | null;
  famille?: AoFamille | null;
  departement?: string | null;
  dateLimite?: string | null;
  statut?: AoStatut | null;
}): string {
  const parts: string[] = [];
  const familleLabel =
    input.famille === 'travaux'
      ? 'travaux'
      : input.famille === 'archi_inge'
        ? 'architecture / ingénierie'
        : 'marché public';
  parts.push(`Avis de ${familleLabel} : ${truncate(input.titre, 160)}`);
  if (input.acheteur) parts.push(`Acheteur : ${truncate(input.acheteur, 80)}.`);
  if (input.departement) parts.push(`Département ${input.departement}.`);
  if (input.dateLimite) {
    const d = input.dateLimite.slice(0, 10);
    parts.push(`Date limite de réponse : ${d}.`);
  } else if (input.statut === 'attribue') {
    parts.push('Marché attribué (données essentielles).');
  }
  return parts.join(' ').trim();
}

function truncate(s: string, max: number): string {
  const t = s.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  return `${t.slice(0, max - 1).trim()}…`;
}

export function computeStatut(input: {
  source: string;
  dateLimite: string | null;
  datePublication: string | null;
  forceAttribue?: boolean;
  now?: Date;
}): AoStatut {
  if (input.forceAttribue || input.source === 'decp') return 'attribue';
  const now = input.now ?? new Date();
  if (input.dateLimite) {
    const lim = new Date(input.dateLimite);
    if (!Number.isNaN(lim.getTime()) && lim.getTime() < now.getTime()) {
      return 'cloture';
    }
  }
  if (!input.dateLimite && input.datePublication) {
    const pub = new Date(input.datePublication);
    if (!Number.isNaN(pub.getTime())) {
      const ageMs = now.getTime() - pub.getTime();
      if (ageMs > 90 * 24 * 60 * 60 * 1000) return 'cloture';
    }
  }
  return 'en_cours';
}

/**
 * Signaux d’attribution (DECP, statut déjà attribué, titulaire, résumé d’import).
 * Sert à réparer les lignes BOAMP/TED dont `recalculer_statuts` avait écrasé le statut.
 */
export function isAttributionSignal(row: {
  source: string;
  statut?: AoStatut | string | null;
  titulaire?: string | null;
  resume?: string | null;
}): boolean {
  if (row.source === 'decp') return true;
  if (row.statut === 'attribue') return true;
  if (row.titulaire && String(row.titulaire).trim()) return true;
  const resume = (row.resume || '').toLowerCase();
  return resume.includes('marché attribué') || resume.includes('marche attribue');
}

/** Recalcule statut + indexable à la lecture (défense contre données périmées). */
export function refreshAvisDerived<
  T extends {
    source: string;
    statut: AoStatut;
    date_limite: string | null;
    date_publication: string | null;
    departement: string | null;
    resume: string | null;
    titulaire?: string | null;
    indexable: boolean;
  },
>(row: T, now?: Date): T {
  const statut = computeStatut({
    source: row.source,
    dateLimite: row.date_limite,
    datePublication: row.date_publication,
    forceAttribue: isAttributionSignal(row),
    now,
  });
  const indexable = computeIndexable({
    statut,
    departement: row.departement,
    resume: row.resume,
  });
  if (statut === row.statut && indexable === row.indexable) return row;
  return { ...row, statut, indexable };
}

export function computeIndexable(avis: {
  statut: AoStatut;
  departement: string | null;
  resume: string | null;
}): boolean {
  return (
    avis.statut === 'en_cours' &&
    Boolean(avis.departement && IDF_SET.has(avis.departement)) &&
    Boolean(avis.resume && avis.resume.trim().length > 0)
  );
}

export function primaryDepartement(
  codes: Array<string | null | undefined>
): string | null {
  const cleaned = codes
    .flatMap((c) => (Array.isArray(c) ? c : [c]))
    .map((c) => String(c || '').replace(/\D/g, '').slice(0, 2))
    .filter((c) => c.length === 2);
  if (cleaned.length === 0) return null;
  const idf = cleaned.find((c) => IDF_SET.has(c));
  return idf ?? cleaned[0];
}

/** NUTS FR → département (NUTS3) ou région (NUTS1/2). */
export function departementFromNuts(codes: string[] | null | undefined): {
  departement: string | null;
  region: string | null;
} {
  if (!codes?.length) return { departement: null, region: null };
  for (const raw of codes) {
    const code = String(raw).toUpperCase();
    const nuts3 = NUTS3_TO_DEPT[code];
    if (nuts3) return { departement: nuts3, region: regionForDept(nuts3) };
  }
  for (const raw of codes) {
    const code = String(raw).toUpperCase();
    if (code === 'FR' || code === 'FRA') continue;
    if (code.startsWith('FR') || code.startsWith('FRE')) {
      return { departement: null, region: nutsRegionLabel(code) };
    }
  }
  return { departement: null, region: null };
}

function regionForDept(dept: string): string | null {
  if (IDF_SET.has(dept)) return 'Île-de-France';
  return null;
}

function nutsRegionLabel(code: string): string | null {
  if (code.startsWith('FRE1') || code === 'FR1' || code === 'FR10') {
    return 'Île-de-France';
  }
  return null;
}

/** NUTS 2021 / variantes courantes TED pour l'IDF. */
const NUTS3_TO_DEPT: Record<string, string> = {
  FR101: '75',
  FR102: '77',
  FR103: '78',
  FR104: '91',
  FR105: '92',
  FR106: '93',
  FR107: '94',
  FR108: '95',
  // Anciennes / variantes
  FR100: '75',
};

export function withDerivedFields(
  partial: Omit<AoAvisNormalized, 'famille' | 'indexable' | 'resume'> & {
    resume?: string | null;
    famille?: AoFamille | null;
  }
): AoAvisNormalized {
  const famille =
    partial.famille ?? familleFromCpv(partial.cpv_principal);
  const resume =
    partial.resume ??
    buildResumeCourt({
      titre: partial.titre,
      acheteur: partial.acheteur,
      famille,
      departement: partial.departement,
      dateLimite: partial.date_limite,
      statut: partial.statut,
    });
  const indexable = computeIndexable({
    statut: partial.statut,
    departement: partial.departement,
    resume,
  });
  return {
    ...partial,
    famille,
    resume,
    indexable,
  };
}
