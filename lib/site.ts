/**
 * Configuration site OFC — source unique pour Header et Footer (chrome client).
 * Sans import `lib/nav` / `data/formations` (évite le graphe tarifs côté navigateur).
 */
import { CONTACT } from '@/lib/constants';
import { CTA_RDV_LABEL } from '@/lib/cta-rdv-label';
import {
  CATALOGUE_PUBLIC_COUNT,
  CATALOGUE_PUBLIC_NIV_RANGE,
} from '@/lib/catalogue-public-meta';
import { LINKS } from '@/lib/internal-links';
import { modalitePositionnementCourt } from '@/lib/service-areas';
import {
  LINKEDIN_FOLLOWERS_COUNT,
  LINKEDIN_FOLLOWERS_FOOTER_LABEL,
  LINKEDIN_FOLLOWERS_LABEL,
} from '@/lib/linkedin-profile';
import { PHOTOS, SITE_LOGO_ALT, SITE_LOGO_TITLE } from '@/lib/photos';
import { QUALIOPI_LEGAL } from '@/lib/qualiopi-legal';
import {
  SCHEMA_CONTACT,
  SCHEMA_GEO,
  SCHEMA_GOOGLE_BUSINESS_PROFILE_URL,
  SCHEMA_PUBLIC_SITE_URL,
} from '@/lib/schema-constants';
import { SITE_CONFIG } from '@/lib/seo';

export const SITE = {
  name: 'Laure Olivié',
  tagline: 'Formations IA pour les entreprises du BTP',
  legalName: 'organisme de formation Laure Olivié',
  url: SCHEMA_PUBLIC_SITE_URL.replace(/\/$/, ''),
  displayUrl: 'www.laureolivie.fr',
  email: CONTACT.email,
  phone: CONTACT.phone,
  phoneDisplay: CONTACT.phoneDisplay,
  siret: SCHEMA_CONTACT.siretFormatted,
  siren: SCHEMA_CONTACT.sirenFormatted,
  nda: SCHEMA_CONTACT.nda,
  ndaMention: QUALIOPI_LEGAL.ndaExactMention,
  address: {
    street: SCHEMA_GEO.streetAddress,
    postalCode: SCHEMA_GEO.postalCode,
    locality: SCHEMA_GEO.addressLocality,
    full: CONTACT.address,
  },
  logo: {
    src: PHOTOS.siteBrandLogo.src,
    width: PHOTOS.siteBrandLogo.width,
    height: PHOTOS.siteBrandLogo.height,
    alt: SITE_LOGO_ALT,
    title: SITE_LOGO_TITLE,
  },
  cta: {
    href: LINKS.prendreRdv,
    label: CTA_RDV_LABEL,
    /** CTA footer — même libellé conversion (aligné CtaRdv). */
    footerLabel: CTA_RDV_LABEL,
    /** @deprecated Conservé pour compat — identique à `label`. */
    labelCompact: CTA_RDV_LABEL,
  },
  platform: {
    loginHref: LINKS.authPortail,
    connexionLabel: 'Connexion',
    connexionNavMobileLabel: 'Connexion plateforme',
    title: 'Connexion à la plateforme de formation IA BTP — Laure Olivié',
  },
  catalogue: {
    count: CATALOGUE_PUBLIC_COUNT,
    range: CATALOGUE_PUBLIC_NIV_RANGE,
  },
  perimeter: modalitePositionnementCourt(),
  links: {
    home: LINKS.home,
    formations: LINKS.formations,
    skillConducteurTravaux: LINKS.skillIaConducteurTravaux,
    accessibiliteHandicap: LINKS.accessibiliteHandicap,
  },
  social: {
    linkedin: SITE_CONFIG.linkedinProfileUrl,
    linkedinFollowersCount: LINKEDIN_FOLLOWERS_COUNT,
    linkedinFollowersLabel: LINKEDIN_FOLLOWERS_LABEL,
    linkedinFollowersFooterLabel: LINKEDIN_FOLLOWERS_FOOTER_LABEL,
    googleBusiness: SCHEMA_GOOGLE_BUSINESS_PROFILE_URL,
    googleMaps: SITE_CONFIG.googleMapsUrl,
  },
  footer: {
    identitySubtitle: 'Formation IA BTP',
    identityIntro:
      'Organisme de formation spécialisé en intelligence artificielle pour les PME du BTP.',
    useCasesLine: 'Devis · Chantiers · Appels d’offres · Productivité',
    /** Zone d’intervention (footer contact — pas l’adresse du siège). */
    locationLine: 'Paris – Île-de-France',
    geoSentence:
      'Laure Olivié accompagne les entreprises du bâtiment et des travaux publics dans l’utilisation concrète de l’intelligence artificielle pour les devis, les chantiers et les appels d’offres.',
    accessibiliteLabel:
      'Accessibilité des formations — besoins d’aménagement et référente handicap',
  },
} as const;
