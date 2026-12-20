import {
  getCasClientHubCards,
  type CasClientHubCardView,
  type CasClientMetierFilter,
} from '@/lib/cas-clients-hub-presentation';

const MAX_CARDS = 3;

/** Sélection de cas clients selon les métiers mis en avant sur la page géo. */
export function getGeoLandingCasClientCards(
  metiers: readonly CasClientMetierFilter[],
): readonly CasClientHubCardView[] {
  const cards = getCasClientHubCards();
  const matched = cards.filter((card) => card.metiers.some((m) => metiers.includes(m)));
  const pool = matched.length > 0 ? matched : cards;
  return pool.slice(0, MAX_CARDS);
}
