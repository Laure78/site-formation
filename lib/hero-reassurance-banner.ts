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
  formatNoteSatisfactionSur5,
  formatPeriodeReferenceAffichage,
  indicateursResultats,
} from '@/lib/data/indicateurs-resultats';
import { formatNumberFr } from '@/lib/format-number-fr';
import { LINKS } from '@/lib/internal-links';
import { PHOTOS } from '@/lib/photos';
import { QUALIOPI_LEGAL } from '@/lib/qualiopi-legal';
import { SCHEMA_GOOGLE_REVIEWS_VIEW_URL } from '@/lib/schema-constants';
import {
  SITE,
  SITE_FRANCE_NUM_ACTIVATEUR_URL,
} from '@/lib/site-config';

const QUALIOPI_VALID_UNTIL = SITE.qualiopi.fin;

function isQualiopiCertificateValid(todayIso = new Date().toISOString().slice(0, 10)): boolean {
  return todayIso >= SITE.qualiopi.debut && todayIso <= QUALIOPI_VALID_UNTIL;
}

const GOOGLE_RATING_LABEL = formatNumberFr(GOOGLE_PROFILE_PUBLIC_CONSULTATION.rating, 1);
const GOOGLE_AVIS_COUNT = GOOGLE_PROFILE_PUBLIC_CONSULTATION.userRatingsTotal;

/** Période compacte dérivée de la source indicateurs (juillet → juil.). */
function formatPeriodeSatisfactionCompacte(): string {
  return formatPeriodeReferenceAffichage().replace(/^juillet\b/, 'juil.');
}

export const HERO_REASSURANCE_GOOGLE = {
  rating: GOOGLE_PROFILE_PUBLIC_CONSULTATION.rating,
  avisCount: GOOGLE_AVIS_COUNT,
  consultedAtIso: GOOGLE_PROFILE_PUBLIC_CONSULTATION.consultedAtIso,
  href: SCHEMA_GOOGLE_REVIEWS_VIEW_URL,
  ratingLabel: `${GOOGLE_RATING_LABEL}/5`,
  avisLabel: `${GOOGLE_AVIS_COUNT} avis`,
  lineLabel: `${GOOGLE_RATING_LABEL}/5 · ${GOOGLE_AVIS_COUNT} avis Google`,
  ariaLabel: `Note Google ${GOOGLE_RATING_LABEL} sur 5, ${GOOGLE_AVIS_COUNT} avis`,
} as const;

export const HERO_REASSURANCE_SATISFACTION = {
  href: LINKS.indicateursResultats,
  lineLabel: `${formatNoteSatisfactionSur5()} · satisfaction des stagiaires (${indicateursResultats.nombreRepondants} répondants, ${formatPeriodeSatisfactionCompacte()})`,
} as const;

export const HERO_REASSURANCE_LINKS = {
  avisClients: {
    href: LINKS.avisClients,
    label: 'Lire les avis clients',
  },
  certificatQualiopi: {
    href: QUALIOPI_LEGAL.certificatPdfHref,
    label: 'Certificat Qualiopi (PDF)',
  },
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
