import { SCHEMA_LINKEDIN_PROFILE_URL } from '@/lib/schema-constants';
import { LINKS } from '@/lib/internal-links';

const CANONICAL = `https://www.laureolivie.fr${LINKS.blogFse2027FormationIaBtp}`;

/** JSON-LD @graph — Article + FAQPage (aligné sur la maquette source). */
export const BLOG_FSE_2027_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline:
        'FSE+ 2026-2027 : comment financer une formation IA quand on est une entreprise du BTP',
      datePublished: '2026-11-29',
      dateModified: '2026-11-29',
      inLanguage: 'fr',
      author: {
        '@type': 'Person',
        name: 'Laure Olivié',
        jobTitle: 'Formatrice IA spécialisée BTP',
        sameAs: [SCHEMA_LINKEDIN_PROFILE_URL],
      },
      publisher: {
        '@type': 'Organization',
        name: "organisme de formation Laure Olivié",
        url: 'https://www.laureolivie.fr',
      },
      mainEntityOfPage: CANONICAL,
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Le FSE+ finance-t-il les artisans non salariés ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Non. Le FSE+ des OPCO finance la formation des salariés. Le chef d'entreprise non salarié relève d'autres financements (FAFCEA pour les artisans, par exemple).",
          },
        },
        {
          '@type': 'Question',
          name: "Peut-on former un apprenti à l'IA avec le FSE+ ?",
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Chez OPCO EP, oui, si la formation complète son parcours d'apprentissage. Chez Constructys, posez la question à votre conseiller.",
          },
        },
        {
          '@type': 'Question',
          name: 'Le reste à charge est-il vraiment nul ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Pas toujours. Tout dépend de la taille de l'entreprise, des plafonds horaires, du prix de la formation et des fonds encore disponibles. Faites valider le montant avant de signer.",
          },
        },
      ],
    },
  ],
} as const;