/**
 * Nature d’avis (classification métier OFC — pas une taxonomie officielle acheteur).
 * Distingue consultations ouvertes, attributions, préinformations, rectificatifs, annulations.
 */

export const AO_NATURES_AVIS = [
  'consultation',
  'attribution',
  'preinformation',
  'rectificatif',
  'annulation',
  'modification',
  'autre',
] as const;

export type AoNatureAvis = (typeof AO_NATURES_AVIS)[number];

export function parseAoNatureAvis(raw: string | null | undefined): AoNatureAvis | null {
  if (!raw) return null;
  if ((AO_NATURES_AVIS as readonly string[]).includes(raw)) return raw as AoNatureAvis;
  return null;
}

/**
 * Classification TED (notice-type eForms).
 * @see https://docs.ted.europa.eu/api/latest/search.html
 */
export function natureFromTedNoticeType(noticeType: string | null | undefined): AoNatureAvis {
  const t = (noticeType || '').toLowerCase().trim();
  if (!t) return 'consultation';
  if (t.includes('cancel') || t.includes('annul')) return 'annulation';
  if (t.startsWith('can-') || t.includes('award') || t.includes('attribution')) {
    return 'attribution';
  }
  if (t.startsWith('pin-') || t.includes('prior') || t.includes('preinformation')) {
    return 'preinformation';
  }
  if (
    t.includes('change') ||
    t.includes('corr') ||
    t.includes('modif') ||
    t.includes('rectif')
  ) {
    return 'rectificatif';
  }
  if (t.startsWith('cn-') || t.includes('competition') || t.includes('contract-notice')) {
    return 'consultation';
  }
  return 'autre';
}

/** BOAMP peut renvoyer un libellé ou une liste de codes (`type_avis: ['10','6']`). */
export function boampFieldText(raw: unknown): string {
  if (raw == null) return '';
  if (Array.isArray(raw)) {
    return raw.map((v) => boampFieldText(v)).filter(Boolean).join(' ');
  }
  if (typeof raw === 'string' || typeof raw === 'number' || typeof raw === 'boolean') {
    return String(raw).trim();
  }
  return '';
}

/** Classification BOAMP (nature + etat + type_avis). */
export function natureFromBoampFields(input: {
  nature?: unknown;
  etat?: unknown;
  typeAvis?: unknown;
}): AoNatureAvis {
  const etat = boampFieldText(input.etat).toUpperCase();
  const nature = boampFieldText(input.nature).toUpperCase();
  const typeAvis = boampFieldText(input.typeAvis).toUpperCase();
  const blob = `${etat} ${nature} ${typeAvis}`;

  if (
    blob.includes('ANNUL') ||
    blob.includes('CANCEL') ||
    etat.includes('SUPPRIM')
  ) {
    return 'annulation';
  }
  if (
    nature.includes('ATTRIBUTION') ||
    nature.includes('ATTRIBUE') ||
    nature.includes('RESULTAT') ||
    nature.includes('RÉSULTAT') ||
    nature.includes('AWARD') ||
    typeAvis.includes('ATTRIBUTION') ||
    typeAvis.includes('RESULTAT')
  ) {
    return 'attribution';
  }
  if (
    nature.includes('RECTIF') ||
    typeAvis.includes('RECTIF') ||
    nature.includes('MODIFICatif') ||
    nature.includes('MODIFICATION')
  ) {
    return 'rectificatif';
  }
  if (
    nature.includes('PREINFORMATION') ||
    nature.includes('PRÉINFORMATION') ||
    nature.includes('AVIS DE PREINFORMATION') ||
    typeAvis.includes('PREINFORMATION') ||
    typeAvis.includes('INTENTION')
  ) {
    return 'preinformation';
  }
  return 'consultation';
}

/** Une nature « ouverte » peut apparaître dans le filtre consultations en cours. */
export function natureEligibleEnCours(nature: AoNatureAvis | null | undefined): boolean {
  if (!nature) return true;
  return nature === 'consultation' || nature === 'rectificatif' || nature === 'autre';
}
