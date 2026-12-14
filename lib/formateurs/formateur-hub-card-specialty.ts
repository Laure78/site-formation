import type { FormateurId, FormateurProfile } from '@/lib/formateurs/types';

/** Savoir-faire + cas d’usage — cartes hub /formateurs (aligné plaquette équipe). */
export type FormateurHubCardExpertise = {
  savoirFaire: string;
  casUsage: string;
};

const HUB_CARD_EXPERTISE: Readonly<Record<FormateurId, FormateurHubCardExpertise>> = {
  'christophe-delgery': {
    savoirFaire: 'Ingénieur (Centrale Méditerranée), spécialiste BTP',
    casUsage:
      'Logistique et IA — appels d’offres, conformité, CCTP et suivi de chantier',
  },
  'manuel-gomez': {
    savoirFaire: 'Dirigeant d’une entreprise de travaux publics',
    casUsage: 'Ancien conducteur de travaux',
  },
  'louis-ndam': {
    savoirFaire: 'Formateur IA et management de projet',
    casUsage: 'Plus de dix ans de pilotage de projets complexes',
  },
  'laure-olivie': {
    savoirFaire: 'Fondatrice et coordinatrice pédagogique',
    casUsage:
      '7 ans d’expérience dans le BTP, ancienne dirigeante d’une entreprise de travaux publics',
  },
  'thomas-garnier': {
    savoirFaire: 'Ancien chargé d’affaires BTP',
    casUsage: 'Devis et mémoires techniques',
  },
  'marc-delcourt': {
    savoirFaire: 'Ancien dirigeant d’entreprise de travaux publics',
    casUsage: 'Gestion de PME',
  },
};

export function formateurHubCardExpertise(formateur: FormateurProfile): FormateurHubCardExpertise {
  const mapped = HUB_CARD_EXPERTISE[formateur.id];
  if (mapped) return mapped;
  return {
    savoirFaire: formateur.intitule,
    casUsage: formateur.specialites.slice(0, 3).join(' · ') || formateur.parcours,
  };
}

/**
 * Libellé liste — prénom + nom affiché + description (plaquette / bandeau équipe).
 * Affichage public : Laure Olivié en toutes lettres ; autres formateurs = initiale du nom (ex. Manuel G.).
 */
export function formateurHubCardListLabel(formateur: FormateurProfile): string {
  const { savoirFaire, casUsage } = formateurHubCardExpertise(formateur);
  const nom =
    formateur.id === 'laure-olivie'
      ? formateur.nom.toLocaleUpperCase('fr-FR')
      : formateur.nom;
  return `${formateur.prenom} ${nom} — ${savoirFaire}${casUsage ? ` — ${casUsage}` : ''}`;
}

export function formateurHubCardSpecialty(formateur: FormateurProfile): string {
  const { savoirFaire, casUsage } = formateurHubCardExpertise(formateur);
  return `${savoirFaire} — ${casUsage}`;
}