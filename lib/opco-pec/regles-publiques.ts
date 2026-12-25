import { OPCO_PEC_REGLES_SEED } from '@/lib/opco-pec/referentiel-seed';
import type { OpcoPecRegle } from '@/lib/opco-pec/types';

export function regleConstructys2027(
  id: string,
  regles: readonly OpcoPecRegle[] = OPCO_PEC_REGLES_SEED,
): OpcoPecRegle {
  const found = regles.find((item) => item.id === id && item.statut === 'validee');
  if (!found) {
    throw new Error(`Règle Constructys 2027 introuvable ou non validée : ${id}`);
  }
  return found;
}

export const CONSTRUCTYS_2027_REGLES = {
  batimentMoins11: regleConstructys2027('constructys-2027-batiment-moins-11'),
  batiment1149: regleConstructys2027('constructys-2027-batiment-11-49'),
  batiment50299: regleConstructys2027('constructys-2027-batiment-50-299'),
  tpMoins50: regleConstructys2027('constructys-2027-tp-moins-50'),
  negoceMoins11: regleConstructys2027('constructys-2027-negoce-moins-11'),
  negoce1149: regleConstructys2027('constructys-2027-negoce-11-49'),
} as const;
