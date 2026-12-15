/** Délai restant jusqu’à une échéance (heure de Paris pour l’affichage). */

const PARIS = 'Europe/Paris';

export function formatDelaiRestant(
  dateLimite: string | null | undefined,
  now = new Date()
): string | null {
  if (!dateLimite) return null;
  const lim = new Date(dateLimite);
  if (Number.isNaN(lim.getTime())) return null;
  const ms = lim.getTime() - now.getTime();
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
  const d = new Date(dateLimite);
  if (Number.isNaN(d.getTime())) return 'Échéance non disponible dans la source';
  const hasTime = /T\d{2}:\d{2}/.test(dateLimite);
  return new Intl.DateTimeFormat('fr-FR', {
    timeZone: PARIS,
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...(hasTime
      ? { hour: '2-digit', minute: '2-digit' }
      : {}),
  }).format(d);
}
