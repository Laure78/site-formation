/**
 * Formulations éditoriales — financement formations (Constructys / OPCO).
 * Ne pas promettre un financement garanti — toujours conditionner à l'éligibilité.
 */

import { LINKS } from '@/lib/internal-links';
import { SITE_FUNDING_COPY, SITE_PAYMENT_COPY } from '@/lib/site-config';

/**
 * Ancien libellé « 100 % » — conservé comme alias vers la formulation prudente
 * pour ne pas casser les imports, sans promesse absolue.
 */
export const FINANCEMENT_PRISE_EN_CHARGE_100_SELON_ELIGIBILITE =
  'Prise en charge possible par votre OPCO selon éligibilité, plafonds et accord de financement. Un reste à charge peut s’appliquer.';

/** Formulation SEO / badges — Constructys sans promesse de prise en charge. */
export const FINANCEMENT_CONSTRUCTYS_FORMULATION =
  'Finançable par Constructys selon éligibilité';

/** Formulation prudente — paragraphes juridiques détaillés, pages financement et tarifs */
export const FINANCEMENT_FORMULATION_PRUDENTE =
  `${FINANCEMENT_PRISE_EN_CHARGE_100_SELON_ELIGIBILITE} Plafonds selon barèmes Constructys, effectif et dossier en vigueur.`;

/** Formulation courte — meta, badges, accroches commerciales (sans promesse de 100 %). */
export const FINANCEMENT_FORMULATION_COURTE =
  'Financement OPCO possible selon éligibilité — un reste à charge peut s’appliquer.';

/** Formulation page catalogue `/formations` — alignée catalogue 2027. */
export const FINANCEMENT_FORMULATION_CATALOGUE = SITE_FUNDING_COPY.etudeFinancement;

/**
 * Mention courte avec lien (composant `MentionFinancement` variant="court").
 * Libellé demandé pour l’accueil et les remplacements hors L’essentiel / FINANCEMENT.
 */
export const FINANCEMENT_FORMULATION_COURTE_LIEN = 'Financement possible selon éligibilité';

/** Ancre lien interne vers le hub financement (sans « 100 % ») */
export const FINANCEMENT_PAGE_LINK_LABEL = 'financement et prise en charge des formations IA BTP';

/** Badge stats / cartes — libellé sans pourcentage absolu */
export const FINANCEMENT_STAT_LABEL = 'FINANCEMENT POSSIBLE';

/** Badge stats — valeur affichée (remplace « 100 % ») */
export const FINANCEMENT_STAT_VAL = 'OPCO';

/** Réponse FAQ type « est-ce finançable ? » */
export const FINANCEMENT_FAQ_FINANÇABLE_REPONSE = `${FINANCEMENT_FORMULATION_PRUDENTE} ${FINANCEMENT_FORMULATION_COURTE}`;

/** Renvoi éditorial — sans chiffre plafond en dur (barèmes évolutifs). */
export const FINANCEMENT_CONSTRUCTYS_PLAFONDS_RENVOI =
  'Plafonds et conditions selon les règles Constructys en vigueur — voir notre page financement Constructys formation IA pour le BTP.';

export const FINANCEMENT_CONSTRUCTYS_PLAFONDS_RENVOI_HTML = `Plafonds et conditions selon les règles Constructys en vigueur — voir notre page <a href="${LINKS.financementConstructys}">guide financement Constructys (barèmes et dossier)</a>.`;

/** Variante avec URL depuis {@link LINKS.financement}. */
export function formatFinancementConstructysPlafondsRenvoiHtml(): string {
  return `Plafonds et conditions selon les règles Constructys en vigueur — voir notre page <a href="${LINKS.financement}">${FINANCEMENT_PAGE_LINK_LABEL}</a>.`;
}

/** FAQ / landings — Constructys sans montant horaire en dur. */
export function formatFinancementConstructysFaqCourte(): string {
  return `${FINANCEMENT_FORMULATION_PRUDENTE} ${formatFinancementConstructysPlafondsRenvoiHtml()}`;
}

/** @deprecated Préférer {@link FINANCEMENT_CONSTRUCTYS_PLAFONDS_RENVOI}. */
export const FINANCEMENT_CONSTRUCTYS_PLAFONDS_COURT = FINANCEMENT_CONSTRUCTYS_PLAFONDS_RENVOI;

/**
 * Corps FAQ home / catalogue — partielle + lien page financement (selon éligibilité conservé).
 * Le href est injecté côté `lib/faq.ts` via LINKS.financement.
 */
export const FINANCEMENT_FAQ_PARTIELLE_CORPS =
  `Oui : ${FINANCEMENT_PRISE_EN_CHARGE_100_SELON_ELIGIBILITE} ${FINANCEMENT_CONSTRUCTYS_PLAFONDS_RENVOI}`;

/** Fiches catalogue — OPCO (hors précision Atlas des fiches MOE / AMO). */
export const FINANCEMENT_FICHE_CONSTRUCTYS =
  'Prise en charge OPCO (Atlas, Constructys, OPCO EP) selon éligibilité';

/** Fiches IA maîtrise d’œuvre et IA assistance à maîtrise d’ouvrage — OPCO Atlas (bureaux d’études, ingénierie, maîtrise d’œuvre). */
export const FINANCEMENT_FICHE_ATLAS =
  "Prise en charge OPCO (notamment Atlas pour les bureaux d'études, l'ingénierie et la maîtrise d'œuvre) selon éligibilité";

/** Sans subrogation — à ajouter sur toutes les fiches. */
export const FINANCEMENT_SANS_SUBROGATION =
  "sans subrogation : l'entreprise règle OFC puis se fait rembourser par son OPCO";

/** Règlement fiches — source unique `SITE_PAYMENT_COPY.acompteSolde`. */
export const REGLEMENT_FICHE_CATALOGUE = SITE_PAYMENT_COPY.acompteSolde;

/** Frais de déplacement du formateur — affiché sous le tarif des fiches catalogue. */
export const FRAIS_DEPLACEMENT_FORMATEUR =
  'Frais de déplacement du formateur en intra : frais réels, sur justificatifs, dans la limite du plafond indiqué au devis, en Île-de-France comme à Lyon, Bordeaux, Rennes et Nantes.';

export function financementFichePourRef(ref: string): string {
  const base =
    ref === 'NIV-05' || ref === 'NIV-11' ? FINANCEMENT_FICHE_ATLAS : FINANCEMENT_FICHE_CONSTRUCTYS;
  return `${base}, ${FINANCEMENT_SANS_SUBROGATION}`;
}
