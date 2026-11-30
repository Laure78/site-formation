/** Cadrage harmonisé — cartes équipe sur `/formateurs` (charte gris #F2F2F2). */
export const FORMATEUR_SHOWCASE_PORTRAIT_FRAME =
  'relative aspect-[7/9] w-full overflow-hidden bg-[#F2F2F2]' as const;

export const FORMATEUR_SHOWCASE_PORTRAIT_IMAGE =
  'h-full w-full object-contain object-center p-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02] sm:p-5' as const;

/** Bandeau vignette ronde — grille équipe hub `/formateurs`. */
export const FORMATEUR_HUB_CARD_AVATAR_BAND =
  'flex justify-center border-b border-slate-100 bg-[#F8FAFC] px-4 py-5 sm:py-6 motion-safe:transition-colors motion-safe:duration-200 motion-safe:group-hover:bg-[#F2F2F2]/80' as const;