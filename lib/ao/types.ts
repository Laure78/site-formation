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
  /** Type de procédure (libellé FR) — absent / null si non fourni par la source. */
  type_procedure?: string | null;
  /** Nombre de lots — absent / null si non fourni. */
  nombre_lots?: number | null;
  /** Lieu d'exécution textuel (ville / libellé) — absent / null si non fourni. */
  lieu_execution?: string | null;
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
