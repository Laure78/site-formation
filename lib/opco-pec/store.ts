import { createAdminClient } from '@/lib/supabase/admin';
import {
  OPCO_PEC_REGLAGE_DEFAUT,
  OPCO_PEC_REGLES_SEED,
} from '@/lib/opco-pec/referentiel-seed';
import type { OpcoPecReglage, OpcoPecRegle, OpcoPecStatut } from '@/lib/opco-pec/types';

function asRegle(payload: unknown, statut?: string): OpcoPecRegle | null {
  if (!payload || typeof payload !== 'object') return null;
  const row = payload as OpcoPecRegle;
  const nextStatut = (statut ?? row.statut) as OpcoPecStatut | undefined;
  if (!row.id || !nextStatut) return null;
  return { ...row, statut: nextStatut };
}

function rowsDepuisSeed() {
  return OPCO_PEC_REGLES_SEED.map((regle) => ({
    id: regle.id,
    payload: regle,
    statut: regle.statut,
    updated_by: 'seed',
  }));
}

export async function assurerReferentielOpcoPec(): Promise<void> {
  try {
    const supabase = createAdminClient();
    const { count, error } = await supabase
      .from('opco_pec_regles')
      .select('id', { count: 'exact', head: true });
    if (error) return;
    if ((count ?? 0) === 0) {
      await supabase.from('opco_pec_regles').upsert(rowsDepuisSeed());
    }
    await supabase.from('opco_pec_reglages').upsert({ id: 'default' }, { onConflict: 'id' });
  } catch {
    // Site public : le seed TypeScript reste utilisable sans base.
  }
}

export async function chargerReglesOpcoPec(): Promise<readonly OpcoPecRegle[]> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase.from('opco_pec_regles').select('payload, statut');
    if (error || !data || data.length === 0) return OPCO_PEC_REGLES_SEED;
    const parsed = data
      .map((row) => asRegle(row.payload, row.statut))
      .filter((row): row is OpcoPecRegle => row != null)
      .filter((row) => row.dispositif !== 'fse-plus');
    if (parsed.length === 0) return OPCO_PEC_REGLES_SEED;
    const ids = new Set(parsed.map((row) => row.id));
    const manquants = OPCO_PEC_REGLES_SEED.filter(
      (regle) =>
        !ids.has(regle.id) &&
        regle.opco === 'Constructys' &&
        regle.annee === 2027 &&
        regle.statut === 'validee',
    );
    return [...parsed, ...manquants];
  } catch {
    return OPCO_PEC_REGLES_SEED;
  }
}

export async function chargerReglageOpcoPec(): Promise<OpcoPecReglage> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('opco_pec_reglages')
      .select('ofc_subrogation_fse, atlas_2026_valide')
      .eq('id', 'default')
      .maybeSingle();
    if (error || !data) return OPCO_PEC_REGLAGE_DEFAUT;
    return {
      ofcSubrogationFse: Boolean(data.ofc_subrogation_fse),
      atlas2026Valide: Boolean(data.atlas_2026_valide),
    };
  } catch {
    return OPCO_PEC_REGLAGE_DEFAUT;
  }
}

function filtrerReglesPubliques(
  regles: readonly OpcoPecRegle[],
  reglage: OpcoPecReglage,
): readonly OpcoPecRegle[] {
  return regles.filter((regle) => {
    if (regle.dispositif === 'fse-plus') return false;
    if (regle.statut === 'validee') return true;
    return (
      reglage.atlas2026Valide &&
      regle.opco === 'Atlas' &&
      regle.annee === 2026 &&
      regle.statut === 'brouillon'
    );
  });
}

export async function chargerContexteOpcoPecPublic(): Promise<{
  readonly regles: readonly OpcoPecRegle[];
  readonly reglage: OpcoPecReglage;
}> {
  const [regles, reglage] = await Promise.all([
    chargerReglesOpcoPec(),
    chargerReglageOpcoPec(),
  ]);
  return { regles: filtrerReglesPubliques(regles, reglage), reglage };
}
