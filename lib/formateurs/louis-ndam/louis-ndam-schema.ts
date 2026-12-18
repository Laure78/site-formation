import { faqAnswerPlainTextForSchema } from '@/lib/faq-plain-text';
import { contentUpdatedAtToSchemaIso, getPillarPageContentUpdatedAt } from '@/lib/content-updated-at';
import {
  getLouisNdamFaqItems,
  LOUIS_NDAM_PATH,
} from '@/lib/formateurs/louis-ndam/louis-ndam-content';
import type { FormateurProfile } from '@/lib/formateurs/types';
import { SCHEMA_PUBLIC_SITE_URL } from '@/lib/schema-constants';

const KNOWS_ABOUT = [
  'intelligence artificielle BTP',
  'ChatGPT BTP',
  'Claude AI BTP',
  'pilotage de projets',
  'reporting chantier',
  'maîtrise d’ouvrage',
  'appels d’offres',
  'management des risques',
  'formation professionnelle',
] as const;

export function getLouisNdamPageJsonLd(
  formateur: FormateurProfile,
  baseUrl: string,
): Record<string, unknown>[] {
  const base = baseUrl.replace(/\/$/, '');
  const pageUrl = `${base}${LOUIS_NDAM_PATH}`;
  const personId = `${pageUrl}#person`;
  const profilePageId = `${pageUrl}#profilepage`;
  const orgId = `${base}/#organization`;
  const image =
    formateur.portrait.kind === 'photo' ? `${base}${formateur.portrait.src}` : undefined;
  const fullName = `${formateur.prenom} ${formateur.nom}`;
  const dateModified = contentUpdatedAtToSchemaIso(
    getPillarPageContentUpdatedAt('/formateurs/louis-n'),
  );

  const person: Record<string, unknown> = {
    '@type': 'Person',
    '@id': personId,
    name: fullName,
    jobTitle: formateur.intitule,
    description: formateur.parcours,
    url: pageUrl,
    ...(image ? { image } : {}),
    knowsAbout: [...KNOWS_ABOUT],
    worksFor: { '@id': orgId },
  };

  const profilePage: Record<string, unknown> = {
    '@type': 'ProfilePage',
    '@id': profilePageId,
    url: pageUrl,
    name: `${fullName} — formateur IA BTP`,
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

  const faqItems = getLouisNdamFaqItems();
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

export function louisNdamCanonicalUrl(): string {
  const base = SCHEMA_PUBLIC_SITE_URL.replace(/\/$/, '');
  return `${base}${LOUIS_NDAM_PATH}`;
}