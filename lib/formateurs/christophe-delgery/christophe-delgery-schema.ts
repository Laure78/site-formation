import { faqAnswerPlainTextForSchema } from '@/lib/faq-plain-text';
import { contentUpdatedAtToSchemaIso, FORMATEUR_PROFILE_CONTENT_UPDATED_AT } from '@/lib/content-updated-at';
import {
  CHRISTOPHE_DELGERY_DISPLAY_NAME,
  CHRISTOPHE_DELGERY_PATH,
  CHRISTOPHE_HERO_INTRO,
  getChristopheDelgeryFaqItems,
} from '@/lib/formateurs/christophe-delgery/christophe-delgery-content';
import type { FormateurProfile } from '@/lib/formateurs/types';
import { SCHEMA_PUBLIC_SITE_URL } from '@/lib/schema-constants';

const KNOWS_ABOUT = [
  'intelligence artificielle BTP',
  'ChatGPT BTP',
  'Claude AI BTP',
  'appels d’offres BTP',
  'conformité documentaire',
  'DCE',
  'CCTP',
  'logistique chantier',
  'automatisation n8n',
  'agents IA',
  'RAG',
] as const;

/** Identifiant stable Person — ne pas changer une fois publié. */
export const CHRISTOPHE_DELGERY_PERSON_FRAGMENT = 'person' as const;

export function getChristopheDelgeryPageJsonLd(
  formateur: FormateurProfile,
  baseUrl: string,
): Record<string, unknown>[] {
  const base = baseUrl.replace(/\/$/, '');
  const pageUrl = `${base}${CHRISTOPHE_DELGERY_PATH}`;
  const personId = `${pageUrl}#${CHRISTOPHE_DELGERY_PERSON_FRAGMENT}`;
  const profilePageId = `${pageUrl}#profilepage`;
  const orgId = `${base}/#organization`;
  const image =
    formateur.portrait.kind === 'photo' ? `${base}${formateur.portrait.src}` : undefined;
  const dateModified = contentUpdatedAtToSchemaIso(FORMATEUR_PROFILE_CONTENT_UPDATED_AT);

  const person: Record<string, unknown> = {
    '@type': 'Person',
    '@id': personId,
    name: CHRISTOPHE_DELGERY_DISPLAY_NAME,
    givenName: formateur.prenom,
    familyName: formateur.nom,
    jobTitle: formateur.intitule,
    description: CHRISTOPHE_HERO_INTRO,
    url: pageUrl,
    ...(image ? { image } : {}),
    knowsAbout: [...KNOWS_ABOUT],
    worksFor: { '@id': orgId },
  };

  const profilePage: Record<string, unknown> = {
    '@type': 'ProfilePage',
    '@id': profilePageId,
    url: pageUrl,
    name: `${CHRISTOPHE_DELGERY_DISPLAY_NAME} — formateur IA BTP`,
    description: CHRISTOPHE_HERO_INTRO,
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
      {
        '@type': 'ListItem',
        position: 3,
        name: CHRISTOPHE_DELGERY_DISPLAY_NAME,
        item: pageUrl,
      },
    ],
  };

  const faqItems = getChristopheDelgeryFaqItems();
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

export function christopheDelgeryCanonicalUrl(): string {
  const base = SCHEMA_PUBLIC_SITE_URL.replace(/\/$/, '');
  return `${base}${CHRISTOPHE_DELGERY_PATH}`;
}
