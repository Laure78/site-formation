/** Délai restant jusqu’à une échéance (heure de Paris pour l’affichage). */

import {
  deadlineHasExactTime,
  isDeadlineReached,
  parseAoDeadline,
} from '@/lib/ao/deadline';

const PARIS = 'Europe/Paris';

export function formatDelaiRestant(
  dateLimite: string | null | undefined,
  now = new Date()
): string | null {
  if (!dateLimite) return null;
  const parsed = parseAoDeadline(dateLimite);
  if (!parsed || parsed.kind === 'unknown') return null;
  if (isDeadlineReached(dateLimite, now)) return 'Échéance dépassée';
  // Date seule ou heure inconnue : pas de compte à rebours horaire.
  if (!deadlineHasExactTime(dateLimite) || !parsed.instant) {
    return 'Échéance date seule (heure non précisée)';
  }
  const ms = parsed.instant.getTime() - now.getTime();
  if (ms <= 0) return 'Échéance dépassée';
  const hours = Math.floor(ms / (60 * 60 * 1000));
  const days = Math.floor(hours / 24);
  if (days >= 2) return `${days} jours restants`;
  if (days === 1) return '1 jour restant';
  if (hours >= 2) return `${hours} heures restantes`;
  if (hours === 1) return '1 heure restante';
  const minutes = Math.max(1, Math.floor(ms / (60 * 1000)));
  return `${minutes} min restantes`;
}

/** Affiche date+heure limite en fuseau Paris lorsque l’heure est connue. */
export function formatDateLimiteParis(dateLimite: string | null | undefined): string {
  if (!dateLimite) return 'Échéance non disponible dans la source';
  const parsed = parseAoDeadline(dateLimite);
  if (!parsed || parsed.kind === 'unknown') {
    return 'Échéance non disponible dans la source';
  }
  if (parsed.kind === 'date-only' && parsed.calendarDate) {
    const [y, m, d] = parsed.calendarDate.split('-').map(Number);
    const utcNoon = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
    return `${new Intl.DateTimeFormat('fr-FR', {
      timeZone: PARIS,
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(utcNoon)} (heure non précisée)`;
  }
  if (!parsed.instant) return 'Échéance non disponible dans la source';
  return new Intl.DateTimeFormat('fr-FR', {
    timeZone: PARIS,
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(parsed.instant);
}
