/** Cadrage harmonisé — cartes équipe sur `/formateurs` (charte gris #F2F2F2). */
export const FORMATEUR_SHOWCASE_PORTRAIT_FRAME =
  'relative aspect-[7/9] w-full overflow-hidden bg-[#F2F2F2]' as const;

export const FORMATEUR_SHOWCASE_PORTRAIT_IMAGE =
  'h-full w-full object-contain object-center p-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02] sm:p-5' as const;

/** Bandeau vignette ronde — grille équipe hub `/formateurs`. */
export const FORMATEUR_HUB_CARD_AVATAR_BAND =
  'flex justify-center border-b border-slate-100 bg-[#F8FAFC] px-4 py-5 sm:py-6 motion-safe:transition-colors motion-safe:duration-200 motion-safe:group-hover:bg-[#F2F2F2]/80' as const;

/** Grille maquette /formateurs — bandeau photo uniforme (ratio 5:4). */
export const FORMATEUR_MAQUETTE_HUB_PHOTO_BAND =
  'formateurs-hub-maquette-photo-band relative flex w-full shrink-0 items-center justify-center overflow-hidden bg-[#E8ECF4] px-3 py-3 sm:px-4 sm:py-4' as const;

/** Cadre portrait 7:9 commun — visage centré, rendu type photo pro. */
export const FORMATEUR_MAQUETTE_HUB_PORTRAIT_FRAME =
  'relative aspect-[7/9] h-[min(100%,15.5rem)] w-full max-w-[min(72%,13.25rem)] overflow-hidden rounded-lg bg-[#DFE6EF] shadow-[inset_0_0_0_1px_rgba(16,25,54,0.08)]' as const;

export const FORMATEUR_MAQUETTE_HUB_PORTRAIT_IMAGE =
  'object-cover object-center' as const;

/** Cadrage vertical par défaut — buste, yeux dans le tiers supérieur. */
export const FORMATEUR_MAQUETTE_HUB_DEFAULT_OBJECT_POSITION = '50% 16%' as const;