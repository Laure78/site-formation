/**
 * Liens vers le formulaire de contact — encodage unique, ancre unique.
 * Ne jamais y placer d’e-mail, de téléphone ni d’autre donnée personnelle.
 */
import { LINKS } from '@/lib/internal-links';

export const CONTACT_FORM_ID = 'contact-form' as const;

export type ContactDevisHrefOptions = {
  formation?: string | null;
  variante?: string | null;
  metier?: string | null;
  src?: string | null;
  objet?: string | null;
  /** Valeur `FORMATION_LOCATION_OPTIONS` (`nantes`, `paris-idf`…) ou libellé. */
  location?: string | null;
  /** Identifiant de profil non personnel (`dirigeant-pme-btp`, etc.). */
  profile?: string | null;
  /** Date de session ISO (`YYYY-MM-DD`) — préremplit l’inscription. */
  date?: string | null;
};

function appendEncoded(parts: string[], key: string, value: string | null | undefined): void {
  const trimmed = value?.trim();
  if (!trimmed) return;
  parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(trimmed)}`);
}

/** Devis générique ou prérempli avec l’intitulé réel d’une formation. */
export function contactDevisHref(opts: ContactDevisHrefOptions = {}): string {
  const objet = opts.objet?.trim() || 'devis';
  const parts: string[] = [`objet=${encodeURIComponent(objet)}`];
  appendEncoded(parts, 'formation', opts.formation);
  appendEncoded(parts, 'variante', opts.variante);
  appendEncoded(parts, 'metier', opts.metier);
  appendEncoded(parts, 'src', opts.src);
  appendEncoded(parts, 'location', opts.location);
  appendEncoded(parts, 'profile', opts.profile);
  appendEncoded(parts, 'date', opts.date);
  return `${LINKS.contact}?${parts.join('&')}#${CONTACT_FORM_ID}`;
}

/** Inscription à une session collective datée — formation + date préremplies. */
export function contactInscriptionSessionHref(opts: {
  formation: string;
  date: string;
  src?: string | null;
}): string {
  return contactDevisHref({
    objet: 'choix-formation',
    formation: opts.formation,
    date: opts.date,
    src: opts.src ?? 'dates-et-lieux',
  });
}

type SearchParamsLike = {
  get(name: string): string | null;
};

/** Conserve formation, objet, variante, métier et src déjà présents dans l’URL. */
export function contactDevisHrefFromSearchParams(
  searchParams: SearchParamsLike,
  overrides: ContactDevisHrefOptions = {},
): string {
  return contactDevisHref({
    objet: overrides.objet ?? searchParams.get('objet') ?? 'devis',
    formation: overrides.formation ?? searchParams.get('formation'),
    variante: overrides.variante ?? searchParams.get('variante'),
    metier: overrides.metier ?? searchParams.get('metier'),
    src: overrides.src ?? searchParams.get('src'),
    location: overrides.location ?? searchParams.get('location'),
    profile: overrides.profile ?? searchParams.get('profile'),
    date: overrides.date ?? searchParams.get('date'),
  });
}
