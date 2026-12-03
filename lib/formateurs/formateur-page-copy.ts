import {
  formatFormateurZonesLabel,
  getFormateurZonesIntervention,
  isIaHubFormateurId,
} from '@/lib/formateurs/ia-formateurs-config';
import type { FormateurProfile } from '@/lib/formateurs/types';

/** Bloc « En bref » — 2–3 phrases factuelles, citables (GEO). */
export function formateurProfileEnBref(formateur: FormateurProfile): string {
  const fullName = `${formateur.prenom} ${formateur.nom}`;
  const zones = getFormateurZonesIntervention(formateur);
  const geo =
    isIaHubFormateurId(formateur.id) && zones.length > 0
      ? `Interventions en présentiel : ${formatFormateurZonesLabel(zones)}.`
      : 'Formations en présentiel selon les zones annoncées.';
  return `${fullName} forme les professionnels du BTP pour OFC Création d’Entreprise (marque commerciale Laure Olivié), organisme certifié Qualiopi. ${formateur.intitule}. ${geo}`;
}