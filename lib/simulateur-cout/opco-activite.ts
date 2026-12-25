import type {
  SimulateurActivite,
  SimulateurEffectifEntreprise,
} from '@/lib/simulateur-cout/types';

export const SIMULATEUR_ACTIVITES: readonly {
  id: SimulateurActivite;
  label: string;
}[] = [
  { id: 'batiment', label: 'Bâtiment' },
  { id: 'travaux-publics', label: 'Travaux publics' },
  { id: 'bureau-etudes', label: 'Bureau d’études / ingénierie (IDCC 1486)' },
  { id: 'economiste', label: 'Économiste de la construction (IDCC 3213)' },
  { id: 'autre', label: 'Autre / je ne sais pas' },
];

export const SIMULATEUR_EFFECTIFS_ENTREPRISE: readonly {
  id: SimulateurEffectifEntreprise;
  label: string;
}[] = [
  { id: '1-4', label: '1 à 4 salariés' },
  { id: '5-10', label: '5 à 10 salariés' },
  { id: '11-24', label: '11 à 24 salariés' },
  { id: '25-49', label: '25 à 49 salariés' },
  { id: '50-299', label: '50 à 299 salariés' },
  { id: '300-plus', label: '300 salariés et plus' },
];

const ACTIVITE_IDS = new Set<string>(SIMULATEUR_ACTIVITES.map((item) => item.id));
const EFFECTIF_IDS = new Set<string>(SIMULATEUR_EFFECTIFS_ENTREPRISE.map((item) => item.id));

export function parseSimulateurActivite(value: string | null | undefined): SimulateurActivite | null {
  if (!value) return null;
  return ACTIVITE_IDS.has(value) ? (value as SimulateurActivite) : null;
}

export function parseSimulateurEffectifEntreprise(
  value: string | null | undefined,
): SimulateurEffectifEntreprise | null {
  if (!value) return null;
  return EFFECTIF_IDS.has(value) ? (value as SimulateurEffectifEntreprise) : null;
}

export function libelleSimulateurActivite(id: SimulateurActivite): string {
  return SIMULATEUR_ACTIVITES.find((item) => item.id === id)?.label ?? id;
}

export function libelleSimulateurEffectifEntreprise(id: SimulateurEffectifEntreprise): string {
  return SIMULATEUR_EFFECTIFS_ENTREPRISE.find((item) => item.id === id)?.label ?? id;
}

export function opcoPourActivite(
  activite: SimulateurActivite | null,
): 'Constructys' | 'Atlas' | null {
  if (activite === 'batiment' || activite === 'travaux-publics') return 'Constructys';
  if (activite === 'bureau-etudes' || activite === 'economiste') return 'Atlas';
  return null;
}

export function budgetOpcoDejaUtiliseAutorise(
  activite: SimulateurActivite | 'negoce' | null,
): boolean {
  return (
    activite === 'travaux-publics' ||
    activite === 'negoce' ||
    activite === 'bureau-etudes' ||
    activite === 'economiste'
  );
}

export function apldEtHorsBudgetAutorises(
  activite: SimulateurActivite | null,
  effectif: SimulateurEffectifEntreprise | null,
): { apld: boolean; horsBudget: boolean } {
  const moins50 =
    effectif === '1-4' || effectif === '5-10' || effectif === '11-24' || effectif === '25-49';
  const moins11 = effectif === '1-4' || effectif === '5-10';
  return {
    apld: activite === 'travaux-publics' && moins50,
    horsBudget: activite === 'travaux-publics' && moins11,
  };
}
