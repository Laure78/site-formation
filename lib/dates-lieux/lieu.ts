import { SESSIONS_COLLECTIVES_ADRESSE } from '@/lib/service-areas';
import type { DatesLieuxSessionRow } from '@/lib/dates-lieux/types';

/** Lieu affiché d’une session collective — adresse enregistrée, sinon Paris 12e. */
export function datesLieuxSessionLieu(row: Pick<DatesLieuxSessionRow, 'address' | 'city' | 'departmentCode'>): string {
  if (row.address?.trim()) return row.address.trim();
  if (row.city && row.departmentCode) return `${row.city} (${row.departmentCode})`;
  if (row.city) return row.city;
  return SESSIONS_COLLECTIVES_ADRESSE;
}
