import type { FormateurProfile } from '@/lib/formateurs/types';

const FORMATRICE_IDS = new Set(['laure-olivie']);

/** Badge hero fiche — charte maquette formateurs. */
export function formateurProfileIaBadge(formateur: Pick<FormateurProfile, 'id'>): string {
  return FORMATRICE_IDS.has(formateur.id) ? 'Formatrice IA BTP' : 'Formateur IA BTP';
}

/** Badge formateur expert métier (hors catalogue IA NIV). */
export function formateurProfileMetierBadge(): string {
  return 'Formateur expert métier BTP';
}