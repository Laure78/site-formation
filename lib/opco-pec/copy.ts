export const OPCO_PEC_DATE_VERIFICATION = '2026-12-25' as const;
export const OPCO_PEC_AUTEUR_VALIDATION = 'Laure Olivié' as const;

export const OPCO_PEC_MENTION_RESULTAT =
  'Estimation indicative, sous réserve de l’accord de l’OPCO et des fonds disponibles.' as const;

export const OPCO_PEC_VOCABULAIRE =
  'Prise en charge OPCO/Constructys selon éligibilité.' as const;

export function messageCriteresEnAttente(annee: number): string {
  return `Critères ${annee} en attente de publication ou de validation`;
}

export const OPCO_PEC_FSE_THEORIQUE =
  'Scénario théorique, non mobilisable en l’état' as const;

export const OPCO_PEC_TP_IA_A_CONFIRMER =
  'Formation IA et transition numérique TP : à confirmer auprès de Constructys. Le calcul par défaut reste dans le budget annuel.' as const;
