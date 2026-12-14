import { faqAnswerPlainTextForSchema } from '@/lib/faq-plain-text';
import { contentUpdatedAtToSchemaIso, FORMATEUR_PROFILE_CONTENT_UPDATED_AT } from '@/lib/content-updated-at';
import {
  getLaureOlivieFaqItems,
  LAURE_OLIVIE_PATH,
} from '@/lib/formateurs/laure-olivie/laure-olivie-content';
import type { FormateurProfile } from '@/lib/formateurs/types';
import {
  SCHEMA_LINKEDIN_PROFILE_URL,
  SCHEMA_PUBLIC_SITE_URL,
} from '@/lib/schema-constants';

/** sameAs Person page formateur — LinkedIn sans doublon. */
function personSameAsWithLinkedIn(existing?: readonly string[]): string[] {
  const list = [...(existing ?? [])];
  if (!list.includes(SCHEMA_LINKEDIN_PROFILE_URL)) {
    list.push(SCHEMA_LINKEDIN_PROFILE_URL);
  }
  return list;
}

const KNOWS_ABOUT = [
  'intelligence artificielle BTP',
  'formatrice IA bâtiment',
  'formation intelligence artificielle BTP',
  'formation IA travaux publics',
  'ChatGPT BTP',
  'Claude AI BTP',
  'appels d’offres',
  'devis et chiffrage',
  'conduite de travaux',
  'mémoires techniques',
  'formation professionnelle',
  'formation IA BTP Île-de-France',
  'formation IA BTP Yvelines',
] as const;

export function getLaureOliviePageJsonLd(
  formateur: FormateurProfile,
  baseUrl: string,
): Record<string, unknown>[] {
  const base = baseUrl.replace(/\/$/, '');
  const pageUrl = `${base}${LAURE_OLIVIE_PATH}`;
  const personId = `${pageUrl}#person`;
  const profilePageId = `${pageUrl}#profilepage`;
  const orgId = `${base}/#organization`;
  const image =
    formateur.portrait.kind === 'photo' ? `${base}${formateur.portrait.src}` : undefined;
  const fullName = `${formateur.prenom} ${formateur.nom}`;
  const dateModified = contentUpdatedAtToSchemaIso(FORMATEUR_PROFILE_CONTENT_UPDATED_AT);

  const person: Record<string, unknown> = {
    '@type': 'Person',
    '@id': personId,
    name: fullName,
    jobTitle: 'Formatrice IA spécialisée BTP',
    description: formateur.parcours,
    url: pageUrl,
    ...(image ? { image } : {}),
    sameAs: personSameAsWithLinkedIn(),
    knowsAbout: [...KNOWS_ABOUT],
    worksFor: { '@id': orgId },
    hasOccupation: {
      '@type': 'Occupation',
      name: 'Formatrice en intelligence artificielle appliquée au BTP',
      occupationLocation: {
        '@type': 'AdministrativeArea',
        name: 'Île-de-France',
      },
      skills: 'ChatGPT, Claude AI, pédagogie BTP, analyse DCE, devis, conduite de travaux',
    },
  };

  const profilePage: Record<string, unknown> = {
    '@type': 'ProfilePage',
    '@id': profilePageId,
    url: pageUrl,
    name: `${fullName} — formatrice IA BTP`,
    inLanguage: 'fr-FR',
    dateModified,
    mainEntity: { '@id': personId },
    about: { '@id': orgId },
    isPartOf: { '@id': `${base}/#website` },
  };

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${base}/` },
      { '@type': 'ListItem', position: 2, name: 'Formateurs', item: `${base}/formateurs` },
      { '@type': 'ListItem', position: 3, name: fullName, item: pageUrl },
    ],
  };

  const faqItems = getLaureOlivieFaqItems();
  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    isPartOf: { '@id': profilePageId },
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faqAnswerPlainTextForSchema(item.a),
      },
    })),
  };

  return [
    {
      '@context': 'https://schema.org',
      '@graph': [profilePage, person, breadcrumb, faqPage],
    },
  ];
}

export function laureOlivieCanonicalUrl(): string {
  const base = SCHEMA_PUBLIC_SITE_URL.replace(/\/$/, '');
  return `${base}${LAURE_OLIVIE_PATH}`;
}