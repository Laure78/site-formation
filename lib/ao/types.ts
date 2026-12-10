import type { AoFamille, AoSource, AoStatut } from '@/lib/ao/constants';

/** Ligne normalisée prête pour upsert dans veille_ao.avis. */
export type AoAvisNormalized = {
  source: AoSource;
  id_source: string;
  titre: string;
  resume: string | null;
  acheteur: string | null;
  cpv_principal: string | null;
  famille: AoFamille | null;
  departement: string | null;
  region: string | null;
  date_publication: string | null; // YYYY-MM-DD
  date_limite: string | null; // ISO timestamptz
  statut: AoStatut;
  titulaire: string | null;
  montant_ht: number | null;
  duree_mois: number | null;
  lien_officiel: string | null;
  indexable: boolean;
};

export type AoImportStats = {
  source: AoSource;
  fetched: number;
  kept: number;
  skippedNoCpv: number;
  errors: number;
  byFamille: Record<string, number>;
  byDepartement: Record<string, number>;
};
