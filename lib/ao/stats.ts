/**
 * Agrégats baromètre IDF — DECP uniquement (marchés attribués).
 * Règles : ne pas cumuler versions ; exclure sous 30 marchés ; documenter unités.
 */
import { AO_IDF_DEPARTEMENTS } from '@/lib/ao/constants';
import type { AoAvisRow } from '@/lib/ao/queries';

export const AO_BAROMETRE_MIN_SAMPLE = 30;

export type AoBarometreTranche = {
  label: string;
  count: number;
};

export type AoBarometreIdf = {
  periodeLabel: string;
  perimetre: string;
  source: string;
  updatedAt: string | null;
  sampleSize: number;
  sampleOk: boolean;
  /** Nombre de marchés attribués (avis DECP distincts). */
  marchesAttribues: number;
  montantMedianHt: number | null;
  montantTotalDeclareHt: number | null;
  parDepartement: { code: string; count: number; montantMedian: number | null }[];
  parFamille: { famille: string; count: number }[];
  tranchesMontant: AoBarometreTranche[];
  limites: string[];
};

function median(values: number[]): number | null {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 0) {
    return (sorted[mid - 1]! + sorted[mid]!) / 2;
  }
  return sorted[mid]!;
}

function trancheLabel(montant: number): string {
  if (montant < 50_000) return '< 50 k€';
  if (montant < 200_000) return '50–200 k€';
  if (montant < 1_000_000) return '200 k€–1 M€';
  if (montant < 5_000_000) return '1–5 M€';
  return '≥ 5 M€';
}

/**
 * Calcule le baromètre à partir d’un corpus déjà chargé.
 * Uniquement source=decp + département IDF + montant éventuellement présent.
 */
export function computeBarometreIdf(
  rows: AoAvisRow[],
  opts?: { since?: string; now?: Date }
): AoBarometreIdf {
  const idf = new Set(AO_IDF_DEPARTEMENTS as readonly string[]);
  const since = opts?.since;
  const updatedAt =
    rows.reduce<string | null>((max, r) => {
      const m = r.maj_le || r.date_publication;
      if (!m) return max;
      return !max || m > max ? m : max;
    }, null) ?? null;

  // Dédup par id_source (un marché DECP = une ligne).
  const byKey = new Map<string, AoAvisRow>();
  for (const r of rows) {
    if (r.source !== 'decp') continue;
    if (!r.departement || !idf.has(r.departement)) continue;
    if (since && r.date_publication && r.date_publication < since) continue;
    const key = `${r.source}::${r.id_source}`;
    if (!byKey.has(key)) byKey.set(key, r);
  }
  const sample = [...byKey.values()];
  const montants = sample
    .map((r) => r.montant_ht)
    .filter((n): n is number => n != null && Number.isFinite(n) && n > 0);

  const parDeptMap = new Map<string, AoAvisRow[]>();
  for (const r of sample) {
    const list = parDeptMap.get(r.departement!) || [];
    list.push(r);
    parDeptMap.set(r.departement!, list);
  }

  const trancheMap = new Map<string, number>();
  for (const m of montants) {
    const label = trancheLabel(m);
    trancheMap.set(label, (trancheMap.get(label) || 0) + 1);
  }

  const famMap = new Map<string, number>();
  for (const r of sample) {
    const f = r.famille || 'inconnu';
    famMap.set(f, (famMap.get(f) || 0) + 1);
  }

  const sampleOk = sample.length >= AO_BAROMETRE_MIN_SAMPLE;

  return {
    periodeLabel: since
      ? `Depuis ${since}`
      : 'Période couverte par l’import DECP disponible',
    perimetre: 'Île-de-France (75, 77, 78, 91, 92, 93, 94, 95)',
    source: 'DECP (data.gouv.fr) — marchés attribués uniquement',
    updatedAt,
    sampleSize: sample.length,
    sampleOk,
    marchesAttribues: sample.length,
    montantMedianHt: sampleOk ? median(montants) : null,
    montantTotalDeclareHt: sampleOk && montants.length
      ? montants.reduce((a, b) => a + b, 0)
      : null,
    parDepartement: AO_IDF_DEPARTEMENTS.map((code) => {
      const list = parDeptMap.get(code) || [];
      const m = list
        .map((r) => r.montant_ht)
        .filter((n): n is number => n != null && Number.isFinite(n) && n > 0);
      return {
        code,
        count: list.length,
        montantMedian: list.length >= AO_BAROMETRE_MIN_SAMPLE ? median(m) : null,
      };
    }),
    parFamille: [...famMap.entries()].map(([famille, count]) => ({ famille, count })),
    tranchesMontant: [...trancheMap.entries()].map(([label, count]) => ({ label, count })),
    limites: [
      'Uniquement les marchés attribués DECP (pas les consultations ouvertes BOAMP/TED).',
      'Un enregistrement = un id_source DECP ; pas de cumul de versions successives.',
      `Indicateurs chiffrés publiés seulement si N ≥ ${AO_BAROMETRE_MIN_SAMPLE}.`,
      'Montants : ceux déclarés dans la source ; absents exclus du calcul de médiane.',
      'Le département est celui présent en base (lieu / localisation DECP) — pas inventé.',
    ],
  };
}
