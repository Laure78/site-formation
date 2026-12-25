import { LINKS } from '@/lib/internal-links';

export function siteBaseUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null) ||
    'https://www.laureolivie.fr'
  ).replace(/\/$/, '');
}

export function buildLearnerInviteUrl(token: string): string {
  return `${siteBaseUrl()}/invitation/${token}`;
}

export function buildTrainerInviteUrl(token: string): string {
  return `${siteBaseUrl()}/invitation-formateur/${token}`;
}

export function buildLoginUrl(): string {
  return `${siteBaseUrl()}${LINKS.authConnexion}`;
}

export function formatInvitationExpiryParis(iso: string): string {
  return new Intl.DateTimeFormat('fr-FR', {
    timeZone: 'Europe/Paris',
    dateStyle: 'long',
    timeStyle: 'short',
  }).format(new Date(iso));
}
