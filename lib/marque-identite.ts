/**
 * Marque commerciale vs entité exploitante — source unique UI / SEO / schémas.
 * Affichage public : « organisme de formation Laure Olivié » (sans raison sociale).
 * Juridique détaillé (SIRET, RCS) : `lib/ofc-identite.ts` · pages légales.
 */
/** Dénomination commerciale présentée aux visiteurs. */
export const MARQUE_COMMERCIALE = 'Laure Olivié' as const;

/** Libellé public unique de l’organisme (site vitrine, fiches, GEO). */
export const ORGANISME_FORMATION_LIBELLE = 'organisme de formation Laure Olivié' as const;

/** Variante avec Qualiopi — blocs En bref, pieds de fiche. */
export const ORGANISME_FORMATION_QUALIOPI = `${ORGANISME_FORMATION_LIBELLE}, certifié Qualiopi` as const;

/** Mention discrète footer / pages institutionnelles. */
export const MENTION_MARQUE_EXPLOITANTE =
  `${MARQUE_COMMERCIALE} — ${ORGANISME_FORMATION_QUALIOPI}, spécialisé en intelligence artificielle appliquée au BTP.` as const;

/** Formulation courte — catalogue, FAQ, blocs « En bref ». */
export function formatOrganismeQualiopiCourt(): string {
  return ORGANISME_FORMATION_QUALIOPI;
}

/** Ligne contact / pied de fiche — marque + Qualiopi. */
export function formatMarqueAvecReferencesAdmin(): string {
  return `${MARQUE_COMMERCIALE} · organisme certifié Qualiopi`;
}

/** FAQ financement — variante « situation » (pages métiers). */
export const FAQ_FINANCEMENT_QUALIOPI_SITUATION =
  `${ORGANISME_FORMATION_QUALIOPI} (enregistré Constructys). Le financement dépend de votre situation et des règles du plan de développement des compétences — étude de dossier au cas par cas.` as const;

/** FAQ financement — variante « employeur ». */
export const FAQ_FINANCEMENT_QUALIOPI_EMPLOYEUR =
  `${ORGANISME_FORMATION_QUALIOPI} (enregistré Constructys). Le financement dépend de l'employeur et des règles du plan de développement des compétences — étude de dossier au cas par cas.` as const;

/** FAQ financement — variante « branche / PME » (dirigeants). */
export const FAQ_FINANCEMENT_QUALIOPI_BRANCHE =
  `${ORGANISME_FORMATION_QUALIOPI} (enregistré Constructys). Le financement dépend de votre branche, de la taille de l'entreprise et des dispositifs (plan de développement des compétences, etc.). Nous étudions votre dossier avec vous.` as const;

/** Pied de fiche formation — identité administrative compacte (SIRET/NDA ajoutés côté page). */
export function formatPiedFicheQualiopiIdentite(): string {
  return `${MARQUE_COMMERCIALE} · Organisme certifié Qualiopi`;
}