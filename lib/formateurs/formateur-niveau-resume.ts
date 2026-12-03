/**
 * Résumé tarif/durée par niveau catalogue — aligné grille OFC (pas accueilDuree niveau 2).
 */
import type { FormationNiveau } from '@/data/formations';
import { formationNiveauOfficielLabel } from '@/lib/formation-niveaux-officiels';
import { getFormationNiveauIaDefinition } from '@/lib/formations-niveaux-ia';
import {
  libelleTarifParticipantCatalogue,
  TARIF_PARTICIPANT_NIV01_HT,
  TARIF_PARTICIPANT_NIV02_HT,
  TARIF_PARTICIPANT_NIV10_14H_HT,
} from '@/lib/tarifs-catalogue-participant';

const DUREE_NIVEAU_CATALOGUE: Readonly<Record<FormationNiveau, string>> = {
  1: '4 h',
  2: '7 h',
  3: '14 h',
};

const TARIF_HT_NIVEAU: Readonly<Record<FormationNiveau, number>> = {
  1: TARIF_PARTICIPANT_NIV01_HT,
  2: TARIF_PARTICIPANT_NIV02_HT,
  3: TARIF_PARTICIPANT_NIV10_14H_HT,
};

export function formateurNiveauResumeLabel(niveau: FormationNiveau): string {
  const duree = DUREE_NIVEAU_CATALOGUE[niveau];
  const tarif = libelleTarifParticipantCatalogue(TARIF_HT_NIVEAU[niveau]);
  const label = formationNiveauOfficielLabel(niveau);
  const accroche = getFormationNiveauIaDefinition(niveau).sousTitre;
  return `${label} — ${accroche} — ${duree} — ${tarif} HT / participant`;
}