/**
 * Meta title & description des fiches `/formateurs/[slug]` — modèle §9 brief refonte.
 *
 * Title : `[Prénom Nom] | Formateur IA BTP – [Spécialité]` (Formatrice pour Laure ;
 * variante « et » pour Manuel Gomez, comme l’exemple du brief).
 *
 * Description : « Découvrez [Prénom Nom], [formateur|formatrice] IA spécialisé(e) dans [expertise].
 * Formations pour les PME du BTP en [zones]. »
 *
 * Experts métiers (hors catalogue IA NIV) : pas de « IA » dans le title — fait exact.
 */
import type { FormateurId } from '@/lib/formateurs/types';

export type FormateurProfileSeoMeta = {
  readonly title: string;
  readonly description: string;
};

/** Meta description — multi-zones (≤ 160 car. avec phrase modèle §9). */
const ZONES_IA_META = 'Île-de-France et métropoles' as const;

const ZONE_IDF_META = 'présentiel en Île-de-France' as const;

export const LAURE_OLIVIE_PROFILE_SEO = {
  title: 'Laure Olivié | Formatrice IA BTP – DCE et chantier',
  description:
    'Découvrez Laure Olivié, formatrice IA spécialisée dans les DCE et la conduite de travaux. Formations ChatGPT BTP pour les PME du bâtiment en Île-de-France.',
} as const satisfies FormateurProfileSeoMeta;

export const MANUEL_GOMEZ_PROFILE_SEO = {
  title: 'Manuel Gomez | Formateur IA BTP et travaux publics',
  description:
    `Découvrez Manuel Gomez, formateur IA spécialisé dans les travaux publics et les appels d’offres. Formations pour les PME du BTP en ${ZONES_IA_META}.`,
} as const satisfies FormateurProfileSeoMeta;

export const LOUIS_NDAM_PROFILE_SEO = {
  title: 'Louis Ndam | Formateur IA BTP – pilotage de projet',
  description:
    `Découvrez Louis Ndam, formateur IA spécialisé dans le pilotage de projet et le reporting. Formations pour les PME du BTP en ${ZONES_IA_META}.`,
} as const satisfies FormateurProfileSeoMeta;

export const CHRISTOPHE_DELGERY_PROFILE_SEO = {
  title: 'Christophe Delgery | Formateur IA BTP – appels d’offres',
  description:
    `Découvrez Christophe Delgery, formateur IA spécialisé dans les appels d’offres et la conformité. Formations pour les PME du BTP en ${ZONES_IA_META}.`,
} as const satisfies FormateurProfileSeoMeta;

export const MARC_DELCOURT_PROFILE_SEO = {
  title: 'Marc Delcourt | Formateur BTP – gestion de PME',
  description:
    `Découvrez Marc Delcourt, formateur spécialisé dans le prix de revient et la trésorerie des PME. Formations pour les PME du BTP en ${ZONE_IDF_META}.`,
} as const satisfies FormateurProfileSeoMeta;

export const THOMAS_GARNIER_PROFILE_SEO = {
  title: 'Thomas Garnier | Formateur BTP – devis et appels d’offres',
  description:
    `Découvrez Thomas Garnier, formateur spécialisé dans le devis et les appels d’offres BTP. Formations pour les PME du bâtiment en ${ZONE_IDF_META}.`,
} as const satisfies FormateurProfileSeoMeta;

export const FORMATEUR_PROFILE_SEO_BY_ID: Readonly<
  Record<FormateurId, FormateurProfileSeoMeta>
> = {
  'laure-olivie': LAURE_OLIVIE_PROFILE_SEO,
  'manuel-gomez': MANUEL_GOMEZ_PROFILE_SEO,
  'louis-ndam': LOUIS_NDAM_PROFILE_SEO,
  'christophe-delgery': CHRISTOPHE_DELGERY_PROFILE_SEO,
  'marc-delcourt': MARC_DELCOURT_PROFILE_SEO,
  'thomas-garnier': THOMAS_GARNIER_PROFILE_SEO,
};

const FORMATEUR_PROFILE_SEO_BY_SLUG: Readonly<Record<string, FormateurProfileSeoMeta>> = {
  'laure-olivie': LAURE_OLIVIE_PROFILE_SEO,
  'manuel-gomez': MANUEL_GOMEZ_PROFILE_SEO,
  'louis-ndam': LOUIS_NDAM_PROFILE_SEO,
  'christophe-delgery': CHRISTOPHE_DELGERY_PROFILE_SEO,
  'marc-delcourt': MARC_DELCOURT_PROFILE_SEO,
  'thomas-garnier': THOMAS_GARNIER_PROFILE_SEO,
};

export function getFormateurProfileSeoBySlug(
  slug: string,
): FormateurProfileSeoMeta | undefined {
  return FORMATEUR_PROFILE_SEO_BY_SLUG[slug];
}