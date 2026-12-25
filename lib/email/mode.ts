/**
 * Mode d’envoi des e-mails organisme.
 *
 * - `simulate` : aucun appel prestataire ; le parcours applicatif continue.
 * - `live` : envoi réel via Resend (clé requise).
 *
 * Défaut : envoi réel si `RESEND_API_KEY` est présent (comportement actuel du site).
 * `EMAIL_MODE=simulate` force la simulation. `EMAIL_MODE=live` force l’envoi réel.
 */
export type EmailMode = 'simulate' | 'live';

export function resolveEmailMode(
  env: NodeJS.ProcessEnv = process.env
): EmailMode {
  const raw = env.EMAIL_MODE?.trim().toLowerCase();
  if (raw === 'simulate') return 'simulate';
  if (raw === 'live') return 'live';
  return env.RESEND_API_KEY?.trim() ? 'live' : 'simulate';
}

export function emailModeLabel(mode: EmailMode = resolveEmailMode()): string {
  return mode === 'simulate' ? 'Envoi simulé' : 'Envoi réel';
}
