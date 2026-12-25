'use server';

import { revalidatePath } from 'next/cache';
import { requireAdminAccess } from '@/lib/admin-access';
import {
  dupliquerStructure2028,
  enregistrerReglageOpcoPec,
  enregistrerRegleOpcoPec,
  marquerAlerteTraitee,
  previsualiserPecOpco,
  validerRegleOpcoPec,
} from '@/lib/opco-pec/admin-ops';
import { LINKS } from '@/lib/internal-links';
import type { OpcoPecReglage } from '@/lib/opco-pec/types';

async function auteurAdmin(): Promise<string> {
  const access = await requireAdminAccess();
  if (!access.ok) throw new Error('Accès refusé');
  return access.email;
}

function revalidatePec() {
  revalidatePath(LINKS.adminPecOpco);
  revalidatePath('/simulateur-cout-formation-ia-btp');
  revalidatePath('/financement-formation');
}

export async function sauverReglePecOpcoAction(formData: FormData) {
  const auteur = await auteurAdmin();
  const raw = String(formData.get('payload') ?? '');
  const parsed = JSON.parse(raw) as unknown;
  await enregistrerRegleOpcoPec(parsed, auteur, 'saisie');
  revalidatePec();
}

export async function importerDocumentPecOpcoAction(formData: FormData) {
  const auteur = await auteurAdmin();
  const url = String(formData.get('url') ?? '').trim();
  const document = String(formData.get('document') ?? '').trim();
  const extrait = String(formData.get('extrait') ?? '').trim();
  const page = String(formData.get('page') ?? '').trim() || 'à préciser';
  if (!url || !extrait) throw new Error('URL et extrait obligatoires');
  const id = `import-${Date.now()}`;
  await enregistrerRegleOpcoPec(
    {
      id,
      opco: String(formData.get('opco') ?? 'Constructys'),
      annee: Number(formData.get('annee') ?? 2027),
      branche: String(formData.get('branche') ?? 'batiment'),
      idcc: null,
      effectifMin: Number(formData.get('effectifMin') ?? 1),
      effectifMax: Number(formData.get('effectifMax') ?? 10),
      dispositif: 'pdc',
      categorieFormation: 'toutes',
      plafondHoraireStagiaireHt: null,
      plafondHoraireGroupeHt: null,
      plafondJournalierHt: null,
      budgetAnnuelHt: null,
      budgetAnnuelApldHt: null,
      horsBudgetPossible: false,
      plafondRemunerationHoraireHt: null,
      remunerationEffectifMax: null,
      fraisAnnexesPourcent: null,
      fraisAnnexesMaxHt: null,
      tauxFinancement: null,
      tauxComplementBranche: null,
      fraisGestionPourcent: null,
      dureeMinHeures: null,
      dureeMaxHeures: null,
      dossiersMaxParAn: null,
      delaiDepotJours: null,
      subrogation: null,
      debutValidite: `${formData.get('annee') ?? 2027}-01-01`,
      finValidite: `${formData.get('annee') ?? 2027}-12-31`,
      sources: [{ url, document: document || url, page, extrait }],
      dateVerification: new Date().toISOString().slice(0, 10),
      statut: 'brouillon',
      auteurValidation: null,
      notes: 'Import document officiel — brouillon, sans activation.',
    },
    auteur,
    'import',
  );
  revalidatePec();
}

export async function validerReglePecOpcoAction(formData: FormData) {
  const auteur = await auteurAdmin();
  await validerRegleOpcoPec(String(formData.get('id') ?? ''), auteur);
  revalidatePec();
}

export async function sauverReglagePecOpcoAction(formData: FormData) {
  const auteur = await auteurAdmin();
  const reglage: OpcoPecReglage = {
    ofcSubrogationFse: formData.get('ofcSubrogationFse') === 'on',
    atlas2026Valide: formData.get('atlas2026Valide') === 'on',
  };
  await enregistrerReglageOpcoPec(reglage, auteur);
  revalidatePec();
}

export async function dupliquer2028PecOpcoAction() {
  const auteur = await auteurAdmin();
  await dupliquerStructure2028(auteur);
  revalidatePec();
}

export async function previsualiserPecOpcoAction(formData: FormData) {
  await auteurAdmin();
  return previsualiserPecOpco({
    dateDebut: String(formData.get('dateDebut') ?? '2027-03-10'),
    activite: String(formData.get('activite') ?? 'batiment') as
      | 'batiment'
      | 'travaux-publics'
      | 'negoce'
      | 'bureau-etudes'
      | 'economiste',
    effectifSalaries: Number(formData.get('effectifSalaries') ?? 8),
    dureeHeures: Number(formData.get('dureeHeures') ?? 7),
    stagiaires: Number(formData.get('stagiaires') ?? 5),
    modalite: String(formData.get('modalite') ?? 'intra') as 'intra' | 'collective',
    coutPedagogiqueHt: Number(formData.get('coutPedagogiqueHt') ?? 1550),
    dispositif: formData.get('dispositif') === 'fse-plus' ? 'fse-plus' : 'pdc',
  });
}

export async function marquerAlertePecOpcoAction(formData: FormData) {
  await auteurAdmin();
  await marquerAlerteTraitee(String(formData.get('id') ?? ''));
  revalidatePec();
}
