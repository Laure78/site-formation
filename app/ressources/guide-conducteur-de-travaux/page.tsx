import { GuideConducteurTravauxLandingPage } from '@/components/guides/GuideConducteurTravauxLandingPage';
import { JsonLd } from '@/components/JsonLd';
import { createPageMetadata, getFAQSchema, SITE_CONFIG } from '@/lib/seo';
import { PHOTOS } from '@/lib/photos';
import { buildGuideConducteurTravauxImageObjectJsonLd } from '@/lib/schema-image-objects';
import { GUIDE_CDT_FAQ, GUIDE_CDT_PATH } from '@/lib/guide-conducteur-travaux-landing-content';

const PATH = GUIDE_CDT_PATH;
const CANONICAL = `${SITE_CONFIG.url.replace(/\/$/, '')}${PATH}`;

export const metadata = createPageMetadata({
  title: 'Guide IA conducteur de travaux : 7 tutos Claude',
  description:
    'Guide IA conducteur de travaux : 6 skills Claude, tuto connecteurs, DCE à DOE. PDF édition 2, 62 pages — gratuit, sans inscription. Méthode terrain BTP.',
  descriptionFinal: true,
  path: PATH,
  keywords: [
    'skill IA BTP',
    'IA conducteur de travaux',
    'ChatGPT BTP',
    'automatisation chantier',
    'guide IA BTP gratuit',
    'formation IA pour le BTP',
  ],
  openGraphType: 'article',
  openGraphTitle: 'Guide CDT édition 2 — skills et connecteurs',
  openGraphDescription:
    'DCE, PPSPS, CR, constat, PV réserves, DOE et connexion messagerie — 62 pages, prompts et relecture humaine.',
  image: {
    url: PHOTOS.guideConducteurTravauxHero2026.src,
    width: PHOTOS.guideConducteurTravauxHero2026.width,
    height: PHOTOS.guideConducteurTravauxHero2026.height,
    alt: PHOTOS.guideConducteurTravauxHero2026.alt,
  },
  appendAuthorSuffix: false,
});

const learningResourceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LearningResource',
  '@id': `${CANONICAL}#resource`,
  name: 'Guide conducteur de travaux — 6 skills Claude et 7 tutos (PDF édition 2)',
  description:
    'Guide PDF gratuit OFC / Laure Olivié (édition 2, 62 pages) : six skills métier (DCE, PPSPS, CR, constat, PV réserves, DOE) et un tutoriel connecteurs — méthode Claude, relecture humaine. Conducteurs et directions exploitation BTP.',
  url: CANONICAL,
  inLanguage: 'fr-FR',
  educationalLevel: 'intermediate',
  learningResourceType: 'Guide',
  about: { '@type': 'Thing', name: 'IA dans le BTP' },
  audience: {
    '@type': 'Audience',
    audienceType: 'Professionnels du bâtiment et des travaux publics',
  },
  author: {
    '@type': 'Person',
    name: SITE_CONFIG.name,
    url: `${SITE_CONFIG.url.replace(/\/$/, '')}/a-propos`,
  },
  publisher: { '@id': `${SITE_CONFIG.url.replace(/\/$/, '')}/#organization` },
};

const howToSkillJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  '@id': `${CANONICAL}#howto`,
  name: 'Créer un skill Claude métier chantier avec le guide CDT',
  description:
    'Méthode pas à pas (préparation, instructions, export document) utilisée dans le guide Claude conducteur de travaux — chaque livrable BTP peut être encapsulé en skill réutilisable.',
  totalTime: 'PT30M',
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Choisir une tâche répétitive', text: 'Sélectionnez une tâche exécutée au moins 3 fois par semaine.' },
    { '@type': 'HowToStep', position: 2, name: 'Lister les ingrédients', text: 'Notez les informations d’entrée nécessaires à chaque exécution.' },
    { '@type': 'HowToStep', position: 3, name: 'Définir le rôle IA', text: 'Décrivez le rôle métier de l’IA en 2 lignes.' },
    { '@type': 'HowToStep', position: 4, name: 'Écrire les instructions', text: 'Détaillez les étapes de traitement de manière numérotée.' },
    { '@type': 'HowToStep', position: 5, name: 'Fixer le format de sortie', text: 'Imposez le format final (doc, mail, tableau) et les contraintes.' },
    { '@type': 'HowToStep', position: 6, name: 'Tester sur 3 cas réels', text: 'Testez puis corrigez les instructions selon les retours.' },
    { '@type': 'HowToStep', position: 7, name: 'Documenter le déclencheur', text: 'Formalisez la commande d’appel du skill et partagez-la à l’équipe.' },
  ],
};

export default function SkillIaConducteurTravauxPage() {
  const faqSchema = getFAQSchema(GUIDE_CDT_FAQ);

  return (
    <>
      <JsonLd id="schema-learning-resource-skill-ia" schema={learningResourceJsonLd} />
      <JsonLd id="schema-howto-skill-ia" schema={howToSkillJsonLd} />
      <JsonLd
        id="schema-image-guide-conducteur-travaux"
        schema={buildGuideConducteurTravauxImageObjectJsonLd()}
      />
      {faqSchema ? <JsonLd id="schema-faq-skill-ia" schema={faqSchema} /> : null}
      <GuideConducteurTravauxLandingPage />
    </>
  );
}