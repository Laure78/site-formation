/**
 * Fusion d’affichage des avis publiés plusieurs fois
 * (BOAMP + TED, rectificatifs, republications).
 * Les fiches sources restent accessibles ; seule la liste publique est dédoublonnée.
 */

import type { AoSource } from '@/lib/ao/constants';
import { displayAvisTitre } from '@/lib/ao/localized';
import { foldAoSearchText } from '@/lib/ao/text-search';

export type AoListingRow = {
  source: AoSource | string;
  id_source: string;
  titre: string;
  resume?: string | null;
  acheteur?: string | null;
  famille?: string | null;
  departement?: string | null;
  statut: string;
  date_publication?: string | null;
  date_limite?: string | null;
  sources_liees?: string[];
};

function normalizeToken(input: string): string {
  return foldAoSearchText(input)
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** Clé de regroupement : même marché, même acheteur, même lieu. */
export function aoListingCollapseKey(row: AoListingRow): string | null {
  const titre = normalizeToken(displayAvisTitre(row));
  const acheteur = normalizeToken(row.acheteur || '');
  if (titre.length < 12 || acheteur.length < 3) return null;
  return [row.statut, row.famille || '', row.departement || '', acheteur, titre].join(
    '|',
  );
}

function parseTime(iso: string | null | undefined): number {
  if (!iso) return 0;
  const t = Date.parse(iso);
  return Number.isNaN(t) ? 0 : t;
}

function pickWinner<T extends AoListingRow>(group: T[]): T {
  const withLimite = group.filter((r) => Boolean(r.date_limite));
  const pool = withLimite.length > 0 ? withLimite : group;
  const boamp = pool.filter((r) => r.source === 'boamp');
  const pickFrom = boamp.length > 0 ? boamp : pool;
  return [...pickFrom].sort((a, b) => {
    const pub = parseTime(b.date_publication) - parseTime(a.date_publication);
    if (pub !== 0) return pub;
    const lim = parseTime(b.date_limite) - parseTime(a.date_limite);
    if (lim !== 0) return lim;
    return `${a.source}::${a.id_source}`.localeCompare(`${b.source}::${b.id_source}`);
  })[0]!;
}

function groupKey(row: AoListingRow, keepSourcesSplit: boolean): string | null {
  const base = aoListingCollapseKey(row);
  if (!base) return null;
  return keepSourcesSplit ? `${row.source}|${base}` : base;
}

/**
 * Conserve un avis par marché. Si `keepSourcesSplit` (filtre source actif),
 * on ne fusionne que les republications de la même source.
 * L’ordre d’origine est conservé (position de la première occurrence).
 */
export function collapseAvisForListing<T extends AoListingRow>(
  rows: T[],
  opts?: { keepSourcesSplit?: boolean },
): T[] {
  const keepSourcesSplit = Boolean(opts?.keepSourcesSplit);
  const groups = new Map<string, T[]>();

  for (const row of rows) {
    const key = groupKey(row, keepSourcesSplit);
    if (!key) continue;
    const existing = groups.get(key);
    if (existing) existing.push(row);
    else groups.set(key, [row]);
  }

  const emitted = new Set<string>();
  const out: T[] = [];

  for (const row of rows) {
    const key = groupKey(row, keepSourcesSplit);
    if (!key) {
      out.push(row);
      continue;
    }
    if (emitted.has(key)) continue;
    emitted.add(key);
    const group = groups.get(key)!;
    if (group.length === 1) {
      out.push(group[0]!);
      continue;
    }
    const winner = pickWinner(group);
    const sources = [...new Set(group.map((r) => String(r.source)))];
    out.push({
      ...winner,
      sources_liees: sources.length > 1 ? sources : winner.sources_liees,
    });
  }

  return out;
}
