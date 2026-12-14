/**
 * Identité juridique OFC — source unique (évite les imports circulaires
 * qualiopi-info ↔ schema-constants ↔ seo).
 * Réexportée depuis `lib/qualiopi-info.ts` (`OFC_IDENTITE`).
 */
import {
  SITE,
  siteRcsLibelle,
  siteSirenDigits,
  siteSirenDisplay,
  siteSiretSiegeFormatted,
} from '@/lib/site-config';

export const OFC_IDENTITE = {
  raisonSociale: SITE.raisonSociale,
  /** Forme unipersonnelle affichée sur le site (mentions légales / CGV) — alignée `.cursorrules`. */
  formeJuridique: 'SASU',
  formeJuridiqueLongue: 'Société par actions simplifiée unipersonnelle (SASU)',
  siren: siteSirenDisplay(),
  sirenDigits: siteSirenDigits(),
  siret: siteSiretSiegeFormatted(),
  rcsLibelle: siteRcsLibelle(),
  rcsGreffe: SITE.rcsGreffe,
  rcsNumero: SITE.rcsNumero,
  nda: SITE.nda,
  dateImmatriculationOrigine: '2021-11-17',
  dateImmatriculationRcsParis: '2026-11-03',
} as const;
