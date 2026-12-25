/**
 * Barèmes OPCO 2026 utilisés par le simulateur de tarif.
 * Source unique des montants d’aide — aucun euro OPCO dans les composants.
 * Constructys Bâtiment / TP et Atlas IDCC 1486 / 3213.
 */

import { SITE_FINANCEMENT } from '@/lib/site-config';

export const OPCO_BAREMES_ANNEE = 2026 as const;
export const OPCO_BAREMES_FIN_VALIDITE = '2026-12-31' as const;
export const OPCO_BAREMES_DATE_VERIFICATION = '2026-12-25' as const;

export type OpcoBaremeMeta = {
  readonly annee: typeof OPCO_BAREMES_ANNEE;
  readonly finValidite: typeof OPCO_BAREMES_FIN_VALIDITE;
  readonly dateVerification: typeof OPCO_BAREMES_DATE_VERIFICATION;
  readonly sourceUrl: string;
};

const META_BASE = {
  annee: OPCO_BAREMES_ANNEE,
  finValidite: OPCO_BAREMES_FIN_VALIDITE,
  dateVerification: OPCO_BAREMES_DATE_VERIFICATION,
} as const;

export const CONSTRUCTYS_BATIMENT_2026 = {
  ...META_BASE,
  sourceUrl: SITE_FINANCEMENT.opcoBtp.conditionsPriseEnChargeUrl,
  moins11: {
    plafondHoraireHtParStagiaire: 24,
    plafondIntraHtParJourGroupe: 840,
  },
  de11a49: {
    plafondHoraireHtParStagiaire: 19,
    plafondIntraHtParJourGroupe: 665,
  },
} as const satisfies OpcoBaremeMeta & Record<string, unknown>;

export const CONSTRUCTYS_TP_2026 = {
  ...META_BASE,
  sourceUrl: SITE_FINANCEMENT.opcoBtp.conditionsPriseEnChargeUrl,
  moins50: {
    plafondHoraireHtParStagiaire: 32,
    budgetAnnuelHt: 4000,
  },
} as const satisfies OpcoBaremeMeta & Record<string, unknown>;

export const ATLAS_IDCC_1486_2026 = {
  ...META_BASE,
  sourceUrl: SITE_FINANCEMENT.opcoMoe.criteresBureauxEtudesUrl,
  moins11BudgetAnnuelHt: 2500,
  de11a49BudgetAnnuelHt: 3000,
  de50a299BudgetAnnuelHt: 4000,
} as const satisfies OpcoBaremeMeta & Record<string, unknown>;

export const ATLAS_IDCC_3213_2026 = {
  ...META_BASE,
  sourceUrl: SITE_FINANCEMENT.opcoMoe.criteresEconomistesUrl,
  plafondHoraireHtParStagiaire: 50,
  de1a4BudgetAnnuelHt: 4500,
  de5a24BudgetAnnuelHt: 6500,
  de25a49BudgetAnnuelHt: 9000,
} as const satisfies OpcoBaremeMeta & Record<string, unknown>;

export const OPCO_BAREMES_2026 = {
  constructysBatiment: CONSTRUCTYS_BATIMENT_2026,
  constructysTp: CONSTRUCTYS_TP_2026,
  atlas1486: ATLAS_IDCC_1486_2026,
  atlas3213: ATLAS_IDCC_3213_2026,
} as const;
