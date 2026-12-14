/**
 * Import DECP consolidées (marchés attribués) — CPV 45* et 71* uniquement.
 * Source primaire : jeu tabulaire Colmo (Licence Ouverte 2.0 / lov2).
 * Secours : fichiers consolidés MEF (fr-lo) — non parsé ici (XML/JSON lourds).
 *
 * Note : le Parquet fait ~280 Mo ; l'import lit en streaming via hyparquet.
 */
import { createWriteStream } from 'node:fs';
import { mkdir, readFile, stat } from 'node:fs/promises';
import { pipeline } from 'node:stream/promises';
import path from 'node:path';
import { Readable } from 'node:stream';
import { isCpvTravauxOrArchi } from '../../lib/ao/constants';
import { normalizeCpvCode } from '../../lib/ao/cpv';
import { primaryDepartement, withDerivedFields } from '../../lib/ao/normalize';
import { titulaireAffichable } from '../../lib/ao/privacy';
import type { AoAvisNormalized, AoImportStats } from '../../lib/ao/types';

const DECP_DATASET_API =
  'https://www.data.gouv.fr/api/1/datasets/donnees-essentielles-de-la-commande-publique-consolidees-format-tabulaire/';

const CACHE_DIR = path.resolve('tmp/veille-ao');
const CACHE_FILE = path.join(CACHE_DIR, 'decp.parquet');

export async function resolveDecpParquetUrl(): Promise<{
  url: string;
  license: string;
  title: string;
}> {
  const res = await fetch(DECP_DATASET_API);
  if (!res.ok) throw new Error(`data.gouv dataset HTTP ${res.status}`);
  const data = (await res.json()) as {
    title?: string;
    license?: string;
    resources?: Array<{ title?: string; format?: string; url?: string }>;
  };
  const parquet = (data.resources || []).find(
    (r) =>
      (r.title || '').toLowerCase() === 'decp.parquet' ||
      ((r.format || '').toLowerCase() === 'parquet' &&
        (r.title || '').toLowerCase().includes('decp'))
  );
  if (!parquet?.url) throw new Error('Ressource decp.parquet introuvable sur data.gouv');
  return {
    url: parquet.url,
    license: data.license || 'lov2',
    title: data.title || 'DECP consolidées',
  };
}

async function ensureParquetCached(force = false): Promise<string> {
  await mkdir(CACHE_DIR, { recursive: true });
  if (!force) {
    try {
      const s = await stat(CACHE_FILE);
      if (s.size > 1_000_000) return CACHE_FILE;
    } catch {
      // download
    }
  }
  const { url } = await resolveDecpParquetUrl();
  console.log('Téléchargement DECP parquet…', url);
  const res = await fetch(url);
  if (!res.ok || !res.body) throw new Error(`Download DECP HTTP ${res.status}`);
  const nodeStream = Readable.fromWeb(res.body as import('stream/web').ReadableStream);
  await pipeline(nodeStream, createWriteStream(CACHE_FILE));
  return CACHE_FILE;
}

export async function fetchDecpAttributed(opts?: {
  sinceNotification?: string; // YYYY-MM-DD
  forceDownload?: boolean;
  maxRows?: number;
}): Promise<{ avis: AoAvisNormalized[]; stats: AoImportStats; meta: { license: string } }> {
  const meta = await resolveDecpParquetUrl();
  const filePath = await ensureParquetCached(opts?.forceDownload);

  const stats: AoImportStats = {
    source: 'decp',
    fetched: 0,
    kept: 0,
    skippedNoCpv: 0,
    errors: 0,
    byFamille: {},
    byDepartement: {},
  };
  const avis: AoAvisNormalized[] = [];

  // Import dynamique — hyparquet lit le fichier local
  const { parquetReadObjects } = await import('hyparquet');
  const buffer = await readFileAsArrayBuffer(filePath);

  const rows = (await parquetReadObjects({ file: buffer })) as Record<string, unknown>[];
  const since = opts?.sinceNotification ? new Date(opts.sinceNotification) : null;
  const maxRows = opts?.maxRows ?? Infinity;

  for (const row of rows) {
    if (avis.length >= maxRows) break;
    stats.fetched += 1;
    try {
      const mapped = mapDecpRow(row, since);
      if (mapped === 'skip-cpv') {
        stats.skippedNoCpv += 1;
        continue;
      }
      if (!mapped) continue;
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

  return { avis, stats, meta: { license: meta.license } };
}

function mapDecpRow(
  row: Record<string, unknown>,
  since: Date | null
): AoAvisNormalized | null | 'skip-cpv' {
  const cpv = normalizeCpvCode(String(row.codeCPV ?? row.code_cpv ?? ''));
  if (!isCpvTravauxOrArchi(cpv)) return 'skip-cpv';

  const dateNotif = String(row.dateNotification ?? row.date_notification ?? '').slice(0, 10);
  if (since && dateNotif) {
    const d = new Date(dateNotif);
    if (!Number.isNaN(d.getTime()) && d < since) return null;
  }

  const idSource = String(row.uid || row.id || '').trim();
  if (!idSource) return null;

  const titre = String(row.objet || '').trim() || `Marché DECP ${idSource}`;
  const lieuCode = String(row.lieuExecution_code ?? row.lieu_execution_code ?? '');
  const lieuType = String(row.lieuExecution_typeCode ?? row.lieu_execution_type_code ?? '');
  let departement: string | null = null;
  if (lieuType.toUpperCase().includes('DEPARTEMENT') || lieuCode.length === 2 || lieuCode.length === 3) {
    departement = primaryDepartement([lieuCode.slice(0, 2)]);
  } else if (/^\d{2}/.test(lieuCode)) {
    departement = primaryDepartement([lieuCode.slice(0, 2)]);
  } else {
    const commune = String(row.acheteur_commune_code ?? '');
    if (commune.length >= 2) departement = primaryDepartement([commune.slice(0, 2)]);
  }

  const montant = Number(row.montant);
  const duree = row.dureeMois != null ? Number(row.dureeMois) : null;

  return withDerivedFields({
    source: 'decp',
    id_source: idSource,
    titre,
    acheteur: String(row.acheteur_nom || '').trim() || null,
    cpv_principal: cpv,
    departement,
    region: null,
    date_publication: dateNotif || null,
    date_limite: null,
    statut: 'attribue',
    titulaire: titulaireAffichable(String(row.titulaire_nom || ''), {
      typeIdentifiant: String(row.titulaire_typeIdentifiant || ''),
      id: String(row.titulaire_id || ''),
    }),
    montant_ht: Number.isFinite(montant) ? montant : null,
    duree_mois: Number.isFinite(duree as number) ? (duree as number) : null,
    type_procedure: null,
    nombre_lots: null,
    lieu_execution: null,
    lien_officiel: 'https://www.data.gouv.fr/datasets/donnees-essentielles-de-la-commande-publique-consolidees-format-tabulaire',
  });
}

async function readFileAsArrayBuffer(filePath: string): Promise<ArrayBuffer> {
  // hyparquet accepte ArrayBuffer — charge en mémoire (~280 Mo)
  const buf = await readFile(filePath);
  return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
}
