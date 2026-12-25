/**
 * Liens contact profil — côté serveur / pages.
 */
import type { ContactSubjectValue } from '@/lib/contact-form-validation';
import { contactDevisHref } from '@/lib/contact-href';
import { getProfilIaBtp, type ProfilIaBtpId } from '@/lib/profils-ia-btp';
import { sanitizeContactSrc } from '@/lib/profils-contact-params';

export {
  profilContactPrefillMessage,
  sanitizeContactFormation,
  sanitizeContactMetier,
  sanitizeContactObjet,
  sanitizeContactProfile,
  sanitizeContactSrc,
} from '@/lib/profils-contact-params';

export function contactProfilDevisHref(opts: {
  profile: ProfilIaBtpId;
  src: string;
  formation?: string | null;
  objet?: ContactSubjectValue;
}): string {
  const profil = getProfilIaBtp(opts.profile);
  return contactDevisHref({
    objet: opts.objet ?? 'devis',
    formation: opts.formation ?? null,
    metier: profil.contactRoleLabel,
    src: sanitizeContactSrc(opts.src) ?? 'profil-parcours',
    profile: opts.profile,
  });
}
