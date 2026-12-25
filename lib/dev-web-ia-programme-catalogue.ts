/**
 * Programme catalogue application métier BTP — 14 h (2 × 7 h).
 * Source : `lib/formation-niv10.ts` (programme PDF 21/12/2026, 11 modules).
 */
import type { CatalogueProgramModule } from '@/lib/catalogue-formation-page-content';
import { NIV10_PROGRAMME_JOURS, niv10DureeJourMinutes } from '@/lib/formation-niv10';

/** Somme Jour 1 application métier BTP — 15 + 75 + 90 + 90 + 90 + 60 = 7 h (programme 21/12/2026). */
export const DEV_WEB_IA_JOUR1_DUREE_MINUTES = niv10DureeJourMinutes('jour-1');

export function getDevWebIaCatalogueProgramModules14h(): readonly CatalogueProgramModule[] {
  return NIV10_PROGRAMME_JOURS.flatMap((jour) =>
    jour.modules.map((module) => ({
      title: `${jour.id === 'jour-1' ? 'Jour 1' : 'Jour 2'} — ${module.titre} — ${module.dureeLabel}`,
      points: [...module.activites, `Livrable : ${module.livrable}`],
    })),
  );
}
