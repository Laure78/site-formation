/**
 * Exemples de reste à charge — même moteur que le simulateur de tarif.
 * Aucun montant n’est saisi à la main.
 */

import { getSimulateurProgrammes } from '@/lib/simulateur-cout/catalogue';
import { calculerCoutFormation } from '@/lib/simulateur-cout/engine';
import type { OpcoPecReglage, OpcoPecRegle } from '@/lib/opco-pec/types';
import type {
  SimulateurActivite,
  SimulateurDureeHeures,
  SimulateurEffectifEntreprise,
  SimulateurResultat,
} from '@/lib/simulateur-cout/types';

export type FinancementFormationExempleDef = {
  readonly id: string;
  readonly titre: string;
  readonly activite: SimulateurActivite;
  readonly effectifEntreprise: SimulateurEffectifEntreprise;
  readonly dureeHeures: SimulateurDureeHeures;
  readonly participants: number;
};

export const FINANCEMENT_FORMATION_EXEMPLES: readonly FinancementFormationExempleDef[] = [
  {
    id: 'batiment-moins-11-intra-7h',
    titre: 'Bâtiment, moins de 11 salariés, intra 7 h, 5 participants',
    activite: 'batiment',
    effectifEntreprise: '5-10',
    dureeHeures: 7,
    participants: 5,
  },
  {
    id: 'tp-11-49-intra-7h',
    titre: 'Travaux publics, 11 à 49 salariés, intra 7 h, 5 participants',
    activite: 'travaux-publics',
    effectifEntreprise: '11-24',
    dureeHeures: 7,
    participants: 5,
  },
  {
    id: 'bet-moins-11-intra-14h',
    titre: 'Bureau d’études, moins de 11 salariés, intra 14 h, 5 participants',
    activite: 'bureau-etudes',
    effectifEntreprise: '5-10',
    dureeHeures: 14,
    participants: 5,
  },
] as const;

export type FinancementFormationExempleCalcule = FinancementFormationExempleDef & {
  readonly resultat: SimulateurResultat;
};

export function getFinancementFormationExemplesCalcules(
  at: Date = new Date(),
  opco?: { readonly regles: readonly OpcoPecRegle[]; readonly reglage: OpcoPecReglage },
): readonly FinancementFormationExempleCalcule[] {
  const programmes = getSimulateurProgrammes(at);
  return FINANCEMENT_FORMATION_EXEMPLES.map((exemple) => ({
    ...exemple,
    resultat: calculerCoutFormation(programmes, {
      programmeId: null,
      dureeHeures: exemple.dureeHeures,
      participants: exemple.participants,
      modalite: 'intra',
      activite: exemple.activite,
      effectifEntreprise: exemple.effectifEntreprise,
      budgetOpcoDejaUtiliseHt: 0,
      dateDebutFormation: '2027-03-10',
      opcoRegles: opco?.regles,
      opcoReglage: opco?.reglage,
    }),
  }));
}
