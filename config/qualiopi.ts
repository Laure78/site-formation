/**
 * Constantes Qualiopi — indicateurs, délais, version fiches.
 * Chiffres formés / note / répondants : source unique `PREUVES` (`lib/constants.ts`).
 */
import {
  PREUVES,
  PREUVES_MENTION_SOURCE,
  PREUVES_PERIODE,
  PREUVES_SATISFACTION_VALEUR,
  formatPreuvesMajLe,
} from '@/lib/constants';

export const QUALIOPI_STATS = {
  NOTE_MOYENNE: PREUVES.satisfaction,
  NOTE_MOYENNE_VALEUR: PREUVES_SATISFACTION_VALEUR,
  PERIODE_REFERENCE: PREUVES_PERIODE.label,
  NB_REPONDANTS: PREUVES.repondants,
  DATE_MAJ: PREUVES.majAt,
} as const;

export const QUALIOPI_FICHE_META = {
  /** Format JJ/MM/AAAA exigé par `assert-infos-reglementaires`. */
  updatedAt: formatPreuvesMajLe(PREUVES.majAt),
  version: 'V2026.1',
} as const;

export const QUALIOPI_MENTION_PERIMETRE =
  "La certification qualité a été délivrée au titre de la catégorie d'action suivante : ACTIONS DE FORMATION.";

/** Mention affichée sur les fiches formation catalogue (bas de page Qualiopi). */
export const QUALIOPI_MENTION_FICHE_FORMATION =
  'Certification qualité Qualiopi n° 520911-2 délivrée au titre de la catégorie : actions de formation.';

export const QUALIOPI_CERTIFICAT_PDF_LABEL = 'Télécharger notre certificat Qualiopi (PDF)';

export const QUALIOPI_NDA_MENTION_REGLEMENTAIRE =
  "Déclaration d'activité enregistrée sous le n° 11788515078 auprès du préfet de région d'Île-de-France. Cet enregistrement ne vaut pas agrément de l'État.";

export const QUALIOPI_ORGANISME_CERTIFIE = 'organisme certifié Qualiopi';

export const QUALIOPI_FORMATION_DISPENSEE =
  'formation dispensée par un organisme certifié Qualiopi';

export const QUALIOPI_FORMATIONS_DISPENSEES =
  'formations dispensées par un organisme certifié Qualiopi';

export const QUALIOPI_DELAI_ACCES_EXACT =
  "Délai moyen d'entrée en formation : 4 à 6 semaines en intra ; en session collective, inscription jusqu'à 15 jours calendaires avant la session, sous réserve des places disponibles (avec financement OPCO, le délai dépend de l'accord du financeur). Convocation adressée au moins 7 jours avant la session.";

export const QUALIOPI_MODALITES_ACCES_EXACT =
  "Modalités d'accès : inscription sur demande auprès d'OFC (analyse du besoin → devis → convention de formation → demande de prise en charge OPCO → convocation). Formation dispensée en présentiel uniquement : sessions collectives au 61 rue de Lyon, 75012 Paris, ou intra-entreprise dans vos locaux en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux.";

/** Aligné sur `CONTACT` (`lib/constants.ts`) — pas d’import pour éviter cycle config ↔ constants. */
export const QUALIOPI_ACCESSIBILITE_EXACT =
  "Accessibilité : chaque besoin d'aménagement est étudié au cas par cas. Référente handicap : Laure Olivié (contact@laureolivie.fr · 06 95 66 18 18) — à contacter en amont de l'inscription afin d'étudier ensemble les aménagements possibles (pédagogiques, matériels, organisationnels). Aucune solution n'est garantie avant cette étude.";

export const QUALIOPI_FINANCEMENT_FORMULATION =
  'Organisme certifié Qualiopi. Financement OPCO possible selon éligibilité.';

export const QUALIOPI_CERTIFICAT_REALISATION =
  "Certificat de réalisation et attestation de fin de formation délivrés à l'issue de la session.";

/** @deprecated Ancienne distinction BeWork — ne plus afficher sur le site. */
export const QUALIOPI_BEWORK_DISTINCTION =
  "Formation « Créer et héberger une application métier BTP avec l'IA » (organisme de formation Laure Olivié, Qualiopi). Financement OPCO possible selon éligibilité.";

export const QUALIOPI_SATISFACTION_SOURCING = PREUVES_MENTION_SOURCE;

export const QUALIOPI_DISCLAIMER_GAINS =
  "Résultats observés chez les entreprises que j'ai formées. Les gains varient selon l'organisation, les outils en place et le niveau de pratique.";
