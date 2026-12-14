import {
  AO_IDF_DEPARTEMENTS,
  familleFromCpv,
  type AoFamille,
  type AoStatut,
} from '@/lib/ao/constants';
import {
  decodeHtmlEntities,
  decodeHtmlEntitiesOrNull,
} from '@/lib/ao/decode-html-entities';
import { formatDateFr } from '@/lib/ao/display';
import type { AoAvisNormalized } from '@/lib/ao/types';

export {
  departementFromNuts,
  departementFromPostalCode,
  resolveTedGeo,
  flattenPostalFields,
  NUTS2021_TO_DEPT,
} from '@/lib/ao/geo-fr';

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
    parts.push(`Date limite de réponse : ${formatDateFr(input.dateLimite)}.`);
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

export function withDerivedFields(
  partial: Omit<AoAvisNormalized, 'famille' | 'indexable' | 'resume'> & {
    resume?: string | null;
    famille?: AoFamille | null;
  }
): AoAvisNormalized {
  // BOAMP/TED encodent souvent les apostrophes (&amp;#039; / &#039;) dans objet / acheteur.
  const titre = decodeHtmlEntities(partial.titre);
  const acheteur = decodeHtmlEntitiesOrNull(partial.acheteur);
  const famille =
    partial.famille ?? familleFromCpv(partial.cpv_principal);
  const resume = decodeHtmlEntities(
    partial.resume ??
      buildResumeCourt({
        titre,
        acheteur,
        famille,
        departement: partial.departement,
        dateLimite: partial.date_limite,
        statut: partial.statut,
      })
  );
  const indexable = computeIndexable({
    statut: partial.statut,
    departement: partial.departement,
    resume,
  });
  return {
    ...partial,
    titre,
    acheteur,
    famille,
    resume,
    indexable,
  };
}
