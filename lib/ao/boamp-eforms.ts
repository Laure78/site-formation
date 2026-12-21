/**
 * Extraction eForms BOAMP (champ `donnees`) : échéances et lieu d’exécution.
 * Ne jamais utiliser l’adresse acheteur / organisation comme lieu des travaux.
 */

import { combineDateAndTime, pickApplicableDeadline } from '@/lib/ao/deadline';
import { departementFromNuts, departementFromPostalCode } from '@/lib/ao/geo-fr';

function asRecord(v: unknown): Record<string, unknown> | null {
  return v && typeof v === 'object' && !Array.isArray(v)
    ? (v as Record<string, unknown>)
    : null;
}

function textOf(v: unknown): string | null {
  if (v == null) return null;
  if (typeof v === 'string' || typeof v === 'number') {
    const s = String(v).trim();
    return s || null;
  }
  const rec = asRecord(v);
  if (!rec) return null;
  if (typeof rec['#text'] === 'string' || typeof rec['#text'] === 'number') {
    const s = String(rec['#text']).trim();
    return s || null;
  }
  return null;
}

function parseDonnees(donnees: unknown): unknown {
  if (!donnees) return null;
  if (typeof donnees === 'string') {
    try {
      return JSON.parse(donnees) as unknown;
    } catch {
      return null;
    }
  }
  return donnees;
}

function collectByKey(
  node: unknown,
  key: string,
  out: unknown[]
): void {
  if (node == null) return;
  if (Array.isArray(node)) {
    for (const item of node) collectByKey(item, key, out);
    return;
  }
  const rec = asRecord(node);
  if (!rec) return;
  if (key in rec) out.push(rec[key]);
  for (const v of Object.values(rec)) collectByKey(v, key, out);
}

function periodDeadline(period: unknown): string | null {
  const rec = asRecord(period);
  if (!rec) return null;
  const endDate = textOf(rec['cbc:EndDate']);
  const endTime = textOf(rec['cbc:EndTime']);
  return combineDateAndTime(endDate, endTime);
}

export type BoampEformsExtract = {
  dateLimite: string | null;
  dateLimiteCandidature: string | null;
  dateLimiteOffres: string | null;
  departement: string | null;
  lieuExecution: string | null;
  nuts: string | null;
  postalCode: string | null;
};

function realizedLocations(root: unknown): Record<string, unknown>[] {
  const found: unknown[] = [];
  collectByKey(root, 'cac:RealizedLocation', found);
  return found
    .flatMap((v) => (Array.isArray(v) ? v : [v]))
    .map(asRecord)
    .filter((v): v is Record<string, unknown> => Boolean(v));
}

/**
 * Lieu d’exécution : RealizedLocation uniquement.
 * Si plusieurs départements distincts, ne pas en choisir un arbitrairement
 * (retourne le premier seulement s’ils sont identiques).
 */
export function extractBoampEforms(donnees: unknown): BoampEformsExtract {
  const root = parseDonnees(donnees);
  const empty: BoampEformsExtract = {
    dateLimite: null,
    dateLimiteCandidature: null,
    dateLimiteOffres: null,
    departement: null,
    lieuExecution: null,
    nuts: null,
    postalCode: null,
  };
  if (!root) return empty;

  const tenderPeriods: unknown[] = [];
  const participationPeriods: unknown[] = [];
  collectByKey(root, 'cac:TenderSubmissionDeadlinePeriod', tenderPeriods);
  collectByKey(root, 'cac:ParticipationRequestReceptionPeriod', participationPeriods);

  const offres = tenderPeriods
    .flatMap((v) => (Array.isArray(v) ? v : [v]))
    .map(periodDeadline)
    .filter((v): v is string => Boolean(v));
  const candidatures = participationPeriods
    .flatMap((v) => (Array.isArray(v) ? v : [v]))
    .map(periodDeadline)
    .filter((v): v is string => Boolean(v));

  const dateLimiteOffres = pickApplicableDeadline(offres);
  const dateLimiteCandidature = pickApplicableDeadline(candidatures);
  const dateLimite = dateLimiteOffres || dateLimiteCandidature;

  const depts = new Set<string>();
  let lieuExecution: string | null = null;
  let nuts: string | null = null;
  let postalCode: string | null = null;

  for (const loc of realizedLocations(root)) {
    const address = asRecord(loc['cac:Address']) ?? loc;
    const city = textOf(address['cbc:CityName']);
    const postal = textOf(address['cbc:PostalZone']);
    const nutsRaw = textOf(address['cbc:CountrySubentityCode']);
    if (!lieuExecution && city) lieuExecution = city;
    if (!postalCode && postal) postalCode = postal;
    if (!nuts && nutsRaw) nuts = nutsRaw;
    const fromPostal = departementFromPostalCode(postal);
    const fromNuts = departementFromNuts(nutsRaw ? [nutsRaw] : []).departement;
    const dept = fromPostal || fromNuts;
    if (dept) depts.add(dept);
  }

  const unique = [...depts];
  return {
    dateLimite,
    dateLimiteCandidature,
    dateLimiteOffres,
    // Plusieurs départements d’exécution distincts : ne pas en élire un.
    departement: unique.length === 1 ? unique[0] : null,
    lieuExecution,
    nuts,
    postalCode,
  };
}
