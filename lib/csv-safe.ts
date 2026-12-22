/**
 * Protège une cellule CSV contre l’injection de formules tableur
 * (=, +, -, @ en début de cellule).
 */
export function csvSafeCell(value: string | number | null | undefined): string {
  if (value == null) return '';
  const raw = String(value);
  const guarded = /^[=+\-@]/.test(raw) ? `'${raw}` : raw;
  if (/[",;\n\r]/.test(guarded)) return `"${guarded.replace(/"/g, '""')}"`;
  return guarded;
}
