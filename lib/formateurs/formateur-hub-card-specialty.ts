import type { FormateurId, FormateurProfile } from '@/lib/formateurs/types';

/** Accroches courtes — cartes hub /formateurs (dérivées des spécialités profil). */
const HUB_CARD_SPECIALTY: Readonly<Partial<Record<FormateurId, string>>> = {
  'christophe-delgery': 'Logistique et conformité',
  'manuel-gomez': 'Travaux publics et agents IA',
  'louis-ndam': 'Pilotage de projet',
  'laure-olivie': 'Appels d’offres et assistants IA',
  'thomas-garnier': 'Devis et chiffrage',
  'marc-delcourt': 'Gestion de PME',
};

export function formateurHubCardSpecialty(formateur: FormateurProfile): string {
  const mapped = HUB_CARD_SPECIALTY[formateur.id];
  if (mapped) return mapped;
  const first = formateur.specialites[0];
  if (first) return first;
  return formateur.intitule;
}