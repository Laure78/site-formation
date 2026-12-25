/**
 * SEO — hub /parcours-metiers et 7 fiches /formations/parcours/*.
 * Titres via `buildTitle` (suffixe « | Laure Olivié » inclus dans titleAbsolute).
 */
import type { ParcoursId } from '@/data/catalogue-2027';
import type { ParcoursComputed } from '@/data/catalogue-2027/parcours';
import { libelleDureeParcoursHeures } from '@/data/catalogue-2027/parcours';
import { buildTitle, META_DESCRIPTION_MAX_LENGTH } from '@/utils/metadata';

export const PARCOURS_METIERS_HUB_SEO = {
  titleSegment: 'Parcours métiers IA BTP pour PME',
  description:
    'Parcours métiers IA BTP en IDF : formation PME bâtiment et travaux publics, modules à la carte ou parcours complet. Rendez-vous découverte gratuit.',
} as const;

export type ParcoursSeoPack = {
  titleSegment: string;
  description: string;
  keywords: string;
  /** Description factuelle pour JSON-LD Course (≤ ~300 car. utile). */
  schemaDescription: string;
};

export const PARCOURS_SEO_BY_ID: Record<ParcoursId, ParcoursSeoPack> = {
  'dirigeant-pme-btp': {
    titleSegment: 'IA dirigeant PME BTP · pilotage entreprise',
    description:
      'Formation IA dirigeant PME BTP : marges, trésorerie et pilotage d’entreprise. Présentiel Île-de-France.',
    keywords:
      'formation IA dirigeant BTP, IA PME bâtiment, pilotage entreprise, marges chantier, trésorerie, ChatGPT BTP',
    schemaDescription:
      'Parcours modulaire pour dirigeants et associés de PME du bâtiment : prix, marges, trésorerie, management et déploiement IA. Présentiel Île-de-France, tarifs au module.',
  },
  'charge-affaires-btp': {
    titleSegment: 'IA chargé d’affaires BTP · devis et AO',
    description:
      'Formation IA chargé d’affaires BTP : devis, DCE, mémoire technique et appels d’offres. Présentiel IDF.',
    keywords:
      'formation IA chargé d’affaires, devis BTP ChatGPT, DCE, mémoire technique, appels d’offres travaux',
    schemaDescription:
      'Parcours pour chargés d’affaires et commerciaux BTP : chiffrage, négociation, marchés publics, mémoire technique et suivi d’affaires avec l’IA. Tarifs par module.',
  },
  'conducteur-de-travaux': {
    titleSegment: 'Parcours IA conducteur de travaux 24 h',
    description:
      'Parcours IA conducteur de travaux : 6 modules, 24 h en présentiel Île-de-France. Planning, CR, réception. Ouverture 2027. Rendez-vous découverte gratuit.',
    keywords:
      'parcours IA conducteur de travaux, planning chantier IA, compte rendu chantier, réception travaux, BTP',
    schemaDescription:
      'Parcours conducteur de travaux : préparation et suivi de chantier, planning, CR, coordination jusqu’à la réception. Modules en présentiel IDF, prix au module.',
  },
  'assistant-de-gestion-btp': {
    titleSegment: 'IA assistant de gestion BTP · administratif',
    description:
      'Formation IA assistant de gestion BTP : administratif, facturation, relances et Excel. Présentiel IDF.',
    keywords:
      'formation IA assistant BTP, facturation, relances, administratif chantier, Excel BTP',
    schemaDescription:
      'Parcours assistants de gestion et fonctions support : facturation, relances, organisation documentaire et outils de suivi avec l’IA. Île-de-France, tarif unitaire par module.',
  },
  'referent-ia-btp': {
    titleSegment: 'Référent IA BTP · Claude et déploiement',
    description:
      'Formation référent IA BTP : Claude, déploiement des usages et applications métier. Présentiel IDF, Qualiopi.',
    keywords:
      'référent IA BTP, formation Claude BTP, déploiement IA entreprise, application métier BTP',
    schemaDescription:
      'Parcours référent IA : structuration des usages, Claude et ChatGPT, prototypes métier et plan de déploiement en PME du BTP. Modules facturés à l’unité.',
  },
  'maitre-oeuvre': {
    titleSegment: 'Parcours MOE : niveaux 1 à 3 en IA',
    description:
      'Parcours MOE niveaux 1 à 3 : initiation IA, usages documentaires et application métier. 25 h en présentiel Île-de-France, 1 080 € HT / participant. Qualiopi.',
    keywords:
      'parcours MOE niveaux 1 à 3, progression IA MOE, bureaux d’études, économistes construction, CCTP IA, présentiel Île-de-France',
    schemaDescription:
      'Parcours MOE : initiation IA, usages documentaires maîtrise d’œuvre et prototype d’application métier. 25 h, 3 modules, présentiel Île-de-France, 1 080 € HT / participant en session collective.',
  },
  'amo-btp': {
    titleSegment: 'Parcours IA AMO BTP · Île-de-France',
    description:
      'Parcours IA AMO BTP : initiation, assistance maîtrise d’ouvrage et appels d’offres. Présentiel IDF — réservez votre rendez-vous découverte gratuit.',
    keywords:
      'formation IA AMO, assistance maîtrise d’ouvrage, IA BTP, appels d’offres, MOA, présentiel Île-de-France',
    schemaDescription:
      'Parcours AMO/MOA : initiation IA (4 h), mission AMO et appels d’offres (7 h + 7 h) — 770 € HT / participant en session collective. Présentiel Île-de-France.',
  },
};

function clampMetaDescription(text: string): string {
  const t = text.trim().replace(/\s+/g, ' ');
  if (t.length <= META_DESCRIPTION_MAX_LENGTH) return t;
  const cut = t.slice(0, META_DESCRIPTION_MAX_LENGTH - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 120 ? cut.slice(0, lastSpace) : cut).trim()}.`;
}

export function parcoursMetiersHubTitle(): string {
  return buildTitle(PARCOURS_METIERS_HUB_SEO.titleSegment);
}

export function parcoursMetiersHubDescription(): string {
  return clampMetaDescription(PARCOURS_METIERS_HUB_SEO.description);
}

export function parcoursMetierPageTitle(id: ParcoursId): string {
  return buildTitle(PARCOURS_SEO_BY_ID[id].titleSegment);
}

/** H1 visible fiche parcours — aligné sur les requêtes métier (fil d’Ariane : `parcours.titre`). */
export const PARCOURS_METIER_PAGE_H1: Record<ParcoursId, string> = {
  'dirigeant-pme-btp': 'Formation IA dirigeant PME BTP. Des usages concrets pour piloter l’entreprise.',
  'charge-affaires-btp': 'Formation IA chargé d’affaires BTP. Des usages concrets du DCE au solde.',
  'conducteur-de-travaux': 'Parcours IA conducteur de travaux. Six modules, ouverture 2027.',
  'assistant-de-gestion-btp': 'Formation IA assistant de gestion BTP. Des usages concrets au quotidien.',
  'referent-ia-btp': 'Formation référent IA BTP. Un cadre pour déployer les usages.',
  'maitre-oeuvre': 'Parcours MOE. Une progression IA des niveaux 1 à 3.',
  'amo-btp': 'Formation IA AMO bâtiment. Des usages concrets pour piloter les intervenants.',
};

export function parcoursMetierPageH1(id: ParcoursId): string {
  return PARCOURS_METIER_PAGE_H1[id];
}

export const PARCOURS_MOE_OPEN_GRAPH = {
  title: 'Parcours MOE : niveaux 1 à 3 en IA',
  description:
    'Progression IA MOE : initiation, usages documentaires et prototype métier — trois modules, 25 h, 1 080 € HT / participant, présentiel Île-de-France.',
} as const;

export function parcoursMetierPageDescription(p: ParcoursComputed): string {
  const pack = PARCOURS_SEO_BY_ID[p.id];
  if (p.id === 'conducteur-de-travaux' || p.id === 'maitre-oeuvre') {
    return clampMetaDescription(pack.description);
  }
  const duree = libelleDureeParcoursHeures(p.dureeHeures);
  const withFacts = `${pack.description} ${duree}, ${p.prixInterHt} € HT le parcours — ouverture 2027.`;
  return clampMetaDescription(withFacts);
}
