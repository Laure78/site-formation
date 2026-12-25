import { SITE_RDV_DUREE_COURTE, SITE_RDV_MODE_LABEL } from '@/lib/site-config';

/**
 * Libellé CTA RDV unique — source partagée (server + client).
 * Ne pas surcharger côté UI : toujours ce texte.
 */
export const CTA_RDV_LABEL = 'Prenez RDV' as const;

/** Aria-label enrichi — précise la nature du rendez-vous sans allonger le bouton. */
export const CTA_RDV_ARIA_LABEL =
  `Prenez RDV — rendez-vous découverte gratuit, ${SITE_RDV_DUREE_COURTE}, ${SITE_RDV_MODE_LABEL}` as const;
