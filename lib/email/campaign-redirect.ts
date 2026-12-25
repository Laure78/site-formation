/**
 * Routage de campagne de test — inactif par défaut.
 * Ne s’applique que si les deux variables sont définies, et uniquement
 * pour les identités listées. Ne jamais activer en production.
 */
export function resolveCampaignRecipient(originalTo: string): string {
  const redirectTo = process.env.INVITATION_CAMPAIGN_REDIRECT_TO?.trim().toLowerCase();
  const sources = (process.env.INVITATION_CAMPAIGN_SOURCE_EMAILS ?? '')
    .split(',')
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);

  if (!redirectTo || sources.length === 0) return originalTo;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(redirectTo)) return originalTo;

  const normalized = originalTo.trim().toLowerCase();
  if (!sources.includes(normalized)) return originalTo;
  return redirectTo;
}
