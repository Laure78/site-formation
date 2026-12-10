/**
 * Masquage titulaire personne physique (entrepreneur individuel).
 * Heuristique prudente : en cas de doute, on masque.
 */

const LEGAL_FORM_MARKERS =
  /\b(SASU?|SAS|SARL|SA|SCI|SCIC|SCOP|EURL|EARL|SEM|SPL|GIE|GEIE|ASSOCIATION|COOP[EÉ]RATIVE|ETABLISSEMENT|SOCI[EÉ]T[EÉ]|ENTREPRISE|GROUPE|HOLDING|OFFICE|COMMUNE|D[EÉ]PARTEMENT|R[EÉ]GION|M[EÉ]TROPOLE|SYNDICAT|EPCI|CCHP|OPH|OPAC|HLM|SAHLM)\b/i;

const SIRET_LIKE = /\b\d{9}(\d{5})?\b/;

/** Retourne le nom affichable, ou null si personne physique probable. */
export function titulaireAffichable(
  nom: string | null | undefined,
  opts?: { typeIdentifiant?: string | null; id?: string | null }
): string | null {
  if (!nom) return null;
  const trimmed = nom.trim();
  if (!trimmed) return null;

  const type = (opts?.typeIdentifiant || '').toUpperCase();
  // DECP : SIRET / SIREN = personne morale ; TAHITI etc. hors scope FR
  if (type === 'SIRET' || type === 'SIREN') return trimmed;
  if (type === 'PERSONNE_PHYSIQUE' || type === 'PP') return null;

  const id = opts?.id || '';
  if (SIRET_LIKE.test(id)) return trimmed;

  if (LEGAL_FORM_MARKERS.test(trimmed)) return trimmed;
  if (SIRET_LIKE.test(trimmed)) return trimmed;

  // « NOM Prénom » ou « Prénom NOM » sans forme juridique → masqué
  const parts = trimmed.split(/\s+/).filter(Boolean);
  if (parts.length >= 2 && parts.length <= 4 && !/[0-9&]/.test(trimmed)) {
    const allAlpha = parts.every((p) => /^[\p{L}'’-]+$/u.test(p));
    if (allAlpha) return null;
  }

  return trimmed;
}

export function titulairesListeAffichable(
  values: Array<string | null | undefined> | string | null | undefined
): string | null {
  const list = Array.isArray(values)
    ? values
    : typeof values === 'string'
      ? [values]
      : [];
  const shown = list
    .map((v) => titulaireAffichable(v))
    .filter((v): v is string => Boolean(v));
  if (shown.length === 0) return null;
  return shown.join(', ');
}
