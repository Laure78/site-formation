/**
 * Meta title & description des fiches `/formateurs/[slug]` — modèle §9 brief refonte.
 *
 * Title : `[Prénom Nom] | Formateur IA BTP – [Spécialité]` (Formatrice pour Laure ;
 * variante « et » pour Manuel G., comme l’exemple du brief).
 *
 * Description : « [Prénom Nom], [formateur|formatrice] IA spécialisé(e) [expertise].
 * Forme les PME du BTP en [zones]. »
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
    'Formatrice IA bâtiment, ancienne dirigeante ALIA BTP. ChatGPT et Claude pour PME du BTP, présentiel : Paris 12e et intra IDF, métropoles sur demande.',
} as const satisfies FormateurProfileSeoMeta;

export const MANUEL_GOMEZ_PROFILE_SEO = {
  title: 'Manuel G. | Formateur IA BTP et travaux publics',
  description:
    `Manuel G., formateur IA spécialisé travaux publics et appels d’offres. Forme les PME du BTP en présentiel en Île-de-France et en métropoles.`,
} as const satisfies FormateurProfileSeoMeta;

export const LOUIS_NDAM_PROFILE_SEO = {
  title: 'Louis N. | Formateur IA BTP & management de projet',
  description:
    `Louis N., formateur IA spécialisé pilotage de projet et reporting BTP. Forme les PME du bâtiment en présentiel en ${ZONES_IA_META}.`,
} as const satisfies FormateurProfileSeoMeta;

export const CHRISTOPHE_DELGERY_PROFILE_SEO = {
  title: 'Christophe D. | Formateur IA BTP et automatisation',
  description:
    'Christophe D., ingénieur et formateur IA BTP spécialisé en appels d’offres, conformité documentaire, automatisation n8n et agents IA.',
} as const satisfies FormateurProfileSeoMeta;

export const MARC_DELCOURT_PROFILE_SEO = {
  title: 'Marc D. | Formateur BTP – gestion de PME',
  description:
    `Marc D., formateur spécialisé prix de revient et trésorerie des PME du BTP. Formations en présentiel, intra IDF et métropoles sur demande, Qualiopi.`,
} as const satisfies FormateurProfileSeoMeta;

export const FORMATEUR_PROFILE_SEO_BY_ID: Readonly<
  Record<FormateurId, FormateurProfileSeoMeta>
> = {
  'laure-olivie': LAURE_OLIVIE_PROFILE_SEO,
  'manuel-gomez': MANUEL_GOMEZ_PROFILE_SEO,
  'louis-ndam': LOUIS_NDAM_PROFILE_SEO,
  'christophe-delgery': CHRISTOPHE_DELGERY_PROFILE_SEO,
  'marc-delcourt': MARC_DELCOURT_PROFILE_SEO,
};

const FORMATEUR_PROFILE_SEO_BY_SLUG: Readonly<Record<string, FormateurProfileSeoMeta>> = {
  'laure-olivie': LAURE_OLIVIE_PROFILE_SEO,
  'manuel-gomez': MANUEL_GOMEZ_PROFILE_SEO,
  'manuel-g': MANUEL_GOMEZ_PROFILE_SEO,
  'louis-ndam': LOUIS_NDAM_PROFILE_SEO,
  'louis-n': LOUIS_NDAM_PROFILE_SEO,
  'christophe-delgery': CHRISTOPHE_DELGERY_PROFILE_SEO,
  'christophe-d': CHRISTOPHE_DELGERY_PROFILE_SEO,
  'marc-delcourt': MARC_DELCOURT_PROFILE_SEO,
  'marc-d': MARC_DELCOURT_PROFILE_SEO,
};

export function getFormateurProfileSeoBySlug(
  slug: string,
): FormateurProfileSeoMeta | undefined {
  return FORMATEUR_PROFILE_SEO_BY_SLUG[slug];
}