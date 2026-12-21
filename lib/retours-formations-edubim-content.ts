import type { FAQItem } from '@/lib/faq';
import { RETOURS_FORMATIONS_HUB_LINKS } from '@/lib/retours-formations';

export const EDUBIM_PATH = RETOURS_FORMATIONS_HUB_LINKS.estp;

export const EDUBIM_HERO = {
  badge: 'Retour d’intervention · EduBIM 2026',
  h1: 'ESTP — EduBIM 2026. L’intelligence artificielle au service de la gestion de chantier.',
  schemaName: 'ESTP EduBIM 2026 — intelligence artificielle et gestion de chantier',
  subtitle: 'ChatGPT, Claude, projets et skills appliqués aux missions du conducteur de travaux.',
  intro: [
    'Le 2 décembre 2026, Laure Olivié est intervenue à l’ESTP Cachan dans le cadre d’EduBIM 2026 pour animer un atelier consacré à l’utilisation de l’intelligence artificielle dans la gestion de chantier.',
    'Pendant 1 h 30, trois démonstrations métier ont été proposées à partir d’un cas pédagogique de réhabilitation et d’extension d’un groupe scolaire.',
    'L’objectif : montrer comment l’IA générative peut accompagner les professionnels du BTP dans leurs tâches quotidiennes, en complément de leurs logiciels métiers et de leur expertise technique.',
  ],
  micro: '2 décembre 2026 · ESTP Cachan · 14 h 30 – 16 h 00',
} as const;

export const EDUBIM_EN_BREF = `Le 2 décembre 2026, Laure Olivié, formatrice spécialisée dans l’intelligence artificielle appliquée au BTP, a animé un atelier de 1 h 30 à l’ESTP Cachan dans le cadre d’EduBIM 2026. L’intervention présentait trois applications de ChatGPT et Claude pour le conducteur de travaux : la rédaction de comptes rendus de chantier, la synthèse de CCTP et la comparaison de devis fournisseurs. Les démonstrations s’appuyaient sur un cas pédagogique fictif de réhabilitation et d’extension d’un groupe scolaire. Les supports de formation, prompts, documents d’exercice et trois skills métier permettent de reproduire ces démonstrations.`;

/** Entités `about` / `mentions` — JSON-LD Article (pas de partenariat commercial permanent avec l’ESTP). */
export const EDUBIM_SCHEMA_ABOUT = [
  { '@type': 'Thing', name: 'Intelligence artificielle générative' },
  { '@type': 'Thing', name: 'Bâtiment et travaux publics' },
  { '@type': 'Thing', name: 'Conduite de travaux' },
  { '@type': 'Thing', name: 'Gestion de chantier' },
] as const;

export const EDUBIM_SCHEMA_MENTIONS = [
  { '@type': 'SoftwareApplication', name: 'ChatGPT', applicationCategory: 'GenerativeAIApplication' },
  { '@type': 'SoftwareApplication', name: 'Claude', applicationCategory: 'GenerativeAIApplication' },
  { '@type': 'CollegeOrUniversity', name: 'ESTP', url: 'https://www.estp.fr' },
  { '@type': 'Event', name: 'EduBIM 2026', url: 'https://edubim2026.sciencesconf.org/' },
] as const;

export const EDUBIM_STATS = [
  { k: '1 h 30', v: 'Durée de l’atelier' },
  { k: '3', v: 'Démonstrations métier' },
  { k: '2', v: 'Outils IA : ChatGPT et Claude' },
  { k: '3', v: 'Skills métier réutilisables' },
] as const;

export const EDUBIM_SOMMAIRE = [
  { id: 'presentation', label: 'Présentation de l’intervention' },
  { id: 'cas-pratique', label: 'Le cas pratique' },
  { id: 'demonstrations', label: 'Les trois démonstrations' },
  { id: 'prompts', label: 'Prompts à copier' },
  { id: 'rctfcc', label: 'La méthode RCTFCC' },
  { id: 'projets-skills', label: 'Projets, prompts et skills' },
  { id: 'carrousel', label: 'Le carrousel pédagogique' },
  { id: 'supports', label: 'Les supports de formation' },
  { id: 'skills', label: 'Les trois skills à télécharger' },
  { id: 'faq', label: 'Questions fréquentes' },
] as const;

export const EDUBIM_CAS_PRATIQUE = {
  items: [
    'Opération : groupe scolaire Jean-Moulin.',
    'Type de marché : marché public de travaux.',
    'Lot : 02 — Gros œuvre.',
    'Bâtiment A : extension neuve.',
    'Bâtiment B : réhabilitation.',
    'Fonction : conducteur de travaux gros œuvre.',
    'Missions : suivi de chantier, préparation technique et achats.',
  ],
  disclaimer:
    'Le chantier, les entreprises et les documents constituent un cas pédagogique fictif.',
} as const;

export const EDUBIM_PEDAGOGY_COLUMNS = [
  {
    title: 'Vos logiciels métiers produisent',
    body: 'Revit, Robot, Attic+, MS Project et Batigest restent des outils de référence pour leurs usages respectifs.',
  },
  {
    title: 'L’intelligence artificielle prépare et rédige',
    body: 'Comptes rendus, courriers, synthèses de CCTP et comparatifs de devis.',
  },
  {
    title: 'Le professionnel contrôle et valide',
    body: 'Chaque date, montant, article contractuel et information technique doit être vérifié.',
  },
] as const;

export const EDUBIM_HIGHLIGHT_PHRASE = 'L’IA prépare. Le professionnel vérifie, valide et signe.';

export const EDUBIM_DEMONSTRATIONS = [
  {
    id: 'cr',
    duration: '30 minutes',
    title: 'Rédiger un compte rendu de chantier avec l’IA',
    applications: [
      'Identifier les présents et excusés.',
      'Présenter l’avancement des travaux.',
      'Organiser les points techniques.',
      'Recenser les points de sécurité.',
      'Créer un tableau des actions.',
      'Identifier les responsables et les échéances.',
      'Signaler les informations manquantes.',
    ],
    result: 'Un compte rendu de chantier structuré, à vérifier avant diffusion.',
    vigilance: 'Une heure d’arrivée ne doit pas être ajoutée si elle ne figure pas dans les notes.',
    skillHref: '/documents/retours-formations/edubim-2026/skills/compte-rendu-chantier.zip',
    docsHref: '/documents/retours-formations/edubim-2026/dossier-chantier-jean-moulin.zip',
    docsLabel: 'Télécharger les documents d’exercice',
    docSingleHref: '/documents/retours-formations/edubim-2026/chantier/03_CCTP_Lot02_Gros_oeuvre.pdf',
  },
  {
    id: 'cctp',
    duration: '25 minutes',
    title: 'Analyser un CCTP avec l’intelligence artificielle',
    applications: [
      'Identifier les ouvrages à réaliser.',
      'Extraire les matériaux et performances.',
      'Recenser les normes citées.',
      'Identifier les contraintes d’exécution.',
      'Repérer les documents à fournir et leurs délais.',
      'Détecter les incohérences entre articles.',
      'Préparer les questions au maître d’œuvre.',
    ],
    result: 'Une synthèse d’une page avec les articles du CCTP cités.',
    vigilance:
      'Dans le cas pédagogique, l’enduit des façades du bâtiment B est attribué au lot 03 dans un article et au lot 02 dans un autre. Cette contradiction doit être remontée au maître d’œuvre.',
    skillHref: '/documents/retours-formations/edubim-2026/skills/synthese-cctp.zip',
    docsHref: '/documents/retours-formations/edubim-2026/chantier/03_CCTP_Lot02_Gros_oeuvre.pdf',
    docsLabel: 'Télécharger le CCTP',
    docSingleHref: '/documents/retours-formations/edubim-2026/chantier/03_CCTP_Lot02_Gros_oeuvre.pdf',
  },
  {
    id: 'devis',
    duration: '20 minutes',
    title: 'Comparer des devis fournisseurs avec l’IA',
    applications: [
      'Harmoniser les durées de location.',
      'Recalculer les montants HT.',
      'Comparer les prestations.',
      'Identifier les frais de transport.',
      'Vérifier les assurances.',
      'Repérer les exclusions et options.',
      'Préparer une recommandation argumentée.',
    ],
    result: 'Un tableau comparatif permettant de préparer la décision d’achat.',
    vigilance:
      'Ne pas comparer directement deux montants si les prestations et assurances ne sont pas équivalentes.',
    skillHref: '/documents/retours-formations/edubim-2026/skills/comparatif-devis.zip',
    docsHref: '/documents/retours-formations/edubim-2026/chantier/04_Devis_A_LocaPro_Materiel.pdf',
    docsLabel: 'Télécharger les deux devis',
    docSingleHref: '/documents/retours-formations/edubim-2026/chantier/05_Devis_B_Etai_Services.pdf',
  },
] as const;

export const EDUBIM_PROMPTS = [
  {
    id: 'prompt-cr',
    title: 'Compte rendu de chantier',
    text: `RÔLE : tu es conducteur de travaux gros œuvre.

CONTEXTE : réhabilitation et extension d'une école, réunion de chantier du mardi 17 mars 2026.

TÂCHE : rédige le compte rendu à partir des notes ci-dessous.

FORMAT : en-tête · présents / excusés (heure d'arrivée) · avancement par bâtiment · points techniques · sécurité · tableau des actions (N° | Action | Responsable | Échéance) · prochaine réunion.

CONTRAINTES : n'invente rien ; écris [À COMPLÉTER] si une donnée manque ; phrases courtes.

CONTRÔLE : termine par « Points à vérifier ».

DOCUMENTS : [joindre 01_Fiche_chantier.pdf et 02_Notes_reunion_17_mars_2026.pdf]`,
  },
  {
    id: 'prompt-cctp',
    title: 'Synthèse CCTP',
    text: `RÔLE : tu es conducteur de travaux de l'entreprise de gros œuvre (lot 02).

CONTEXTE : préparation du chantier de réhabilitation et d'extension d'une école, marché public.

TÂCHE : fais la synthèse du CCTP ci-dessous pour l'équipe chantier.

FORMAT : une page : ouvrages à réaliser · matériaux et performances · normes citées · contraintes de chantier · documents à fournir et délais · points à clarifier avec le maître d'œuvre.

CONTRAINTES : indique l'article du CCTP pour chaque point ; n'invente aucune norme ni valeur.

CONTRÔLE : termine par les incohérences ou oublis repérés dans le CCTP.

DOCUMENT : [joindre 03_CCTP_Lot02_Gros_oeuvre.pdf]`,
  },
  {
    id: 'prompt-devis',
    title: 'Comparatif de devis',
    text: `RÔLE : tu es conducteur de travaux.

CONTEXTE : location d'étais pour le plancher haut R+1 du bâtiment A, besoin de 4 semaines (28 jours) à partir du mardi 7 avril 2026.

TÂCHE : compare les deux devis ci-dessous.

FORMAT : tableau Poste | Devis A | Devis B, avec un total HT comparable sur 28 jours, puis une recommandation en 5 lignes.

CONTRAINTES : recalcule chaque montant ; signale ce qui n'est pas compris (assurance, montage, délais de livraison).

CONTRÔLE : termine par les questions à poser aux deux loueurs.

DOCUMENTS : [joindre 04_Devis_A_LocaPro_Materiel.pdf et 05_Devis_B_Etai_Services.pdf]`,
  },
] as const;

export const EDUBIM_RCTFCC = [
  { letter: 'R', title: 'Rôle', body: 'Définir la fonction professionnelle.' },
  { letter: 'C', title: 'Contexte', body: 'Présenter le chantier et la situation.' },
  { letter: 'T', title: 'Tâche', body: 'Préciser le travail demandé.' },
  { letter: 'F', title: 'Format', body: 'Définir le livrable attendu.' },
  { letter: 'C', title: 'Contraintes', body: 'Fixer les règles et les limites.' },
  { letter: 'C', title: 'Contrôle', body: 'Imposer une vérification finale.' },
] as const;

export const EDUBIM_CONCEPT_CARDS = [
  {
    title: 'Prompt',
    body: 'Une demande structurée adressée à l’intelligence artificielle.',
  },
  {
    title: 'Projet',
    body: 'Un environnement dédié au chantier, regroupant les documents, les instructions et les conversations.',
  },
  {
    title: 'Skill',
    body: 'Une méthode métier réutilisable pour réaliser une tâche récurrente sans ressaisir l’ensemble des consignes.',
  },
  {
    title: 'Connecteur',
    body: 'Une fonctionnalité permettant d’accéder à certains outils professionnels autorisés : messagerie, fichiers ou agenda.',
  },
] as const;

export const EDUBIM_VIGILANCE_EXAMPLES = [
  'Une heure d’arrivée ajoutée alors qu’elle n’était pas renseignée.',
  'Une contradiction entre deux articles du CCTP.',
  'Une assurance non comprise dans un devis fournisseur.',
] as const;

export const EDUBIM_VIGILANCE_CHECKLIST = [
  'Les dates et noms figurent-ils dans les documents ?',
  'Les montants ont-ils été recalculés ?',
  'Les articles du CCTP existent-ils réellement ?',
  'Les informations manquantes sont-elles signalées ?',
  'Les données confidentielles sont-elles protégées ?',
  'Le document a-t-il été validé par un professionnel ?',
] as const;

/** Titres + fichiers WebP descriptifs (anciens `slide-NN.webp` → redirects 308). */
export const EDUBIM_CARROUSEL_SLIDES = [
  {
    title: 'L’IA au service du chantier : la méthode.',
    file: 'edubim-methode-ia-chantier.webp',
  },
  {
    title: 'L’IA prépare.',
    file: 'edubim-ia-prepare.webp',
  },
  {
    title: 'Un bon prompt.',
    file: 'edubim-bon-prompt.webp',
  },
  {
    title: 'Elle se trompe.',
    file: 'edubim-hallucinations.webp',
  },
  {
    title: 'D’abord, le projet.',
    file: 'edubim-projet-claude.webp',
  },
  {
    title: 'Trois démonstrations en direct.',
    file: 'edubim-trois-demonstrations.webp',
  },
  {
    title: 'Les pièges repérés.',
    file: 'edubim-pieges-reperes.webp',
  },
  {
    title: 'Prompt ou skill ?',
    file: 'edubim-prompt-ou-skill.webp',
  },
  {
    title: 'Es-tu sûr ?',
    file: 'edubim-verification-humaine.webp',
  },
  {
    title: 'La gestion de chantier avec l’IA.',
    file: 'edubim-gestion-chantier-ia.webp',
  },
] as const;

export const EDUBIM_FAQ: readonly FAQItem[] = [
  {
    q: 'Quel était l’objectif de l’atelier EduBIM 2026 ?',
    a: 'Présenter des applications concrètes de l’intelligence artificielle dans la gestion de chantier, à travers trois démonstrations avec ChatGPT et Claude.',
  },
  {
    q: 'Comment utiliser ChatGPT pour rédiger un compte rendu de chantier ?',
    a: 'Fournir la fiche chantier et les notes de réunion, définir la structure attendue et demander à l’IA de signaler les informations manquantes. Relire le document avant diffusion.',
  },
  {
    q: 'L’intelligence artificielle peut-elle analyser un CCTP ?',
    a: 'Elle peut préparer une synthèse des ouvrages, exigences, contraintes et références citées. Les résultats doivent être contrôlés sur le document contractuel original.',
  },
  {
    q: 'Comment comparer des devis fournisseurs avec l’IA ?',
    a: 'Comparer les quantités, durées, prix unitaires, prestations et exclusions sur une base équivalente. Recalculer les montants avant de prendre une décision.',
  },
  {
    q: 'Qu’est-ce qu’un skill pour le conducteur de travaux ?',
    a: 'Une méthode réutilisable regroupant les instructions nécessaires à la réalisation d’une tâche métier récurrente.',
  },
  {
    q: 'Peut-on télécharger les supports pédagogiques de l’atelier ?',
    a: 'Les ressources dont la diffusion est autorisée sont disponibles dans la section des supports pédagogiques.',
  },
  {
    q: 'Comment former les équipes d’une PME du BTP à l’intelligence artificielle ?',
    a: 'Laure Olivié propose des formations adaptées aux métiers du BTP, en présentiel en Île-de-France, en intra-entreprise et en sessions collectives.',
  },
];

export const EDUBIM_RESSOURCES_COMPLEMENTAIRES = [
  {
    href: RETOURS_FORMATIONS_HUB_LINKS.guideChatgpt,
    title: 'Guide ChatGPT BTP',
    description: 'Prompts, projets, skills et connecteurs pour le conducteur de travaux.',
  },
  {
    href: RETOURS_FORMATIONS_HUB_LINKS.guideClaude,
    title: 'Guide Claude BTP',
    description: 'Méthode Claude appliquée aux missions chantier et documents BTP.',
  },
  {
    href: RETOURS_FORMATIONS_HUB_LINKS.guideConducteur,
    title: 'Guide conducteur de travaux',
    description: 'Skills et tutoriels pas à pas — édition 2, PDF gratuit.',
  },
  {
    href: RETOURS_FORMATIONS_HUB_LINKS.ressources,
    title: 'Hub Ressources IA BTP',
    description: 'Guides, tutoriels et modèles gratuits pour le bâtiment.',
  },
] as const;