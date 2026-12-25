import { LINKS } from '@/lib/internal-links';
import { TUTOS } from '@/lib/tutos';
import type { TutoCategoryId } from '@/lib/tutos/types';
import type { LibraryResource, SkillLibraryCategoryId, SkillMetierId } from './types';
import { SKILLS_DOCS_VERIFIED_AT } from './verification';

const TUTO_CATEGORY_MAP: Record<TutoCategoryId, SkillLibraryCategoryId> = {
  'marches-et-veille': 'marches-publics',
  'chantier-livrables': 'chantier',
  'qse-conformite': 'qse',
  productivite: 'productivite',
};

const TUTO_METIERS: Record<string, SkillMetierId[]> = {
  'tuto-memoire-technique': ['charge-affaires', 'dirigeant'],
  'tuto-analyse-dce': ['charge-affaires', 'maitre-oeuvre'],
  'tuto-skill-analyse-ccap-ofc': ['charge-affaires', 'maitre-oeuvre'],
  'tuto-skill-analyse-cctp-ofc': ['bureau-etudes', 'maitre-oeuvre'],
  'tuto-skill-metre-excel-ofc': ['bureau-etudes', 'charge-affaires'],
  'tuto-skill-chiffrage-devis-ofc': ['charge-affaires', 'dirigeant'],
  'tuto-tri-dce-claude-chrome': ['charge-affaires'],
  'tuto-skill-dc4-ofc': ['assistant-administratif', 'maitre-oeuvre'],
  'tuto-skill-memoire-reclamation-bework': ['charge-affaires', 'dirigeant'],
  'tuto-skill-recouvrement-rg-ofc': ['dirigeant', 'assistant-administratif'],
  'tuto-cr-chantier': ['conducteur-de-travaux', 'maitre-oeuvre'],
  'tuto-skill-planning-ofc': ['conducteur-de-travaux'],
  'tuto-skill-os-ofc': ['maitre-oeuvre'],
  'tuto-doe-dossier-ouvrages-executes': ['conducteur-de-travaux', 'maitre-oeuvre'],
  'tuto-skill-diuo-ofc': ['responsable-qse', 'conducteur-de-travaux'],
  'tuto-pv-levee-reserves': ['conducteur-de-travaux', 'maitre-oeuvre'],
  'tuto-ppsps': ['responsable-qse'],
  'tuto-skill-soged-ofc': ['responsable-qse'],
  'tuto-duerp': ['responsable-qse', 'dirigeant'],
  'tuto-skill-livret-integration-ofc': ['responsable-qse'],
  'tuto-constat-retard': ['conducteur-de-travaux', 'maitre-oeuvre'],
  'tuto-skill-rdv-client-ofc': ['charge-affaires', 'dirigeant'],
  'tuto-dispatch-btp': ['conducteur-de-travaux', 'dirigeant'],
};

function fileLabel(file: string): string {
  if (file.endsWith('.docx')) return 'Télécharger le modèle DOCX';
  if (file.endsWith('.pdf')) return 'Voir le tuto PDF';
  return 'Télécharger le fichier';
}

export const LIBRARY_TUTORIALS: LibraryResource[] = TUTOS.map((tuto) => {
  const chromeOnly = tuto.slug === 'tuto-tri-dce-claude-chrome';
  const fileUrl = `${LINKS.ressources}/pdf/${tuto.pdfFile}`;
  return {
    id: tuto.slug,
    slug: tuto.slug,
    title: tuto.shortTitle,
    description: tuto.cardSummary,
    kind: 'tutoriel' as const,
    category: TUTO_CATEGORY_MAP[tuto.category],
    metiers: TUTO_METIERS[tuto.slug] ?? ['conducteur-de-travaux'],
    keywords: [tuto.shortTitle, tuto.title, tuto.category],
    documentsNeeded: ['Support du tutoriel', 'Un dossier métier anonymisé pour tester'],
    expectedResult: 'Méthode pour créer ou utiliser un Skill sur cette tâche',
    exampleUse: 'Suivre le tutoriel puis tester sur un dossier fictif.',
    prerequisites: chromeOnly
      ? ['Claude in Chrome. Cette méthode n’est pas directement utilisable dans ChatGPT.']
      : ['Compte Claude ou ChatGPT selon le parcours choisi.'],
    limits: chromeOnly
      ? ['Dépend de Claude in Chrome. Ne pas présenter comme compatible ChatGPT.']
      : ['Le tutoriel apprend à créer un Skill. Il ne remplace pas la validation métier.'],
    hasScripts: false,
    version: '2026-12-23',
    verifiedAt: SKILLS_DOCS_VERIFIED_AT,
    tutorialUrl: `${LINKS.ressources}/${tuto.slug}`,
    tutorialFileUrl: fileUrl,
    tutorialFileLabel: fileLabel(tuto.pdfFile),
    claude: {
      platform: 'claude',
      status: 'disponible',
      formatNote: 'Tutoriel de création. Ce n’est pas un fichier .skill prêt à importer.',
      installationNote: 'Suivre le tutoriel, puis tester le Skill obtenu.',
      restrictions: chromeOnly ? ['Nécessite Claude in Chrome.'] : undefined,
    },
    chatgpt: chromeOnly
      ? {
          platform: 'chatgpt',
          status: 'incompatible',
          formatNote: 'Méthode liée à Claude in Chrome.',
          installationNote: 'Aucune équivalence ChatGPT n’est présentée comme native.',
          restrictions: ['Incompatible avec ChatGPT en l’état.'],
        }
      : {
          platform: 'chatgpt',
          status: 'a-verifier',
          formatNote:
            'Le tutoriel d’origine décrit surtout un parcours Claude. Une adaptation ChatGPT se fait par instructions, projet ou GPT selon le compte.',
          installationNote:
            'Ne pas présenter le PDF Claude comme une installation de Skill ChatGPT.',
        },
  };
});

export const LIBRARY_MODELS: LibraryResource[] = [
  {
    id: 'ofc-pack-3-skills-claude',
    slug: 'ofc-pack-3-skills-claude',
    title: 'Pack 3 skills Claude BTP',
    description: 'CR chantier, devis client et emails pro — modèles prêts à copier.',
    kind: 'modele',
    category: 'productivite',
    metiers: ['conducteur-de-travaux', 'dirigeant'],
    keywords: ['pack', 'cr', 'devis', 'email'],
    documentsNeeded: ['Fichier texte du pack'],
    expectedResult: 'Trois modèles d’instructions à adapter',
    exampleUse: 'Copier un modèle puis le personnaliser.',
    prerequisites: ['Compte Claude pour tester les modèles.'],
    limits: ['Modèles à adapter. Ce n’est pas une installation automatique.'],
    hasScripts: false,
    version: '2026-12-23',
    verifiedAt: SKILLS_DOCS_VERIFIED_AT,
    tutorialUrl: LINKS.claudeAiBtp,
    tutorialFileUrl: LINKS.downloadClaudeSkillsBtp,
    tutorialFileLabel: 'Télécharger le pack',
    claude: {
      platform: 'claude',
      status: 'disponible',
      fileUrl: LINKS.downloadClaudeSkillsBtp,
      fileLabel: 'Télécharger le pack',
      formatNote: 'Fichier texte de modèles. Ce n’est pas une archive .skill.',
      installationNote: 'Copier les modèles dans Claude après relecture.',
    },
    chatgpt: {
      platform: 'chatgpt',
      status: 'instructions-uniquement',
      formatNote: 'Les modèles peuvent être adaptés dans une conversation ChatGPT.',
      installationNote: 'Copier et adapter. Ce n’est pas un Skill natif ChatGPT.',
    },
  },
];
