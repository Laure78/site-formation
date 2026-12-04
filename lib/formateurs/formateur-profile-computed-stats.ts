/**
 * Indicateurs chiffrés fiche formateur — dérivés des affectations catalogue (pas de valeurs en dur).
 */
import type { FormationNiveau } from '@/data/formations';
import type { FormateurProfile } from '@/lib/formateurs/types';
import {
  getFormateurFormationLinks,
  getFormateurModuleLinks,
} from '@/lib/formateurs/get-formateurs';
import { formationNiveauOfficielLabel } from '@/lib/formation-niveaux-officiels';
import {
  getFormateurInterventionNiveaux,
  getFormateurZonesIntervention,
} from '@/lib/formateurs/ia-formateurs-config';

export type FormateurProfileComputedStats = {
  formationCount: number;
  formationCountLabel: string;
  niveauxLabel: string;
  zoneCount: number;
  zoneCountLabel: string;
};

function niveauxSummaryLabel(niveaux: readonly FormationNiveau[]): string {
  if (niveaux.length === 0) return 'Modules parcours métiers';
  if (niveaux.length === 1) return formationNiveauOfficielLabel(niveaux[0]);
  const sorted = [...niveaux].sort((a, b) => a - b);
  const min = sorted[0]!;
  const max = sorted[sorted.length - 1]!;
  if (min === max) return formationNiveauOfficielLabel(min);
  return `Niveaux ${min} à ${max}`;
}

export function getFormateurProfileComputedStats(
  formateur: FormateurProfile,
  at: Date = new Date(),
): FormateurProfileComputedStats {
  const formationLinks = getFormateurFormationLinks(formateur, at);
  const moduleLinks = getFormateurModuleLinks(formateur, { includeOuverture2027: true });
  const formationCount = formationLinks.length > 0 ? formationLinks.length : moduleLinks.length;

  const niveaux = getFormateurInterventionNiveaux(formateur);
  let zones = getFormateurZonesIntervention(formateur);
  if (zones.length === 0 && moduleLinks.length > 0) {
    zones = ['idf'];
  }

  const formationCountLabel =
    formationCount === 0
      ? 'Formations sur demande'
      : `${formationCount} formation${formationCount > 1 ? 's' : ''}`;

  const zoneCount = zones.length;
  const zoneCountLabel =
    zoneCount === 0
      ? 'Île-de-France'
      : zoneCount === 1
        ? '1 zone d’intervention'
        : `${zoneCount} zones d’intervention`;

  return {
    formationCount,
    formationCountLabel,
    niveauxLabel: niveauxSummaryLabel(niveaux),
    zoneCount: zoneCount > 0 ? zoneCount : 1,
    zoneCountLabel,
  };
}