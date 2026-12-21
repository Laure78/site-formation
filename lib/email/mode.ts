/**
 * Mode d’envoi des e-mails organisme.
 *
 * - `simulate` : aucun appel prestataire ; le parcours applicatif continue.
 * - `live` : envoi réel via Resend (clé requise).
 *
 * Défaut : simulation. L’envoi réel n’a lieu que si EMAIL_MODE=live.
 */
export type EmailMode = 'simulate' | 'live';

export function resolveEmailMode(
  env: NodeJS.ProcessEnv = process.env
): EmailMode {
  const raw = env.EMAIL_MODE?.trim().toLowerCase();
  if (raw === 'live') return 'live';
  return 'simulate';
}

export function emailModeLabel(mode: EmailMode = resolveEmailMode()): string {
  return mode === 'simulate' ? 'Envoi simulé' : 'Envoi réel';
}
