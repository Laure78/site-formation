import { CPV_LABELS_FR } from '@/lib/ao/cpv-labels-data';
import { normalizeCpvCode } from '@/lib/ao/cpv';

/** Ancêtres CPV (du plus précis au plus générique) pour repli de libellé. */
export function cpvAncestorCodes(code: string): string[] {
  const digits = normalizeCpvCode(code);
  if (!digits) return [];
  const out: string[] = [digits];
  let current = digits;
  for (let i = 7; i >= 2; i -= 1) {
    if (current[i] === '0') continue;
    current = `${current.slice(0, i)}${'0'.repeat(8 - i)}`;
    if (!out.includes(current)) out.push(current);
  }
  return out;
}

/** Libellé officiel FR du CPV (exact ou parent), ou null. */
export function cpvLabelFr(code: string | null | undefined): string | null {
  for (const key of cpvAncestorCodes(code || '')) {
    const label = CPV_LABELS_FR[key];
    if (label) return label;
  }
  return null;
}

/** Affichage « 45210000 — Travaux de construction de bâtiments ». */
export function formatCpvDisplay(code: string | null | undefined): string | null {
  const normalized = normalizeCpvCode(code);
  if (!normalized) return null;
  const label = cpvLabelFr(normalized);
  return label ? `${normalized} — ${label}` : normalized;
}
