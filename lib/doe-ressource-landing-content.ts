import type { LucideIcon } from 'lucide-react';
import {
  AlertTriangle,
  ClipboardCheck,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  MessageSquare,
  ScrollText,
  Shield,
} from 'lucide-react';
import { LINKS } from '@/lib/internal-links';
import { SITE } from '@/lib/site-config';

/** URL canonique inchangée */
export const DOE_RESSOURCE_PATH = LINKS.tutoDoeDossierOuvragesExecutes;

export const DOE_MODELE_DISCLAIMER =
  "Modèle indicatif à adapter aux pièces contractuelles, à la nature des ouvrages et aux exigences du maître d'ouvrage.";

export const DOE_H1 = 'Modèle DOE bâtiment + prompt IA';

export const DOE_HERO_LABEL = 'Outil gratuit · conduite de travaux';

export const DOE_INTRO =
  'Téléchargez un modèle Word, un exemple par lot, une checklist Excel et un prompt ChatGPT/Claude pour structurer votre dossier des ouvrages exécutés — puis conservez le tutoriel Skill Claude pas à pas.';

export const DOE_EN_BREF = `Ressource gratuite ${SITE.marque} (${SITE.raisonSociale}, Qualiopi) : modèle DOE bâtiment, checklist des pièces, exemple lot étanchéité et bardage, prompt IA et méthode skill Claude pour classer et contrôler les documents avant remise au maître d'œuvre — présentiel formation IA BTP en Île-de-France.`;

export const DOE_FEATURE_STRIP = [
  { k: 'Word modifiable', v: 'Sommaire type et page de garde à compléter.' },
  { k: 'Exemple concret', v: 'Lot étanchéité et bardage (structure indicative).' },
  { k: 'Checklist de contrôle', v: 'Suivi des pièces par lot avant remise.' },
  { k: 'ChatGPT et Claude', v: 'Prompt et skill à personnaliser, avec relecture humaine.' },
] as const;

export const DOE_STATS = DOE_FEATURE_STRIP;

export type DoeDownloadCard = {
  id: string;
  title: string;
  description: string;
  href: string;
  fileName: string;
  Icon: LucideIcon;
  imageSrc: string;
  imageAlt: string;
};

export const DOE_DOWNLOADS = {
  modeleWord: {
    href: '/ressources/doe/modele-doe-batiment.docx',
    fileName: 'modele-doe-batiment.docx',
  },
  exemplePdf: {
    href: '/ressources/doe/exemple-doe-lot-etancheite-bardage.pdf',
    fileName: 'exemple-doe-lot-etancheite-bardage.pdf',
  },
  checklistXlsx: {
    href: '/ressources/doe/checklist-doe-batiment.xlsx',
    fileName: 'checklist-doe-batiment.xlsx',
  },
  promptTxt: {
    href: '/ressources/doe/prompt-ia-doe-batiment.txt',
    fileName: 'prompt-ia-doe-batiment.txt',
  },
  skillMoex: {
    href: '/ressources/skills/moex-doe-livraison/moex-doe-livraison.skill',
    fileName: 'moex-doe-livraison.skill',
  },
  tutoPdf: {
    href: '/ressources/pdf/tuto-doe-dossier-ouvrages-executes.pdf',
    fileName: 'tuto-doe-dossier-ouvrages-executes.pdf',
  },
} as const;

export const DOE_DOWNLOAD_CARDS: readonly DoeDownloadCard[] = [
  {
    id: 'modele',
    title: 'Modèle DOE',
    description: 'Sommaire type et trame Word pour démarrer votre dossier.',
    href: DOE_DOWNLOADS.modeleWord.href,
    fileName: DOE_DOWNLOADS.modeleWord.fileName,
    Icon: FileText,
    imageSrc: '/images/formation-conducteur-travaux-suivi-doe.webp',
    imageAlt: 'Modèle DOE bâtiment Word pour conducteur de travaux',
  },
  {
    id: 'exemple',
    title: 'Exemple de DOE',
    description: 'Structure indicative — lot étanchéité et bardage.',
    href: DOE_DOWNLOADS.exemplePdf.href,
    fileName: DOE_DOWNLOADS.exemplePdf.fileName,
    Icon: ScrollText,
    imageSrc: '/images/parcours-metiers/cas-pratique-doe-reception.webp',
    imageAlt: 'Exemple de dossier DOE lot étanchéité et bardage',
  },
  {
    id: 'checklist',
    title: 'Checklist DOE',
    description: 'Tableau de suivi des pièces à fournir et à contrôler.',
    href: DOE_DOWNLOADS.checklistXlsx.href,
    fileName: DOE_DOWNLOADS.checklistXlsx.fileName,
    Icon: FileSpreadsheet,
    imageSrc: '/images/formation-conducteur-travaux-suivi-doe.webp',
    imageAlt: 'Checklist Excel des pièces du DOE bâtiment',
  },
  {
    id: 'prompt',
    title: 'Prompt IA',
    description: 'Consignes pour classer les pièces et signaler les manques.',
    href: DOE_DOWNLOADS.promptTxt.href,
    fileName: DOE_DOWNLOADS.promptTxt.fileName,
    Icon: MessageSquare,
    imageSrc: '/images/tuto-doe-hero.png',
    imageAlt: 'Prompt IA pour constituer un DOE avec ChatGPT ou Claude',
  },
];

export const DOE_WEB_SOMMAIRE = [
  { id: 'telechargements', label: 'Téléchargements' },
  { id: 'quest-ce-doe', label: 'Qu’est-ce qu’un DOE bâtiment ?' },
  { id: 'contenu-doe', label: 'Ce que peut contenir un DOE' },
  { id: 'marches-publics-prives', label: 'Marchés publics et privés' },
  { id: 'exemple-etancheite', label: 'Exemple : lot étanchéité et bardage' },
  { id: 'donnees-confidentielles', label: 'Données et outils IA' },
  { id: 'sommaire-doe', label: 'Tableau sommaire type' },
  { id: 'exemples-par-lot', label: 'Autres exemples par lot' },
  { id: 'skill-doe-livraison', label: 'Skill Claude DOE' },
  { id: 'tutoriel-skill', label: 'Tutoriel skill pas à pas' },
  { id: 'faq-doe', label: 'FAQ' },
] as const;

export const DOE_SECTION_CEST_QUOI = {
  title: 'Qu’est-ce qu’un DOE bâtiment ?',
  paragraphs: [
    'Le DOE (dossier des ouvrages exécutés) décrit l’ouvrage tel qu’il a été réalisé : plans de récolement, notices, fiches produits, procès-verbaux utiles à l’exploitation et à la maintenance.',
    'Sur un marché public de travaux soumis au CCAG Travaux 2021, les articles 40.1 et 40.2 encadrent l’obligation de remise et le contenu du DOE selon les pièces du marché. L’article 19.3 traite des opérations de vérification et de réception : le calendrier exact de constitution et de remise du DOE dépend du CCAP, du CCTP et des prescriptions du maître d’œuvre.',
    'En marché privé, les références contractuelles (CCTP, CCAP, contrat de sous-traitance, clauses MOE) priment : le DOE n’a pas une forme unique pour tous les chantiers.',
  ],
};

export const DOE_SECTION_CONTENU = {
  title: 'Ce que peut contenir un DOE',
  intro:
    'Liste indicative — à croiser avec vos pièces marché. Aucun modèle ne garantit la conformité sans adaptation.',
  items: [
    'Plans et schémas « conformes à l’exécution » (récolement, variantes validées, repères utiles à la maintenance).',
    'Spécifications de pose et fiches de mise en œuvre des produits et systèmes installés.',
    'Notices d’utilisation, d’entretien et prescriptions de maintenance (périodicités, produits autorisés).',
    'Procès-verbaux d’essais, de mise en service ou de contrôle, lorsqu’ils sont exigés au marché.',
    'Garanties fabricants, certificats et attestations demandés (selon lots : gaz, électricité, accessibilité, etc.).',
    'Justificatifs d’évacuation et de traçabilité des déchets de chantier lorsque le marché ou la réglementation applicable l’impose.',
    'Éléments destinés au DIUO ou utiles au coordonnateur SPS : repérage des ouvrages et équipements concernés par la sécurité lors d’interventions ultérieures (le DIUO reste un dossier distinct, élaboré dans le cadre SPS).',
    'Le procès-verbal de réception des travaux, lorsqu’il existe : il formalise la réception ; il ne se substitue pas au DOE et n’est en général pas une pièce à intégrer au DOE avant la réception elle-même.',
  ],
};

export const DOE_SECTION_MARCHES = {
  title: 'Marchés publics et marchés privés',
  public: {
    title: 'Marchés publics (CCAG Travaux 2021)',
    body:
      'Vérifiez le CCAP et le CCTP : délais de remise, format (papier, numérique, GED MOA), découpage par lot et niveau de détail attendu. Les articles 40.1 et 40.2 du CCAG fixent le cadre du DOE ; l’article 19.3 encadre les opérations préalables et les constats de réception. En cas d’écart, le texte du marché prime sur tout modèle générique.',
  },
  prive: {
    title: 'Marchés privés',
    body:
      'Le DOE est défini contractuellement (CCTP, protocole MOE, charte promoteur). Les attendus varient selon les assureurs, l’exploitant ou la vente en VEFA. Adaptez le sommaire aux exigences du maître d’ouvrage et conservez les versions et indices de révision des documents sources.',
  },
};

export const DOE_EXEMPLE_ETANCHEITE = {
  title: 'Exemple concret : lot étanchéité et bardage',
  body:
    'Structure souvent observée : plans de récolement toiture-terrasse et façades, fiches systèmes d’étanchéité et bardage, PV d’essais d’étanchéité si prévus, notices d’entretien des éléments accessibles, garanties fabricants, certificats ou attestations demandés au marché. Points de vigilance : continuité avec le DCE validé, repérage des zones d’entretien, cohérence avec les réserves éventuellement levées avant remise. Exemple fourni en PDF à titre pédagogique — pas de garantie de conformité réglementaire.',
};

export const DOE_DATA_PROTECTION = {
  title: 'Avant de transmettre des documents à un outil IA',
  items: [
    'Ne déposez pas dans un assistant grand public des plans d’exécution non diffusibles, des prix, des clauses contractuelles confidentielles ou des données personnelles sans accord écrit du maître d’ouvrage et sans cadre interne (charte IA, NDA).',
    'Anonymisez ou masquez les éléments sensibles ; privilégiez des extraits ou des sommaires plutôt que des DCE complets.',
    'Conservez vos fichiers techniques originaux et leurs indices de révision : l’IA structure et met en forme, elle ne remplace pas votre archivage source.',
    'Relisez et validez chaque livrable avant remise au maître d’œuvre ou au maître d’ouvrage.',
  ],
  linkHref: LINKS.charteIaBtp,
  linkLabel: 'Guide charte IA BTP',
};

export const DOE_PROMPT_HERO_ID = 'prompt-ia-doe';

/** Prompt affiché et copié depuis le hero (identique au fichier .txt généré). */
export const DOE_PROMPT_IA_TEXT = `Tu es un assistant documentaire pour une entreprise du BTP en France.
Je constitue le DOE (dossier des ouvrages exécutés) du chantier suivant :
- Nom du chantier : [À COMPLÉTER]
- Lot(s) concerné(s) : [À COMPLÉTER]
- Type de marché : public (CCAG Travaux) / privé
- Références contractuelles : [CCTP / CCAP / clauses MOE — extraits non confidentiels uniquement]

À partir des pièces que je fournis (sans inventer de contenu) :
1. Propose un sommaire DOE aligné sur les exigences indiquées.
2. Classe chaque pièce par chapitre et par lot ; signale les pièces manquantes ou sans indice de révision.
3. Liste les spécifications de pose, notices de maintenance et justificatifs déchets si le marché les exige.
4. Signale les éléments utiles au DIUO sans confondre DOE et DIUO.
5. Ne présente pas le PV de réception comme une pièce à intégrer avant la réception.
6. Rédige une page de garde factuelle (chantier, entreprise titulaire, date, liste des annexes).

${DOE_MODELE_DISCLAIMER}

Je relis et valide chaque élément avant remise.`;

export const DOE_FORMATION_CODE = 'NIV-03' as const;