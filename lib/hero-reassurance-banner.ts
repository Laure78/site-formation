/**
 * Données du bandeau de réassurance (hero accueil).
 * Chiffres et liens uniquement depuis les sources déjà publiées — rien d’inventé.
 *
 * Non affiché :
 * - cumul « professionnels formés » (interdit, volume non consolidé) ;
 * - logo OpenAI Partner Network (adhésion OFC non vérifiée).
 */

import {
  GOOGLE_PROFILE_PUBLIC_CONSULTATION,
} from '@/lib/avis-clients-google-public';
import { LOGO_ACTIVATEUR_FRANCE_NUM } from '@/lib/client-logos';
import {
  formatAnneesExperienceBTPCourt,
  formatNoteSatisfactionSur5,
  indicateursResultats,
} from '@/lib/data/indicateurs-resultats';
import { formatNumberFr } from '@/lib/format-number-fr';
import { LINKS } from '@/lib/internal-links';
import { PHOTOS } from '@/lib/photos';
import { SCHEMA_GOOGLE_REVIEWS_VIEW_URL } from '@/lib/schema-constants';
import {
  SITE,
  SITE_FRANCE_NUM_ACTIVATEUR_URL,
  siteExperienceBtpLong,
} from '@/lib/site-config';

const QUALIOPI_VALID_UNTIL = SITE.qualiopi.fin;

function isQualiopiCertificateValid(todayIso = new Date().toISOString().slice(0, 10)): boolean {
  return todayIso >= SITE.qualiopi.debut && todayIso <= QUALIOPI_VALID_UNTIL;
}

export const HERO_REASSURANCE_GOOGLE = {
  rating: GOOGLE_PROFILE_PUBLIC_CONSULTATION.rating,
  avisCount: GOOGLE_PROFILE_PUBLIC_CONSULTATION.userRatingsTotal,
  consultedAtIso: GOOGLE_PROFILE_PUBLIC_CONSULTATION.consultedAtIso,
  href: SCHEMA_GOOGLE_REVIEWS_VIEW_URL,
  ratingLabel: `${formatNumberFr(GOOGLE_PROFILE_PUBLIC_CONSULTATION.rating, 1)}/5`,
  avisLabel: `${GOOGLE_PROFILE_PUBLIC_CONSULTATION.userRatingsTotal} avis`,
} as const;

export const HERO_REASSURANCE_QUALIOPI = {
  visible: isQualiopiCertificateValid(),
  href: LINKS.qualiopi,
  logo: {
    src: '/images/logo-qualiopi-certifopac-actions-formation.webp',
    alt: PHOTOS.qualiopiLogoOfficiel.alt,
    width: 595,
    height: 197,
  },
} as const;

export const HERO_REASSURANCE_FRANCE_NUM = {
  href: SITE_FRANCE_NUM_ACTIVATEUR_URL,
  logo: {
    src: '/images/partenaires/logo-activateur-france-num.webp',
    alt: LOGO_ACTIVATEUR_FRANCE_NUM.alt,
    width: 360,
    height: 328,
  },
} as const;

export const HERO_REASSURANCE_EXPERIENCE = {
  value: formatAnneesExperienceBTPCourt(),
  label: "d'expérience dans le BTP",
  accessibleName: siteExperienceBtpLong(),
} as const;

/** Preuve de modalité — remplace le cumul de personnes formées, non publiable. */
export const HERO_REASSURANCE_PRESENTIEL = {
  value: 'Présentiel',
  label: 'Île-de-France',
} as const;

export const HERO_REASSURANCE_SATISFACTION = {
  value: formatNoteSatisfactionSur5(),
  label: 'de satisfaction à chaud',
  detail: `${indicateursResultats.nombreRepondants} répondants · ${indicateursResultats.periodeReference}`,
  href: LINKS.indicateursResultats,
} as const;
