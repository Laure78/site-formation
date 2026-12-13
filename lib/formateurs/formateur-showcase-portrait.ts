/** Cadrage harmonisé — cartes équipe sur `/formateurs` (charte gris #F2F2F2). */
export const FORMATEUR_SHOWCASE_PORTRAIT_FRAME =
  'relative aspect-[7/9] w-full overflow-hidden bg-[#F2F2F2]' as const;

export const FORMATEUR_SHOWCASE_PORTRAIT_IMAGE =
  'h-full w-full object-contain object-center p-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02] sm:p-5' as const;

/** Bandeau vignette ronde — grille équipe hub `/formateurs`. */
export const FORMATEUR_HUB_CARD_AVATAR_BAND =
  'flex justify-center border-b border-slate-100 bg-[#F8FAFC] px-4 py-5 sm:py-6 motion-safe:transition-colors motion-safe:duration-200 motion-safe:group-hover:bg-[#F2F2F2]/80' as const;

/** Fond unique — portraits hub maquette /formateurs (charte OFC). */
export const FORMATEUR_MAQUETTE_HUB_PORTRAIT_BG_CLASS = 'bg-[#F5F9FF]' as const;

/** Grille hub /formateurs — bandeau photo (ratio 4:3, plus lisible). */
export const FORMATEUR_MAQUETTE_HUB_PHOTO_BAND =
  `formateurs-hub-maquette-photo-band relative flex w-full shrink-0 items-center justify-center overflow-hidden ${FORMATEUR_MAQUETTE_HUB_PORTRAIT_BG_CLASS}` as const;

/** Cadre portrait 7:9 — taille confortable sur carte grille. */
export const FORMATEUR_MAQUETTE_HUB_PORTRAIT_FRAME =
  `relative aspect-[7/9] h-[min(100%,9.5rem)] w-full max-w-[min(52%,8.25rem)] overflow-hidden rounded-xl ${FORMATEUR_MAQUETTE_HUB_PORTRAIT_BG_CLASS} ring-1 ring-[#DAE3F0] sm:h-[min(100%,10.5rem)] sm:max-w-[min(48%,9rem)]` as const;

export const FORMATEUR_MAQUETTE_HUB_PORTRAIT_IMAGE =
  'h-full w-full object-contain object-center p-1.5 sm:p-2' as const;

/** Cadrage vertical par défaut — buste, yeux dans le tiers supérieur. */
export const FORMATEUR_MAQUETTE_HUB_DEFAULT_OBJECT_POSITION = '50% 16%' as const;

/** Médaillon PNG — hub en cover 7:9 (même rendu rectangulaire que les portraits JPG). */
export const FORMATEUR_MAQUETTE_HUB_COVER_PORTRAIT_IDS = ['manuel-gomez'] as const;

export function formateurHubMaquetteUsesCoverPortrait(formateurId: string): boolean {
  return (FORMATEUR_MAQUETTE_HUB_COVER_PORTRAIT_IDS as readonly string[]).includes(
    formateurId,
  );
}
