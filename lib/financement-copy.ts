/**
 * Formulations éditoriales — financement formations (Constructys / OPCO).
 * Ne pas promettre un financement garanti — toujours conditionner à l'éligibilité.
 */

import { LINKS } from '@/lib/internal-links';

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
export const FINANCEMENT_FORMULATION_CATALOGUE =
  'Une prise en charge OPCO peut être étudiée selon votre situation et les critères du financeur.';

/**
 * Mention courte avec lien (composant `MentionFinancement` variant="court").
 * Libellé demandé pour l’accueil et les remplacements hors L’essentiel / FINANCEMENT.
 */
export const FINANCEMENT_FORMULATION_COURTE_LIEN = 'Financement possible selon éligibilité';

/** Ancre lien interne vers la page financement (sans « 100 % ») */
export const FINANCEMENT_PAGE_LINK_LABEL = 'financement Constructys formation IA pour le BTP';

/** Badge stats / cartes — libellé sans pourcentage absolu */
export const FINANCEMENT_STAT_LABEL = 'FINANCEMENT POSSIBLE';

/** Badge stats — valeur affichée (remplace « 100 % ») */
export const FINANCEMENT_STAT_VAL = 'OPCO';

/** Réponse FAQ type « est-ce finançable ? » */
export const FINANCEMENT_FAQ_FINANÇABLE_REPONSE = `${FINANCEMENT_FORMULATION_PRUDENTE} ${FINANCEMENT_FORMULATION_COURTE}`;

/** Renvoi éditorial — sans chiffre plafond en dur (barèmes évolutifs). */
export const FINANCEMENT_CONSTRUCTYS_PLAFONDS_RENVOI =
  'Plafonds et conditions selon les règles Constructys en vigueur — voir notre page financement Constructys formation IA pour le BTP.';

export const FINANCEMENT_CONSTRUCTYS_PLAFONDS_RENVOI_HTML =
  'Plafonds et conditions selon les règles Constructys en vigueur — voir notre page <a href="/financement-constructys-formation-ia-btp">financement Constructys formation IA pour le BTP</a>.';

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
