/**
 * Contenu page `/prendre-rdv` — UX conversion + SEO (source unique).
 * Ne pas inventer de chiffres : preuves via `lib/constants` / indicateurs.
 */
import { CONTACT, PREUVES, PREUVES_FEDERATIONS_OPCO } from '@/lib/constants';
import { TARIF_PARTICIPANT_NIV01_HT } from '@/lib/tarifs-catalogue-participant';
import {
  buildCalendlyInlineIframeUrl,
  buildCalendlyUrlWithUtm,
  CALENDLY_BOOKING_URL,
} from '@/lib/calendly';
import { LINKS } from '@/lib/internal-links';
import {
  SITE_PAYMENT_COPY,
  SITE_RDV_DUREE_COURTE,
  SITE_RDV_DUREE_LONGUE,
  SITE_RDV_DUREE_MINUTES,
  SITE_RDV_MODE_LABEL,
  siteAdresseLigne,
} from '@/lib/site-config';

export type PrendreRdvFaqItem = { q: string; a: string };

export const PRENDRE_RDV_DUREE_MINUTES = SITE_RDV_DUREE_MINUTES;

export const PRENDRE_RDV_PAGE_TITLE = 'Prendre rendez-vous | Formation IA BTP';

export const PRENDRE_RDV_META_DESCRIPTION =
  `Réservez ${SITE_RDV_DUREE_COURTE} avec Laure Olivié : formation IA BTP, devis, chantiers. Rendez-vous découverte gratuit, ${SITE_RDV_MODE_LABEL}, sans engagement. Qualiopi.`;

export const PRENDRE_RDV_H1 =
  'Un rendez-vous découverte. Un projet de formation IA BTP à cadrer.';

export const PRENDRE_RDV_SUBTITLE =
  `${SITE_RDV_DUREE_LONGUE} avec Laure Olivié pour repérer vos tâches chronophages et choisir la bonne formation. Gratuit, ${SITE_RDV_MODE_LABEL}, sans engagement.`;

export const PRENDRE_RDV_HOST_NAME = 'Laure Olivié';

export const PRENDRE_RDV_HOST_BIO =
  "Fondatrice de l’organisme de formation Laure Olivié, organisme certifié Qualiopi. 7 ans dans le BTP (ex-dirigeante d'ALIA BTP), instructrice LinkedIn Learning.";

export const PRENDRE_RDV_REFERENCES_LINE = PREUVES_FEDERATIONS_OPCO;

export const PRENDRE_RDV_USE_CASES_LINE =
  'Devis · Chantiers · Appels d’offres · Administratif · Commercial';

/** CTA principal — ouvre Calendly dans un nouvel onglet, sans attendre les cookies. */
export const PRENDRE_RDV_CTA_PRIMARY = 'Choisir mon créneau' as const;
export const PRENDRE_RDV_CTA_SECONDARY = 'Voir les formations' as const;
export const PRENDRE_RDV_CTA_NATIVE = 'Réserver via le formulaire du site' as const;

export const PRENDRE_RDV_REASSURANCE = `Rendez-vous découverte gratuit · ${SITE_RDV_DUREE_LONGUE} · ${SITE_RDV_MODE_LABEL} · Sans engagement`;

/** Preuves compactes — uniquement des faits sourcés sur le site. */
export const PRENDRE_RDV_PROOFS = [
  `Satisfaction ${PREUVES.satisfaction}`,
  'Spécialiste IA appliquée au BTP',
  'Organisme de formation certifié Qualiopi',
] as const;

export const PRENDRE_RDV_AUDIENCE_TITLE = 'Ce rendez-vous est utile si vous souhaitez…';

export const PRENDRE_RDV_AUDIENCE_CARDS = [
  { title: 'Gagner du temps sur les devis', text: 'Rédaction, chiffrage, relecture.' },
  { title: 'Analyser plus vite un DCE', text: 'Go / No Go et pièces clés.' },
  { title: 'Préparer vos CR de chantier', text: 'Structurer et accélérer la rédaction.' },
  { title: 'Améliorer vos mémoires techniques', text: 'Cadre, arguments, clarté.' },
  { title: 'Former vos équipes à l’IA', text: 'Usages concrets, métier par métier.' },
  { title: 'Automatiser des tâches répétitives', text: 'Emails, admin, suivi.' },
] as const;

export const PRENDRE_RDV_PROCESS_TITLE = `En ${PRENDRE_RDV_DUREE_MINUTES} minutes, nous faisons le point sur votre besoin`;

export const PRENDRE_RDV_PROCESS_STEPS = [
  {
    n: '1',
    title: 'Vos tâches chronophages',
    text: 'Identifier les processus qui vous font perdre du temps.',
  },
  {
    n: '2',
    title: 'Les usages IA pertinents',
    text: 'Voir ce qui peut réellement être accéléré ou automatisé.',
  },
  {
    n: '3',
    title: 'La prochaine étape',
    text: 'Identifier la formation ou la solution la plus adaptée.',
  },
] as const;

export const PRENDRE_RDV_FORM_TITLE = 'Vous préférez décrire votre besoin par écrit ?';
export const PRENDRE_RDV_FORM_SUBTITLE =
  `Indiquez votre besoin ici, puis choisissez un créneau : même échange de ${SITE_RDV_DUREE_LONGUE}, ${SITE_RDV_MODE_LABEL}, sans passer par Calendly.`;

export const PRENDRE_RDV_CALENDLY_SECTION_TITLE = 'Réserver votre créneau';
export const PRENDRE_RDV_CALENDLY_SECTION_SUBTITLE =
  'Accès direct à mon agenda Calendly — choisissez le jour et l’heure qui vous conviennent.';

/** Bloc SSR au-dessus du widget — visio + financement (SEO / no-JS). */
export const PRENDRE_RDV_CALENDLY_EN_BREF = `Rendez-vous découverte gratuit de ${SITE_RDV_DUREE_LONGUE} (${SITE_RDV_MODE_LABEL}) pour cadrer votre besoin de formation IA BTP en présentiel (Île-de-France) et les pistes de prise en charge OPCO (Atlas, Constructys, OPCO EP) selon éligibilité.` as const;

/** Conservé pour FAQ / SEO bas de page — plus affiché avant le formulaire. */
export const PRENDRE_RDV_AGENDA_POINTS = PRENDRE_RDV_PROCESS_STEPS.map((s) => ({
  title: s.title,
  text: s.text,
}));

export const PRENDRE_RDV_CHECKLIST = [
  'Votre métier ou activité',
  'Les profils concernés',
  'Le problème principal à traiter',
  'La période souhaitée',
] as const;

export const PRENDRE_RDV_APRES = [
  'Confirmation par email. En visio, le lien Google Meet est joint ; par téléphone, l’appel se fait au numéro indiqué.',
  'Modification ou annulation via les liens de l’email.',
  'Rappel la veille à 15 h (heure de Paris), sauf réservation le jour même.',
] as const;

export const PRENDRE_RDV_DEVIS_FORMULATION =
  'Si le besoin est clair, un programme et un devis peuvent ensuite être préparés.';

export const PRENDRE_RDV_EMAIL = CONTACT.email;

export const PRENDRE_RDV_CALENDLY_URL = CALENDLY_BOOKING_URL;

const PRENDRE_RDV_CALENDLY_DEFAULT_CAMPAIGN = 'prendre-rdv-page' as const;

/** URL de réservation Calendly avec UTM — page `/prendre-rdv`. */
export function buildPrendreRdvCalendlyBookingUrl(
  utmContent?: string,
  campaign: string = PRENDRE_RDV_CALENDLY_DEFAULT_CAMPAIGN,
): string {
  return buildCalendlyUrlWithUtm({
    baseUrl: PRENDRE_RDV_CALENDLY_URL,
    utmSource: 'site',
    utmMedium: 'cta',
    utmCampaign: campaign,
    utmContent,
  });
}

/** `src` iframe embed Calendly — prêt pour `<iframe>` ou prefetch. */
export function buildPrendreRdvCalendlyIframeSrc(
  utmContent?: string,
  campaign: string = PRENDRE_RDV_CALENDLY_DEFAULT_CAMPAIGN,
): string {
  return buildCalendlyInlineIframeUrl(buildPrendreRdvCalendlyBookingUrl(utmContent, campaign));
}

export const PRENDRE_RDV_CONTACT_HREF = LINKS.contact;

export const PRENDRE_RDV_FORMATIONS_HREF = LINKS.formations;

export const PRENDRE_RDV_PRIVACY_HREF = LINKS.politiqueConfidentialite;

/** Ancre agenda Calendly (CTA principal). */
export const PRENDRE_RDV_FORM_ANCHOR = 'calendly';

/** Ancre formulaire natif (option secondaire). */
export const PRENDRE_RDV_NATIVE_FORM_ANCHOR = 'agenda-site';

/** Section secours — après réservation / aucun créneau (`aria-labelledby` sur `/prendre-rdv`). */
export const PRENDRE_RDV_SECOURS_ANCHOR = 'rdv-apres';

/** GEO discret (bas de page) — Laure, BTP, siège Paris 12e / IDF. */
export const PRENDRE_RDV_GEO_NOTE =
  `Laure Olivié — formatrice IA appliquée au BTP (organisme de formation Laure Olivié, ${siteAdresseLigne()}). Catalogue IA BTP en présentiel, en groupe (intra dans vos locaux ou sessions collectives en Île-de-France). Intra sur demande à Rennes, Nantes, Lyon et Bordeaux. Aucun accompagnement individuel n’est proposé. L’échange découverte (${SITE_RDV_DUREE_LONGUE}) se fait en ${SITE_RDV_MODE_LABEL}. Satisfaction ${PREUVES.satisfaction}.`;

/** FAQ visible — sous le formulaire. */
export const FAQ_PRENDRE_RDV_PAGE: readonly PrendreRdvFaqItem[] = [
  {
    q: 'Le rendez-vous est-il gratuit ?',
    a: `Oui. L’échange de ${SITE_RDV_DUREE_LONGUE} est gratuit et sans engagement.`,
  },
  {
    q: 'Comment se déroule l’échange ?',
    a: `Vous choisissez un créneau sur Calendly (ou via le formulaire du site), puis nous échangeons en ${SITE_RDV_MODE_LABEL} (${SITE_RDV_DUREE_LONGUE}). Le catalogue IA BTP est en présentiel. Aucun document confidentiel n’est nécessaire.`,
  },
  {
    q: 'Proposez-vous des formations hors Île-de-France ou à distance ?',
    a: `Le catalogue IA BTP est en présentiel, jamais à distance. Les sessions collectives sont en Île-de-France. L’intra-entreprise est possible en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux. Aucun accompagnement individuel n’est proposé.`,
  },
  {
    q: 'Combien coûte une formation ?',
    a: `Le Niveau 1 (4 h) coûte ${TARIF_PARTICIPANT_NIV01_HT} € HT par participant, en session collective à Paris 12e comme en intra dans vos locaux en Île-de-France (même grille tarifaire).`,
  },
  {
    q: 'La formation est-elle finançable ?',
    a: `Prise en charge OPCO (Atlas, Constructys, OPCO EP) selon éligibilité. ${SITE_PAYMENT_COPY.acompteSoldeCourt} Pas de subrogation, sauf accord écrit d'OFC : l'entreprise règle OFC puis se fait rembourser. Non éligible au CPF. Voir <a href="${LINKS.financement}">le financement</a> et les <a href="${LINKS.cgv}">CGV</a>.`,
  },
  {
    q: 'Que faire si aucun créneau ne me convient ?',
    a: `Utilisez la section « Aucun créneau ne vous convient ? » sur cette page : bouton de demande ou email ${CONTACT.email}.`,
  },
];
