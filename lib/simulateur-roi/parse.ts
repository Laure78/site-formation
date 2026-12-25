/**
 * Analyse des saisies numériques — décimales françaises acceptées.
 */

export function parseNombreFr(raw: string): number | null {
  const cleaned = raw.trim().replace(/\s/g, '').replace(',', '.');
  if (cleaned === '' || cleaned === '-' || cleaned === '.' || cleaned === '-.') return null;
  if (!/^-?\d+(\.\d+)?$/.test(cleaned)) return null;
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : null;
}

export function nombreOuZero(raw: string): number {
  return parseNombreFr(raw) ?? 0;
}

export function eurosVersCentimes(euros: number): number {
  return Math.round(euros * 100);
}

export function centimesVersEuros(centimes: number): number {
  return centimes / 100;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
