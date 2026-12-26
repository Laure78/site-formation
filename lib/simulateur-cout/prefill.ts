/**
 * Préselection du simulateur depuis le catalogue — slug formation uniquement.
 * Aucun montant ni donnée personnelle.
 */

export const SIMULATEUR_COUT_ANCHOR_ID = 'simulateur-cout-formation' as const;
export const SIMULATEUR_COUT_PREFILL_EVENT = 'ofc:simulateur-cout-prefill' as const;
export const SIMULATEUR_COUT_PREFILL_STORAGE_KEY = 'ofc-simulateur-cout-prefill-slug' as const;

export type SimulateurCoutPrefillDetail = {
  readonly slug: string;
};

export function isSimulateurPrefillSlug(value: string | null | undefined): value is string {
  return Boolean(value && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value));
}

export function storeSimulateurPrefillSlug(slug: string): void {
  if (typeof window === 'undefined' || !isSimulateurPrefillSlug(slug)) return;
  try {
    window.sessionStorage.setItem(SIMULATEUR_COUT_PREFILL_STORAGE_KEY, slug);
  } catch {
    /* sessionStorage indisponible */
  }
}

export function consumeSimulateurPrefillSlug(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const slug = window.sessionStorage.getItem(SIMULATEUR_COUT_PREFILL_STORAGE_KEY);
    window.sessionStorage.removeItem(SIMULATEUR_COUT_PREFILL_STORAGE_KEY);
    return isSimulateurPrefillSlug(slug) ? slug : null;
  } catch {
    return null;
  }
}

export function dispatchSimulateurPrefill(slug: string): void {
  if (typeof window === 'undefined' || !isSimulateurPrefillSlug(slug)) return;
  storeSimulateurPrefillSlug(slug);
  window.dispatchEvent(
    new CustomEvent<SimulateurCoutPrefillDetail>(SIMULATEUR_COUT_PREFILL_EVENT, {
      detail: { slug },
    }),
  );
}
