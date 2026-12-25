/**
 * Page `/contact` — contenu UX (source unique).
 */
import { CONTACT, IDF_ZONE_INTERVENTION } from '@/lib/constants';
import { contactDevisHref } from '@/lib/contact-href';
import { MODALITE_FORMATIONS_PRESENTIEL } from '@/lib/tarifs-sessions';
import {
  SITE_FORMATION_MODALITE_ENCART,
  SITE_RDV_DUREE_LONGUE,
  SITE_RDV_MODE_LABEL,
} from '@/lib/site-config';
import { LINKS } from '@/lib/internal-links';

export const CONTACT_PAGE_H1 = 'Un projet de formation IA BTP. Un échange pour le cadrer.' as const;

export const CONTACT_PAGE_SUBTITLE =
  'Décrivez les profils à former, les tâches concernées et vos contraintes. Vous recevrez une réponse adaptée à votre projet.' as const;

export const CONTACT_PAGE_PROOF_LINE =
  `OFC certifié Qualiopi · ${SITE_FORMATION_MODALITE_ENCART} · Groupe` as const;

export const CONTACT_PAGE_META_TITLE = 'Contact et devis formation IA BTP | Laure Olivié' as const;

export const CONTACT_PAGE_META_DESCRIPTION =
  'Demandez un devis de formation IA BTP en présentiel : sessions collectives en Île-de-France, intra à Rennes, Nantes, Lyon ou Bordeaux. Qualiopi.' as const;

export const CONTACT_FORM_TITLE = 'Décrivez votre projet' as const;

/** Aide visible sous le champ besoin (distincte du placeholder). */
export const CONTACT_FORM_NEED_EXAMPLE =
  'Exemple : 6 conducteurs de travaux à former sur les comptes rendus, les CCTP et les courriers de chantier, dans nos locaux à Nantes.' as const;

export const CONTACT_FORM_NEED_PLACEHOLDER =
  'Décrivez brièvement les profils, les tâches et le contexte…' as const;

export const CONTACT_FORM_SENSITIVE_HINT =
  'Ne transmettez pas de document confidentiel ou de donnée personnelle sensible dans ce formulaire.' as const;

export const CONTACT_FORM_RGPD_NOTICE =
  'Les informations transmises sont utilisées uniquement pour répondre à votre demande. Consultez la politique de confidentialité.' as const;

export const CONTACT_FORM_SUCCESS =
  'Votre demande a bien été envoyée. Nous reviendrons vers vous après lecture de votre projet.' as const;

export const CONTACT_FORM_SUCCESS_CALENDLY =
  'Vous pouvez aussi réserver un échange si vous préférez présenter votre besoin oralement.' as const;

export const CONTACT_AFTER_SEND_STEPS = [
  'Réception et lecture de votre demande.',
  'Demande éventuelle de précisions si nécessaire.',
  'Envoi d’une proposition, d’un programme ou orientation vers un échange selon le besoin.',
] as const;

export const CONTACT_CALENDLY_TITLE = 'Vous préférez en parler directement ?' as const;

/** Titre au-dessus du widget inline (page Contact). */
export const CONTACT_CALENDLY_INLINE_TITLE = 'Choisissez votre créneau de rendez-vous' as const;

export const CONTACT_CALENDLY_INLINE_HINT =
  `Rendez-vous découverte gratuit · ${SITE_RDV_DUREE_LONGUE} · ${SITE_RDV_MODE_LABEL} · Sans engagement` as const;

export const CONTACT_CALENDLY_TEXT =
  `Réservez un échange de ${SITE_RDV_DUREE_LONGUE} (${SITE_RDV_MODE_LABEL}) pour présenter votre contexte et identifier la suite pertinente.` as const;

/** Bloc SSR au-dessus du widget — rendez-vous + financement (SEO / no-JS). */
export const CONTACT_CALENDLY_EN_BREF =
  `Rendez-vous découverte gratuit de ${SITE_RDV_DUREE_LONGUE} (${SITE_RDV_MODE_LABEL}) pour cadrer votre besoin de formation et les pistes de financement OPCO selon éligibilité, avant un devis écrit si besoin.` as const;

export const CONTACT_COORDINATES_INTRO =
  `Si vous préférez un contact direct, voici les coordonnées professionnelles. Formations en présentiel — ${IDF_ZONE_INTERVENTION}.` as const;

export const CONTACT_MODALITES_RESUME = MODALITE_FORMATIONS_PRESENTIEL;

export const CONTACT_RECLAMATION_LINE =
  'Vous souhaitez déposer une réclamation ? Consultez la procédure dédiée.' as const;

export const CONTACT_PATH_CARDS = [
  {
    id: 'devis',
    title: 'Vous avez déjà défini votre besoin',
    text: 'Transmettez les informations essentielles pour recevoir un devis et un programme adaptés.',
    cta: 'Remplir le formulaire',
    href: contactDevisHref(),
    track: 'path_devis' as const,
  },
  {
    id: 'rdv',
    title: 'Vous souhaitez être conseillé',
    text: `Réservez un échange de ${SITE_RDV_DUREE_LONGUE} (${SITE_RDV_MODE_LABEL}) pour identifier le parcours pertinent.`,
    cta: 'Voir les créneaux',
    href: '#contact-rdv',
    track: 'path_rdv' as const,
  },
] as const;

/** Email principal — aligné `lib/constants.ts` (source unique projet). */
export const CONTACT_PRIMARY_EMAIL = CONTACT.email;

export const CONTACT_PHONE = CONTACT.phone;
export const CONTACT_PHONE_DISPLAY = CONTACT.phoneDisplay;

export const CONTACT_LOCATION_LABEL = CONTACT.address;

export const CONTACT_FOOTER_LINKS = [
  { href: LINKS.formations, label: 'Catalogue des formations' },
  { href: LINKS.financement, label: 'Financement Constructys' },
  { href: LINKS.aPropos, label: 'À propos' },
] as const;
