import { createAdminClient } from '@/lib/supabase/admin';
import { calculerPecOpco } from '@/lib/opco-pec/calcul';
import { OPCO_PEC_AUTEUR_VALIDATION } from '@/lib/opco-pec/copy';
import {
  assurerReferentielOpcoPec,
  chargerReglageOpcoPec,
  chargerReglesOpcoPec,
} from '@/lib/opco-pec/store';
import type { OpcoPecReglage, OpcoPecRegle, OpcoPecStatut } from '@/lib/opco-pec/types';

const STATUTS: readonly OpcoPecStatut[] = ['brouillon', 'a_confirmer', 'validee', 'expiree'];

function asRegle(input: unknown): OpcoPecRegle {
  if (!input || typeof input !== 'object') {
    throw new Error('Règle invalide');
  }
  const row = input as OpcoPecRegle;
  if (!row.id || !STATUTS.includes(row.statut)) {
    throw new Error('Identifiant ou statut manquant');
  }
  return row;
}

async function historiser(
  regle: OpcoPecRegle,
  action: string,
  auteur: string,
): Promise<void> {
  const supabase = createAdminClient();
  await supabase.from('opco_pec_historique').insert({
    regle_id: regle.id,
    payload: regle,
    statut: regle.statut,
    action,
    auteur,
  });
}

export async function listerAdminOpcoPec() {
  await assurerReferentielOpcoPec();
  const supabase = createAdminClient();
  const [regles, reglage, historique, alertes] = await Promise.all([
    chargerReglesOpcoPec(),
    chargerReglageOpcoPec(),
    supabase
      .from('opco_pec_historique')
      .select('id, regle_id, statut, action, auteur, created_at')
      .order('created_at', { ascending: false })
      .limit(40),
    supabase
      .from('opco_pec_alertes')
      .select('id, source_url, message, brouillon_regle_id, created_at, traitee')
      .order('created_at', { ascending: false })
      .limit(20),
  ]);
  return {
    regles,
    reglage,
    historique: historique.data ?? [],
    alertes: alertes.data ?? [],
  };
}

export async function enregistrerRegleOpcoPec(
  input: unknown,
  auteur: string,
  action: string,
): Promise<OpcoPecRegle> {
  const regle = asRegle(input);
  const supabase = createAdminClient();
  const { error } = await supabase.from('opco_pec_regles').upsert({
    id: regle.id,
    payload: regle,
    statut: regle.statut,
    updated_at: new Date().toISOString(),
    updated_by: auteur,
  });
  if (error) throw new Error(error.message);
  await historiser(regle, action, auteur);
  return regle;
}

export async function validerRegleOpcoPec(id: string, auteur: string): Promise<OpcoPecRegle> {
  const regles = await chargerReglesOpcoPec();
  const actuelle = regles.find((item) => item.id === id);
  if (!actuelle) throw new Error('Règle introuvable');
  if (actuelle.dispositif !== 'pdc') {
    throw new Error('Seules les règles du plan de développement des compétences peuvent être validées.');
  }
  if (
    actuelle.plafondHoraireStagiaireHt == null &&
    actuelle.budgetAnnuelHt == null &&
    actuelle.plafondJournalierHt == null
  ) {
    throw new Error('Impossible de valider une règle sans montant.');
  }
  return enregistrerRegleOpcoPec(
    {
      ...actuelle,
      statut: 'validee',
      auteurValidation: auteur || OPCO_PEC_AUTEUR_VALIDATION,
      dateVerification: new Date().toISOString().slice(0, 10),
    },
    auteur,
    'validation',
  );
}

export async function enregistrerReglageOpcoPec(
  reglage: OpcoPecReglage,
  auteur: string,
): Promise<OpcoPecReglage> {
  const supabase = createAdminClient();
  const { error } = await supabase.from('opco_pec_reglages').upsert({
    id: 'default',
    ofc_subrogation_fse: false,
    atlas_2026_valide: reglage.atlas2026Valide,
    updated_at: new Date().toISOString(),
    updated_by: auteur,
  });
  if (error) throw new Error(error.message);
  return reglage;
}

export async function dupliquerStructure2028(auteur: string): Promise<number> {
  const regles = await chargerReglesOpcoPec();
  const existants = new Set(regles.map((item) => item.id));
  let creees = 0;
  for (const regle of regles) {
    if (regle.annee !== 2027) continue;
    if (regle.dispositif !== 'pdc') continue;
    const id = regle.id.replaceAll('2027', '2028');
    if (existants.has(id)) continue;
    const clone: OpcoPecRegle = {
      ...regle,
      id,
      annee: 2028,
      debutValidite: '2028-01-01',
      finValidite: '2028-12-31',
      plafondHoraireStagiaireHt: null,
      plafondHoraireGroupeHt: null,
      plafondJournalierHt: null,
      budgetAnnuelHt: null,
      budgetAnnuelApldHt: null,
      plafondRemunerationHoraireHt: null,
      fraisAnnexesPourcent: null,
      fraisAnnexesMaxHt: null,
      tauxFinancement: null,
      tauxComplementBranche: null,
      fraisGestionPourcent: null,
      statut: 'brouillon',
      auteurValidation: null,
      notes: 'Structure 2028 dupliquée sans montants. À compléter après publication.',
    };
    await enregistrerRegleOpcoPec(clone, auteur, 'duplication-2028');
    creees += 1;
  }
  return creees;
}

export async function previsualiserPecOpco(entree: {
  dateDebut: string;
  activite: 'batiment' | 'travaux-publics' | 'negoce' | 'bureau-etudes' | 'economiste';
  effectifSalaries: number;
  dureeHeures: number;
  stagiaires: number;
  modalite: 'intra' | 'collective';
  coutPedagogiqueHt: number;
}) {
  const [regles, reglage] = await Promise.all([
    chargerReglesOpcoPec(),
    chargerReglageOpcoPec(),
  ]);
  return calculerPecOpco({
    ...entree,
    usagePublic: false,
    regles,
    reglage,
  });
}

export async function marquerAlerteTraitee(id: string): Promise<void> {
  const supabase = createAdminClient();
  await supabase.from('opco_pec_alertes').update({ traitee: true }).eq('id', id);
}
