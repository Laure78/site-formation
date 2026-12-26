/**
 * Dates de dernière mise à jour du contenu éditorial — source unique (YYYY-MM-DD).
 * Ne jamais utiliser `new Date()` pour définir la valeur affichée ou le JSON-LD.
 */

/** Date figée au format ISO calendaire. */
export type ContentUpdatedDate = `${number}-${string}-${string}`;

/** Pages piliers — clé = chemin absolu du site. */
export const PILLAR_PAGE_CONTENT_UPDATED_AT = {
  '/': '2026-12-25',
  '/formation-ia-btp': '2026-12-25',
  '/formations': '2026-12-26',
  '/simulateur-cout-formation-ia-btp': '2026-12-26',
  '/simulateur-roi-formation-ia-btp': '2026-12-25',
  '/ressources/bibliotheque-skills': '2026-12-26',
  '/formations/ia-batiment-travaux-publics': '2026-12-25',
  '/formation-ia-btp-ile-de-france': '2026-12-21',
  '/formation-ia-construction': '2026-12-21',
  '/formation-ia-paris': '2026-12-21',
  '/formation-ia-travaux-publics': '2026-12-21',
  '/claude-ai-btp': '2026-12-24',
  '/financement-constructys-formation-ia-btp': '2026-12-26',
  '/prendre-rdv': '2026-12-25',
  '/prendre-rendez-vous': '2026-09-16',
  '/a-propos': '2026-12-25',
  '/formations/ia-maitrise-oeuvre': '2026-12-25',
  '/formations/parcours/maitre-oeuvre': '2026-12-26',
  '/ia-compte-rendu-chantier': '2026-12-21',
  '/formations/ia-assistance-maitrise-ouvrage': '2026-12-25',
  '/formations/ia-appels-offre-btp': '2026-12-25',
  '/formations/ia-conduite-travaux-suivi-chantier': '2026-12-25',
  '/formations/maitriser-claude-ai-btp': '2026-12-25',
  '/formations/assistants-ia-personnalises-btp': '2026-12-25',
  '/formations/automatiser-ses-taches-ia-btp': '2026-12-25',
  '/formations/agents-ia-autonomes-btp': '2026-12-25',
  '/formations/developpement-web-ia-sans-coder': '2026-12-25',
  '/formation-ia-conducteur-de-travaux': '2026-12-25',
  '/formation-ia-rh-responsable-formation-btp': '2026-12-25',
  '/formation-ia-dirigeant-pme-btp': '2026-12-25',
  '/ressources/guide-maitrise-oeuvre-ia': '2026-12-25',
  '/formateurs': '2026-12-26',
  '/formateurs/marc-d': '2026-12-26',
  '/formateurs/manuel-g': '2026-12-18',
  '/formateurs/laure-olivie': '2026-12-18',
  '/formateurs/louis-n': '2026-12-18',
  '/formateurs/christophe-d': '2026-12-18',
  '/formation-ia-btp-bordeaux': '2026-12-21',
  '/formation-ia-btp-lyon': '2026-12-21',
  '/formation-ia-btp-nantes': '2026-12-21',
  '/formation-ia-btp-rennes': '2026-12-21',
} as const satisfies Record<string, ContentUpdatedDate>;

/** Fiches `/formateurs/[slug]` — alignées sur la source profils. */
export const FORMATEUR_PROFILE_CONTENT_UPDATED_AT: ContentUpdatedDate = '2026-12-18';

export type PillarPagePath = keyof typeof PILLAR_PAGE_CONTENT_UPDATED_AT;

export function getPillarPageContentUpdatedAt(path: PillarPagePath): ContentUpdatedDate {
  return PILLAR_PAGE_CONTENT_UPDATED_AT[path];
}

/** ISO 8601 avec fuseau Europe/Paris — JSON-LD `dateModified` / `datePublished`. */
export function contentUpdatedAtToSchemaIso(isoDate: ContentUpdatedDate | string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;
  return `${isoDate}T12:00:00+02:00`;
}

const MOIS_FR = [
  'janvier',
  'février',
  'mars',
  'avril',
  'mai',
  'juin',
  'juillet',
  'août',
  'septembre',
  'octobre',
  'novembre',
  'décembre',
] as const;

/** Libellé UI : « Mis à jour le 1er juin 2026 » — à partir d'une date figée en données. */
export function formatContentUpdatedLabel(isoDate: ContentUpdatedDate | string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return `Mis à jour le ${isoDate}`;

  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);
  const month = MOIS_FR[monthIndex] ?? match[2];
  const dayLabel = day === 1 ? '1er' : String(day);

  return `Mis à jour le ${dayLabel} ${month} ${year}`;
}

/** Date affichée pour un article blog — `dateModified` prioritaire sur `datePublished`. */
export function getBlogArticleContentUpdatedAt(
  datePublished: string,
  dateModified?: string
): ContentUpdatedDate {
  return (dateModified ?? datePublished) as ContentUpdatedDate;
}
