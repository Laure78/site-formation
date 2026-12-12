/**
 * Données fixes Schema.org / NAP — source unique pour JSON-LD.
 * Ne pas dupliquer : importer ce module dans les builders et composants Schema.org.
 *
 * @see .cursorrules — règles Schema.org & SEO
 */

import { siteStats, CONTACT, SOCIAL_PROOF } from '@/lib/constants';
import { MARQUE_COMMERCIALE } from '@/lib/marque-identite';
import { OFC_IDENTITE } from '@/lib/ofc-identite';
import { SITE_HEADER_LOGO_SRC } from '@/lib/photos';
import { formatAnneesExperienceBTP } from '@/lib/data/indicateurs-resultats';
import {
  SITE,
  SITE_LINKEDIN_LEARNING_INSTRUCTOR_URL,
  SITE_LINKEDIN_PROFILE_URL,
  siteSirenDigits,
  siteSiretSiegeFormatted,
  siteTaxIdSchema,
} from '@/lib/site-config';

/** URL canonique du site (alignée sur NEXT_PUBLIC_SITE_URL en prod). */
export const SCHEMA_PUBLIC_SITE_URL: string =
  (typeof process !== 'undefined' && process.env.NEXT_PUBLIC_SITE_URL) ||
  'https://www.laureolivie.fr';

/** Profil LinkedIn — sameAs Person / Organization (entité Laure Olivié).
 * Abonnés (chiffre manuel) : `lib/linkedin-profile.ts`.
 */
export const SCHEMA_LINKEDIN_PROFILE_URL = SITE_LINKEDIN_PROFILE_URL;

/** Page instructeur LinkedIn Learning (URL canonique — pluriel « instructors »). */
export const SCHEMA_LINKEDIN_LEARNING_INSTRUCTOR_URL = SITE_LINKEDIN_LEARNING_INSTRUCTOR_URL;

/** Chaîne YouTube — Laure Olivié. */
export const SCHEMA_YOUTUBE_CHANNEL_URL =
  'https://www.youtube.com/channel/UCnIc2a25xT8msvV69O2MeVg' as const;

/** Fiche Google Business Profile — lien Maps court (schema / NAP). */
export const SCHEMA_GOOGLE_BUSINESS_PROFILE_URL =
  'https://maps.app.goo.gl/qPHKWMAceJegYWg8A' as const;

/**
 * Lien de partage Google — consultation des avis (vérifié 2026-11).
 * @see kgmid /g/11jp0ttzqx — Formation Intelligence Artificielle BTP I Laure Olivie
 */
export const SCHEMA_GOOGLE_BUSINESS_PROFILE_SHARE_URL =
  'https://share.google/7vR5Hk3Ou3TvTpGIZ' as const;

/** Iframe « intégrer une carte » — repli si API Places indisponible (fiche + accès avis Google Maps). */
export const SCHEMA_GOOGLE_MAPS_EMBED_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.991625!2d2.3701351!3d48.8505861!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e2964e34e2d%3A0x8b2f8c0b5e6a1f3c!2s61%20Rue%20de%20Lyon%2C%2075012%20Paris!5e0!3m2!1sfr!2sfr!4v1732552800000!5m2!1sfr!2sfr' as const;

/** Lien direct pour déposer un avis sur Google Business Profile. */
export const SCHEMA_GOOGLE_REVIEW_SUBMIT_URL =
  'https://g.page/r/CW5GeuAB5XBVEBM/review' as const;

/** Fiche Google — consulter les avis (lien de partage utilisateur). */
export const SCHEMA_GOOGLE_REVIEWS_VIEW_URL = SCHEMA_GOOGLE_BUSINESS_PROFILE_SHARE_URL;

/** sameAs Person — LinkedIn, LinkedIn Learning, YouTube.
 * Absents du Footer : URLs sourcées ici (constantes NAP / EEAT).
 */
export const SCHEMA_FRANCE_NUM_ACTIVATEUR_URL =
  'https://www.francenum.gouv.fr/activateurs/ofc-creation-dentreprise' as const;

export const SCHEMA_PERSON_SAME_AS = [
  SCHEMA_LINKEDIN_PROFILE_URL,
  SCHEMA_LINKEDIN_LEARNING_INSTRUCTOR_URL,
  SCHEMA_FRANCE_NUM_ACTIVATEUR_URL,
  SCHEMA_YOUTUBE_CHANNEL_URL,
] as const;

/** sameAs Organization OFC — LinkedIn + LinkedIn Learning + fiche Google Business. */
export const SCHEMA_ORGANIZATION_SAME_AS = [
  SCHEMA_LINKEDIN_PROFILE_URL,
  SCHEMA_LINKEDIN_LEARNING_INSTRUCTOR_URL,
  SCHEMA_GOOGLE_BUSINESS_PROFILE_URL,
] as const;

/** Affiliations professionnelles Person (fédérations / syndicats / partenaires BTP). */
export const SCHEMA_PERSON_AFFILIATIONS: ReadonlyArray<{
  name: string;
  /** Si absent : ne pas inventer d’URL (commentaire // À COMPLÉTER dans le builder). */
  url?: string;
}> = [
  {
    name: 'FFB Grand Paris',
    url: 'https://www.ffbatiment.fr/organisation-ffb/federations-regionales/grand-paris-idf',
  },
  {
    name: "CSFE — Chambre Syndicale Française de l'Étanchéité",
    url: 'https://www.csfe.fr/',
  },
  {
    name: 'Le Moniteur Formations',
    url: 'https://formations.lemoniteur.fr/',
  },
] as const;


/** Contact & identifiants légaux (JSON-LD, mentions) — email/téléphone depuis CONTACT. */
export const SCHEMA_CONTACT = {
  email: CONTACT.email,
  /**
   * Numéro public UI (E.164). Source : `CONTACT.phone`.
   * Le JSON-LD Organization utilise aussi `telephoneJsonLd`.
   */
  phone: CONTACT.phone,
  phoneDisplay: CONTACT.phoneDisplay,
  /** E.164 — champ `telephone` Schema.org Organization (layout / rich results). */
  telephoneJsonLd: CONTACT.phone,
  siretFormatted: siteSiretSiegeFormatted(),
  /** Sans espaces — taxID Schema.org (SIRET siège ou SIREN). */
  siretDigits: siteTaxIdSchema(),
  sirenFormatted: OFC_IDENTITE.siren,
  sirenDigits: siteSirenDigits(),
  rcsLibelle: OFC_IDENTITE.rcsLibelle,
  nda: OFC_IDENTITE.nda,
  vatId: `FR${OFC_IDENTITE.sirenDigits}`,
} as const;

/** Coordonnées postales & GPS (siège — Paris 12e). */
export const SCHEMA_GEO = {
  addressCountry: 'FR',
  addressRegion: 'Île-de-France',
  addressLocality: SITE.adresse.ville,
  departement: 'Paris',
  streetAddress: SITE.adresse.rue,
  postalCode: SITE.adresse.cp,
  latitude: SITE.adresse.lat,
  longitude: SITE.adresse.lng,
} as const;

/** Requête Google Maps (siège OFC). */
export function schemaGeoGoogleMapsSearchQuery(): string {
  return `${SCHEMA_GEO.streetAddress}, ${SCHEMA_GEO.postalCode} ${SCHEMA_GEO.addressLocality}, France`;
}

/** Libellé court ville + CP pour textes éditoriaux (siège OFC). */
export function schemaGeoSiegeCourt(): string {
  return `${SCHEMA_GEO.addressLocality} (${SCHEMA_GEO.postalCode})`;
}

/** Horaires d'ouverture — format Schema.org openingHours. */
export const SCHEMA_OPENING_HOURS = 'Mo-Fr 09:00-18:00' as const;

/** Fiche officielle OFC — Annuaire des Entreprises (réf. Qualiopi / vérification). */
export const ANNUAIRE_ENTREPRISES_OFC_URL =
  'https://annuaire-entreprises.data.gouv.fr/entreprise/ofc-creation-d-entreprise-ofc-creation-d-entreprise-905244281' as const;

/** Statistiques publiques (cohérence biographies / schémas). */
export const SCHEMA_STATS = {
  noteSatisfaction: siteStats.noteMoyenneValeur,
} as const;

/**
 * Fragment `@id` Person — entité unique Laure Olivié (GEO / Knowledge Graph).
 * Toujours `https://www.laureolivie.fr/#laure-olivie` — ne plus utiliser `#person`.
 */
export const SCHEMA_PERSON_ID_FRAGMENT = 'laure-olivie' as const;

/** `@id` absolu du nœud Person (layout + toutes les pages). */
export function schemaPersonNodeId(baseUrl: string = SCHEMA_PUBLIC_SITE_URL): string {
  return `${baseUrl.replace(/\/$/, '')}/#${SCHEMA_PERSON_ID_FRAGMENT}`;
}

/** Person — Laure Olivié (fragments réutilisables JSON-LD). */
export const SCHEMA_PERSON_LAURE = {
  '@type': 'Person' as const,
  name: SITE.marque,
  jobTitle: 'Formatrice IA spécialisée BTP',
  description:
    `Ancienne dirigeante d’ALIA BTP (travaux publics, Yvelines), Laure Olivié s’appuie sur ${formatAnneesExperienceBTP()} pour former les équipes aux usages concrets de l’intelligence artificielle — formatrice IA bâtiment en présentiel en Île-de-France.`,
} as const;

/** Thématiques Person — schéma global layout (entité Laure Olivié). */
export const SCHEMA_PERSON_KNOWS_ABOUT = [
  'Intelligence artificielle appliquée au BTP',
  'formation intelligence artificielle BTP',
  'formatrice IA bâtiment',
  'formation IA travaux publics',
  'ChatGPT',
  'Claude AI',
  'mémoire technique',
  'analyse de DCE',
  'CCTP',
  'devis BTP',
  "appels d'offres BTP",
  'conduite de travaux',
] as const;

/** Affiliations Person — page /a-propos (FFB Grand Paris, CSFE, Le Moniteur). */
export const SCHEMA_PERSON_AFFILIATIONS_A_PROPOS = SCHEMA_PERSON_AFFILIATIONS.slice(0, 3);

/**
 * Organization — OFC Création d'Entreprise (champs stables hors @id / url dynamiques).
 */
export const SCHEMA_ORGANIZATION_OFC = {
  '@type': 'Organization' as const,
  /** Marque commerciale (provider Course, rich results). */
  name: MARQUE_COMMERCIALE,
  legalName: OFC_IDENTITE.raisonSociale,
  /** Dénomination juridique complète (JSON-LD layout #ofc). */
  legalNameForme: `${OFC_IDENTITE.raisonSociale} ${OFC_IDENTITE.formeJuridique}`,
  /** @deprecated Alias historique — préférer `legalNameForme`. */
  legalNameSasu: `${OFC_IDENTITE.raisonSociale} ${OFC_IDENTITE.formeJuridique}`,
  description:
    "Organisme de formation IA pour le BTP : formateurs issus du terrain (direction d’entreprise, conduite de travaux, ingénierie chantier). ChatGPT et Claude pour PME du bâtiment — devis, DCE, comptes rendus. Certifié Qualiopi. Présentiel Île-de-France.",
  descriptionShortGraph:
    'Organisme de formation certifié Qualiopi : formation IA par des professionnels du BTP. ChatGPT et Claude pour les entreprises du bâtiment. Finançable par Constructys selon éligibilité.',
  foundingYear: '2021',
} as const;

/** Logo de marque — chemin relatif site (aligné `SITE_BRAND_LOGO`). */
export const SCHEMA_LOGO_PATH = '/images/logo-laure-olivie-formation-ia-btp.webp' as const;

/** Image portrait par défaut — schémas globaux. */
export const SCHEMA_DEFAULT_PERSON_IMAGE_PATH = '/images/laure-olivie-formatrice-ia-btp-qualiopi.webp' as const;

/** Portrait header — schéma Person global (layout). */
export const SCHEMA_HEADER_PERSON_IMAGE_PATH = SITE_HEADER_LOGO_SRC;

/** URL absolue logo. */
export function schemaLogoUrl(): string {
  const base = SCHEMA_PUBLIC_SITE_URL.replace(/\/$/, '');
  return `${base}${SCHEMA_LOGO_PATH}`;
}

/** URL absolue image personne par défaut. */
export function schemaDefaultPersonImageUrl(): string {
  const base = SCHEMA_PUBLIC_SITE_URL.replace(/\/$/, '');
  return `${base}${SCHEMA_DEFAULT_PERSON_IMAGE_PATH}`;
}

/** URL absolue portrait header — schéma Person global. */
export function schemaHeaderPersonImageUrl(): string {
  const base = SCHEMA_PUBLIC_SITE_URL.replace(/\/$/, '');
  return `${base}${SCHEMA_HEADER_PERSON_IMAGE_PATH}`;
}

/** Nœuds `affiliation` Schema.org pour Person. */
export function buildPersonAffiliationSchemaNodes(
  affiliations: ReadonlyArray<{ name: string; url?: string }> = SCHEMA_PERSON_AFFILIATIONS,
): Array<Record<string, unknown>> {
  return affiliations.map((org) => {
    const node: Record<string, unknown> = {
      '@type': 'Organization',
      name: org.name,
    };
    if (org.url) {
      node.url = org.url;
    }
    return node;
  });
}

/** 8 départements Île-de-France — labels Schema.org / Course.areaServed. */
export const IDF_DEPT_AREA_SERVED_LABELS = [
  'Paris (75)',
  'Seine-et-Marne (77)',
  'Yvelines (78)',
  'Essonne (91)',
  'Hauts-de-Seine (92)',
  'Seine-Saint-Denis (93)',
  'Val-de-Marne (94)',
  "Val-d'Oise (95)",
] as const;

/** Noms pour Course.areaServed (type Place). */
export const IDF_COURSE_AREA_SERVED_NAMES = [
  'Île-de-France',
  ...IDF_DEPT_AREA_SERVED_LABELS,
] as const;

/** areaServed Organization / LocalBusiness — Île-de-France + 8 départements (pas de France entière). */
export function buildIdfAreaServedSchemaEntities(): Array<Record<string, string>> {
  return [
    { '@type': 'AdministrativeArea', name: 'Île-de-France' },
    ...IDF_DEPT_AREA_SERVED_LABELS.map((name) => ({
      '@type': 'AdministrativeArea',
      name,
    })),
  ];
}
