/**
 * Mentions légales Qualiopi — module léger (Footer / chrome client).
 * Sans import catalogue / tarifs / data/formations.
 */
import {
  QUALIOPI_CERTIFICAT_PDF_LABEL,
  QUALIOPI_MENTION_PERIMETRE,
  QUALIOPI_NDA_MENTION_REGLEMENTAIRE,
} from '@/config/qualiopi';
import { OFC_IDENTITE } from '@/lib/ofc-identite';
import { SITE } from '@/lib/site-config';

export const QUALIOPI_LEGAL = {
  raisonSociale: OFC_IDENTITE.raisonSociale,
  formeJuridique: OFC_IDENTITE.formeJuridique,
  /** SIRET siège — `null` tant que non publié INSEE. */
  siret: OFC_IDENTITE.siret,
  siren: OFC_IDENTITE.siren,
  rcsLibelle: OFC_IDENTITE.rcsLibelle,
  nda: OFC_IDENTITE.nda,
  ndaExactMention: QUALIOPI_NDA_MENTION_REGLEMENTAIRE,
  qualiopiCategoryMention: QUALIOPI_MENTION_PERIMETRE,
  certificatPdfLabel: QUALIOPI_CERTIFICAT_PDF_LABEL,
  certificatNumero: SITE.qualiopi.numero,
  /** Libellé humain (footer, pages légales). */
  certificatValidite: 'du 16/01/2025 au 15/01/2028',
  /** ISO 8601 — JSON-LD `validFrom` / `validUntil` (dérivé de `certificatValidite`). */
  certificatValidFrom: '2025-01-16',
  certificatValidUntil: '2028-01-15',
  certificatPdfHref: '/documents/certificat-qualiopi-ofc.pdf',
  organismeCertificateur: 'Certifopac',
} as const;
