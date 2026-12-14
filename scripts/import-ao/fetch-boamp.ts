/**
 * Import BOAMP (DILA / OpenDataSoft) — CPV 45* et 71* uniquement.
 * Le CPV n'est PAS un champ de premier niveau : extraction depuis `donnees` (eForms).
 */
import { AO_BOAMP_API, isCpvTravauxOrArchi } from '../../lib/ao/constants';
import { extractCpvFromBoampDonnees, normalizeCpvCode } from '../../lib/ao/cpv';
import {
  computeStatut,
  primaryDepartement,
  withDerivedFields,
} from '../../lib/ao/normalize';
import { titulairesListeAffichable } from '../../lib/ao/privacy';
import type { AoAvisNormalized, AoImportStats } from '../../lib/ao/types';

type BoampRecord = {
  idweb?: string;
  id?: string;
  objet?: string;
  nomacheteur?: string;
  code_departement?: string[] | string | null;
  code_departement_prestation?: string[] | string | null;
  dateparution?: string | null;
  datelimitereponse?: string | null;
  nature?: string | null;
  etat?: string | null;
  url_avis?: string | null;
  titulaire?: string[] | string | null;
  donnees?: unknown;
};

const PAGE_SIZE = 100;

export async function fetchBoampSince(
  sinceDate: string,
  opts?: { untilDate?: string; maxPages?: number; onPage?: (n: number, total: number) => void }
): Promise<{ avis: AoAvisNormalized[]; stats: AoImportStats }> {
  const avis: AoAvisNormalized[] = [];
  const stats: AoImportStats = {
    source: 'boamp',
    fetched: 0,
    kept: 0,
    skippedNoCpv: 0,
    errors: 0,
    byFamille: {},
    byDepartement: {},
  };

  let offset = 0;
  let page = 0;
  let total = Infinity;
  const maxPages = opts?.maxPages ?? 500;

  while (offset < total && page < maxPages) {
    page += 1;
    const where = [
      `dateparution >= date'${sinceDate}'`,
      opts?.untilDate ? `dateparution <= date'${opts.untilDate}'` : null,
    ]
      .filter(Boolean)
      .join(' AND ');

    const url = new URL(AO_BOAMP_API);
    url.searchParams.set('limit', String(PAGE_SIZE));
    url.searchParams.set('offset', String(offset));
    url.searchParams.set('order_by', 'dateparution desc');
    url.searchParams.set('where', where);

    const res = await fetch(url.toString(), {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) {
      stats.errors += 1;
      throw new Error(`BOAMP HTTP ${res.status} : ${await res.text().then((t) => t.slice(0, 200))}`);
    }
    const data = (await res.json()) as {
      total_count?: number;
      results?: BoampRecord[];
    };
    total = data.total_count ?? 0;
    opts?.onPage?.(page, total);

    const results = data.results ?? [];
    if (results.length === 0) break;

    for (const row of results) {
      stats.fetched += 1;
      try {
        const mapped = mapBoampRow(row);
        if (!mapped) {
          stats.skippedNoCpv += 1;
          continue;
        }
        avis.push(mapped);
        stats.kept += 1;
        const f = mapped.famille ?? 'inconnu';
        stats.byFamille[f] = (stats.byFamille[f] ?? 0) + 1;
        const d = mapped.departement ?? 'inconnu';
        stats.byDepartement[d] = (stats.byDepartement[d] ?? 0) + 1;
      } catch {
        stats.errors += 1;
      }
    }

    offset += results.length;
    if (results.length < PAGE_SIZE) break;
  }

  return { avis, stats };
}

function mapBoampRow(row: BoampRecord): AoAvisNormalized | null {
  const idSource = String(row.idweb || row.id || '').trim();
  if (!idSource) return null;

  const { principal } = extractCpvFromBoampDonnees(row.donnees);
  const cpv = normalizeCpvCode(principal);
  if (!isCpvTravauxOrArchi(cpv)) return null;

  const titre = (row.objet || '').trim() || `Avis BOAMP ${idSource}`;
  const nature = (row.nature || '').toUpperCase();
  /** Avis d’attribution / résultat — ne pas les mélanger aux consultations en cours. */
  const forceAttribue =
    nature.includes('ATTRIBUTION') ||
    nature.includes('ATTRIBUE') ||
    nature.includes('RESULTAT') ||
    nature.includes('RÉSULTAT') ||
    nature.includes('AWARD');
  const datePublication = row.dateparution ? row.dateparution.slice(0, 10) : null;
  const dateLimite = row.datelimitereponse || null;
  const statut = computeStatut({
    source: 'boamp',
    dateLimite,
    datePublication,
    forceAttribue,
  });
  const departement = primaryDepartement([
    ...(Array.isArray(row.code_departement)
      ? row.code_departement
      : [row.code_departement]),
    ...(Array.isArray(row.code_departement_prestation)
      ? row.code_departement_prestation
      : [row.code_departement_prestation]),
  ]);

  return withDerivedFields({
    source: 'boamp',
    id_source: idSource,
    titre,
    acheteur: row.nomacheteur?.trim() || null,
    cpv_principal: cpv,
    departement,
    region: null,
    date_publication: datePublication,
    date_limite: dateLimite,
    statut,
    titulaire: titulairesListeAffichable(row.titulaire),
    montant_ht: null,
    duree_mois: null,
    type_procedure: null,
    nombre_lots: null,
    lieu_execution: null,
    lien_officiel:
      row.url_avis ||
      `https://www.boamp.fr/pages/avis/?q=idweb:${idSource.replace(/_/g, '-')}`,
  });
}
