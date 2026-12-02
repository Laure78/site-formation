/**
 * Fiche listing blog — article custom `/blog/fse-2026-2027-formation-ia-btp`.
 */
import type { BlogArticle } from '@/lib/blog';
import { LINKS } from '@/lib/internal-links';

export const BLOG_FSE_2027_SLUG = 'fse-2026-2027-formation-ia-btp';
const PATH = LINKS.blogFse2027FormationIaBtp;

export const blogArticleFse2027FormationIaBtp: BlogArticle = {
  slug: BLOG_FSE_2027_SLUG,
  title:
    'FSE+ 2026-2027 : comment financer une formation IA quand on est une entreprise du BTP',
  seoTitle: 'FSE+ 2026-2027 : financer une formation IA dans le BTP',
  description:
    'Formation IA BTP : Constructys et OPCO en 2026-2027. Règles du fonds social européen, durée minimale et démarches dossier — selon éligibilité, OFC Qualiopi.',
  date: '2026-11-29',
  dateModified: '2026-12-02',
  canonicalPath: PATH,
  readingTime: '7 min',
  coverImage: '/images/financement-constructys-formation-ia-btp-hero.webp',
  coverAlt:
    'Financement FSE+ 2026-2027 — entreprise du BTP et formation IA avec Constructys.',
  keywords: [
    'formation IA BTP financement FSE+',
    'FSE+ 2026-2027',
    'Constructys FSE+',
    'OPCO EP FSE+',
    'financement formation IA BTP',
    'plan de développement des compétences',
  ],
  relatedSlugs: [
    'subrogation-constructys-financement-formation-ia-btp-2026',
    'financer-formation-ia-btp-constructys',
    'formation-ia-intra-entreprise-btp',
  ],
  enBref: [
    "Dans le BTP, c'est Constructys qui finance vos formations, pas OPCO EP.",
    "Constructys mobilise le FSE+, mais n'a pas encore publié ses conditions 2026-2027 : appelez votre conseiller.",
    'Pour être éligible au FSE+ : demande avant la formation, un formateur, 14 h minimum chez OPCO EP et AKTO.',
    'Hors FSE+, le plan de développement Constructys reste mobilisable (24 ou 19 € HT/h dans le Bâtiment).',
  ],
  faq: [
    {
      question: 'Le FSE+ finance-t-il les artisans non salariés ?',
      answer:
        "Non. Le FSE+ des OPCO finance la formation des salariés. Le chef d'entreprise non salarié relève d'autres financements (FAFCEA pour les artisans, par exemple).",
    },
    {
      question: "Peut-on former un apprenti à l'IA avec le FSE+ ?",
      answer:
        "Chez OPCO EP, oui, si la formation complète son parcours d'apprentissage. Chez Constructys, posez la question à votre conseiller.",
    },
    {
      question: 'Le reste à charge est-il vraiment nul ?',
      answer:
        "Pas toujours. Tout dépend de la taille de l'entreprise, des plafonds horaires, du prix de la formation et des fonds encore disponibles. Faites valider le montant avant de signer.",
    },
  ],
  sections: [],
};