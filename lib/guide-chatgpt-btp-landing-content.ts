import { LINKS } from '@/lib/internal-links';
import type { GuideFaqItem } from '@/lib/schema/guide';

export const GUIDE_CHATGPT_BTP_PATH = '/ressources/guide-chatgpt-btp' as const;

export const GUIDE_CHATGPT_BTP_H1 = 'Le guide ChatGPT BTP. Des usages concrets pour le conducteur de travaux.';

export const GUIDE_CHATGPT_BTP_INTRO =
  'Découvrez comment utiliser ChatGPT dans vos activités quotidiennes : comptes rendus de chantier, courriers, comparatifs de devis, synthèses CCTP, suivi des réserves et préparation des livrables.';

export const GUIDE_CHATGPT_BTP_INTRO_SECOND =
  'Un guide pratique illustré de captures d’écran pour intégrer progressivement ChatGPT dans votre entreprise du BTP — prompts, projets, skills, Espace, plugins, mode Work et tâches planifiées.';

export const GUIDE_CHATGPT_BTP_FORMATION_CODE = 'NIV-03' as const;

export const GUIDE_CHATGPT_BTP_EN_BREF =
  'Le guide ChatGPT BTP montre, en 24 pages et avec des captures d’écran, comment un conducteur de travaux utilise ChatGPT pour ses comptes rendus, courriers, comparatifs de devis et suivi des réserves. Gratuit et sans inscription, il a été rédigé par Laure Olivié (organisme de formation Laure Olivié, certifié Qualiopi) à partir de ses formations en présentiel en Île-de-France.';

export const GUIDE_CHATGPT_BTP_A_RETENIR = [
  'Un projet ChatGPT par chantier regroupe instructions, fichiers et conversations.',
  'Le mode Work enchaîne seul les étapes d’une tâche longue.',
  'Dans notre test, ChatGPT a ajouté une action absente des notes : chaque ligne d’un CR doit être relue.',
  'Les références citées par l’IA doivent toujours être vérifiées.',
  'Pour une PME, l’offre Business convient dès 2 utilisateurs.',
] as const;

/** Ancres de navigation — page web (sans doublon d’URL). */
export const GUIDE_CHATGPT_BTP_WEB_SOMMAIRE = [
  { id: 'presentation-guide-chatgpt', label: 'Présentation du guide' },
  { id: 'fonctionnalites-chatgpt', label: 'Fonctionnalités ChatGPT appliquées au BTP' },
  { id: 'nouveautes-v9', label: 'Nouveautés de la version 9' },
  { id: 'prompts-chantier', label: 'Bibliothèque de 10 prompts métier' },
  { id: 'parcours-sommaire', label: 'Parcours en 4 parties' },
  { id: 'sommaire-pdf', label: 'Sommaire détaillé du PDF' },
  { id: 'exemple-avant-apres', label: 'Exemple avant / après' },
  { id: 'piege', label: 'Le piège à connaître : relire chaque ligne' },
  { id: 'checklist-prudence', label: 'Checklist « Es-tu sûr ? »' },
  { id: 'a-retenir', label: 'À retenir' },
  { id: 'audience-chatgpt', label: 'À qui s’adresse ce guide ?' },
  { id: 'formation-associee', label: 'Formation associée' },
  { id: 'faq', label: 'Questions fréquentes' },
  { id: 'auteur', label: 'Qui a écrit ce guide ?' },
  { id: 'historique', label: 'Historique des mises à jour' },
  { id: 'ressources-complementaires', label: 'Ressources complémentaires' },
] as const;

/** Vue d’ensemble des 4 parties du PDF (cartes numérotées). */
export const GUIDE_CHATGPT_BTP_PARCOURS = [
  {
    step: 1,
    title: 'Prendre en main ChatGPT',
    description: 'Interface, premiers réglages et méthode CRAFT pour rédiger des prompts efficaces.',
    anchor: 'sommaire-pdf',
  },
  {
    step: 2,
    title: 'Utiliser ChatGPT au quotidien',
    description: 'Compte rendu de chantier, bibliothèque de 10 prompts et tâches planifiées.',
    anchor: 'prompts-chantier',
  },
  {
    step: 3,
    title: 'Maîtriser les fonctionnalités avancées',
    description: 'Projets, skills, Espace, plugins, mode Work, application de bureau, Codex et Microsoft 365.',
    anchor: 'fonctionnalites-chatgpt',
  },
  {
    step: 4,
    title: 'Déployer ChatGPT en entreprise',
    description: 'Sécurité, RGPD, comparatif d’outils, tarifs et plan de démarrage sur 30 jours.',
    anchor: 'sommaire-pdf',
  },
] as const;

export const GUIDE_CHATGPT_BTP_AUDIENCE = [
  {
    title: 'Conducteurs de travaux',
    text: 'CR, coordination, courriers et synthèses CCTP dans un projet par chantier.',
  },
  {
    title: 'Chefs de chantier',
    text: 'Comptes rendus terrain, accueil sécurité et relances vers le conducteur.',
  },
  {
    title: 'Chargés d’affaires',
    text: 'Courriers, comparaisons de devis et préparation de réunions.',
  },
  {
    title: 'Assistants travaux',
    text: 'Standardisation des modèles, relances DOE et suivi des réserves.',
  },
  {
    title: 'Directeurs d’exploitation',
    text: 'Homogénéiser les livrables et déployer projets et skills à l’échelle des équipes.',
  },
  {
    title: 'Dirigeants de PME du BTP',
    text: 'Cadrer abonnements Business, sécurité des données et plan de démarrage sur 30 jours.',
  },
] as const;

export const GUIDE_CHATGPT_BTP_HERO_LABEL = 'Guide gratuit' as const;

/** Bandeau chiffres — « pages » et « pdf » interpolés côté page. */
export const GUIDE_CHATGPT_BTP_STATS = [
  { k: 'pages', v: 'Guide pratique illustré' },
  { k: '10 prompts métier', v: 'Prêts à copier dans le PDF' },
  { k: '100 % gratuit', v: 'Sans inscription' },
  { k: 'pdf', v: 'Téléchargement direct' },
] as const;

/** Cartes « Nouveautés V9 » (maquette landing). */
export const GUIDE_CHATGPT_BTP_V9_CARDS = [
  {
    title: 'Tarifs et abonnements',
    text: 'Grilles ChatGPT observées fin novembre 2026 pour cadrer le budget PME.',
  },
  {
    title: 'Sécurité et RGPD',
    text: 'Bonnes pratiques sur les données chantier, plugins et relecture.',
  },
  {
    title: 'Microsoft 365',
    text: 'Excel, Word et PowerPoint : intégrations utiles au BTP.',
  },
  {
    title: 'Comparatif Claude / ChatGPT',
    text: 'Choisir l’outil selon vos usages documentaires et vos équipes.',
  },
] as const;

/** Sommaire visuel — 4 parties (maquette). */
export const GUIDE_CHATGPT_BTP_CHAPTERS = [
  { n: 1, title: 'Prendre en main ChatGPT', text: 'Interface, Chat, mode Work et méthode CRAFT.' },
  { n: 2, title: 'Utiliser ChatGPT au quotidien', text: 'Compte rendu, 10 prompts et tâches planifiées.' },
  { n: 3, title: 'Fonctionnalités avancées', text: 'Projets, skills, Espace, plugins et Codex.' },
  { n: 4, title: 'Déployer en entreprise', text: 'Sécurité, tarifs, comparatif et plan sur 30 jours.' },
] as const;

export const GUIDE_CHATGPT_BTP_FINAL_CTA = {
  title: 'Téléchargez gratuitement le guide ChatGPT BTP',
  text: 'PDF illustré, 10 prompts métier et démonstration de compte rendu — pour intégrer ChatGPT dans vos routines chantier, avec relecture humaine.',
} as const;

/** Libellés compacts — bandeau 8 fonctionnalités (maquette). */
export const GUIDE_CHATGPT_BTP_FEATURE_STRIP = [
  { key: 'Le prompt', label: 'Prompts' },
  { key: 'Le projet', label: 'Projets' },
  { key: 'Le skill', label: 'Skills' },
  { key: 'L’Espace', label: 'Espace' },
  { key: 'Plugins (connecteurs)', label: 'Plugins' },
  { key: 'Mode Work', label: 'Mode Work' },
  { key: 'Images et visuels', label: 'Images' },
  { key: 'Tâches planifiées', label: 'Tâches planifiées' },
] as const;

export const GUIDE_CHATGPT_BTP_V9_NOUVEAUTES = [
  'Tarifs des abonnements ChatGPT (relevés fin novembre 2026).',
  'Sécurité, confidentialité et RGPD appliqués au BTP.',
  'ChatGPT dans Microsoft 365 — intégrations et limites.',
  'Comparatif Claude et ChatGPT pour choisir selon le contexte.',
] as const;

export const GUIDE_CHATGPT_BTP_EDITIONS_ANTERIEURES = [
  'Prise en main Chat et mode Work, méthode CRAFT.',
  'Projets, skills, Espace partagé et plugins sur des cas chantier.',
  'Démonstration de compte rendu et 10 prompts prêts à copier.',
  'Plan de démarrage sur 30 jours pour ancrer les routines.',
] as const;

export const GUIDE_CHATGPT_BTP_SOMMAIRE_PDF = [
  {
    rubrique: 'Partie 1 — Prendre en main ChatGPT',
    items: [
      { label: 'Prise en main — interface et premiers réglages', page: 4 },
      { label: 'Les prompts et la méthode CRAFT', page: 5 },
    ],
  },
  {
    rubrique: 'Partie 2 — Utiliser ChatGPT au quotidien sur les chantiers',
    items: [
      { label: 'Démonstration — compte rendu de chantier', page: 6 },
      {
        label:
          'Bibliothèque — 10 prompts chantier (CR, constat, riverain, CCTP, réunion, devis, PPSPS, réserves, DOE, accueil sécurité)',
        page: 7,
      },
      { label: 'Tâches planifiées et une journée type', page: 17 },
    ],
  },
  {
    rubrique: 'Partie 3 — Maîtriser les fonctionnalités avancées',
    items: [
      { label: 'Projets ChatGPT', page: 8 },
      { label: 'Skills', page: 9 },
      { label: 'L’Espace', page: 10 },
      { label: 'Plugins (connecteurs)', page: 11 },
      { label: 'Mode Work, navigation assistée et visuels', page: 12 },
      { label: 'Application de bureau', page: 13 },
      { label: 'Codex', page: 14 },
      { label: 'Autres fonctions utiles', page: 15 },
      { label: 'ChatGPT dans Microsoft 365', page: 16 },
    ],
  },
  {
    rubrique: 'Partie 4 — Déployer ChatGPT dans son entreprise',
    items: [
      { label: 'Limites et vigilance', page: 18 },
      { label: 'Sécurité et RGPD', page: 19 },
      { label: 'Questions fréquentes (dans le PDF)', page: 20 },
      { label: 'Choisir son outil — comparatif', page: 21 },
      { label: 'Tarifs des abonnements', page: 22 },
      { label: 'Plan de démarrage sur 30 jours', page: 23 },
    ],
  },
] as const;

export const GUIDE_CHATGPT_BTP_FEATURES = [
  {
    name: 'Le prompt',
    usage: 'Une consigne ponctuelle avec la méthode CRAFT.',
    note: 'Accessible sur les offres courantes ; limitez les données sensibles.',
  },
  {
    name: 'Le projet',
    usage: 'Dossier chantier : instructions, fichiers du marché, historique des chats.',
    note: 'Fonctionnalité selon offre Team / Business — un projet par chantier ou client.',
  },
  {
    name: 'Le skill',
    usage: 'Fiche méthode de l’entreprise, même trame à chaque fois.',
    note: 'Selon abonnement ; partage d’équipe selon l’offre Business.',
  },
  {
    name: 'L’Espace',
    usage: 'Pages, présentations, feuilles de calcul, images.',
    note: 'Périmètre et quotas selon l’offre — contenu à relire avant diffusion.',
  },
  {
    name: 'Plugins (connecteurs)',
    usage: 'Lire messagerie, fichiers ou outils connectés selon configuration.',
    note: 'Administration entreprise requise pour la plupart des plugins métier.',
  },
  {
    name: 'Mode Work',
    usage: 'Enchaîner les étapes d’une tâche longue avec vos fichiers.',
    note: 'Disponibilité selon offre ; validation humaine à chaque livrable.',
  },
  {
    name: 'Images et visuels',
    usage: 'Affiches, consignes sécurité, supports riverains.',
    note: 'Qualité variable — vérifier mentions légales et charte entreprise.',
  },
  {
    name: 'Tâches planifiées',
    usage: 'Exécution à heure fixe (ex. point réserves hebdomadaire).',
    note: 'Selon abonnement ; paramétrage admin recommandé.',
  },
] as const;

export const GUIDE_CHATGPT_BTP_CHECKLIST = [
  'Relire chaque ligne d’un compte rendu : l’IA peut ajouter des actions plausibles mais absentes de vos notes.',
  'Comptes entreprise, pas de pièces confidentielles non anonymisées.',
  'Double contrôle des montants, délais et entreprises citées.',
  'Vérifier les références réglementaires (DTU, normes) avant décision.',
  'Valider chaque livrable par un professionnel avant envoi ou archivage chantier.',
] as const;

export const GUIDE_CHATGPT_BTP_FAQ: readonly GuideFaqItem[] = [
  {
    question: 'Le guide ChatGPT BTP est-il gratuit ?',
    answer: 'Oui, en PDF, sans inscription.',
  },
  {
    question: 'Quelle offre ChatGPT pour une PME du BTP ?',
    answer: 'ChatGPT Business, dès 2 utilisateurs. Tarifs relevés le 28 novembre 2026 dans le guide.',
  },
  {
    question: 'Qu’est-ce que le mode Work de ChatGPT ?',
    answer:
      'Le mode où ChatGPT enchaîne seul les étapes d’une tâche longue, avec vos fichiers et vos plugins.',
  },
  {
    question: 'ChatGPT ou Claude : lequel choisir ?',
    answer:
      'Le guide contient un comparatif d’une page. Le premier critère est l’outil que vos équipes utiliseront vraiment.',
  },
  {
    question: 'Existe-t-il le même guide pour Claude ?',
    answer: 'Oui, le guide Claude BTP (gratuit, PDF).',
  },
] as const;

export const GUIDE_CHATGPT_BTP_RESSOURCES_LINKS = [
  { href: LINKS.guideClaudeBtpConducteur, label: 'Le guide Claude BTP (gratuit, PDF)' },
  { href: LINKS.guideConducteurTravauxIaBtp, label: 'Guide conducteur de travaux — skills et tutos' },
  { href: LINKS.guideChefDeChantierOfc, label: 'Guide du chef de chantier — 6 skills Claude' },
  { href: LINKS.guideChargeAffairesOfc, label: 'Guide du chargé d’affaires — 12 cas Claude' },
  { href: LINKS.iaCompteRenduChantier, label: 'Compte rendu de chantier avec l’IA' },
  { href: LINKS.ressourcesTutos, label: 'Index des tutoriels IA BTP' },
  { href: LINKS.formations, label: 'Formations IA BTP en présentiel' },
  { href: LINKS.ressources, label: 'Toutes les ressources gratuites' },
] as const;

export const GUIDE_CHATGPT_BTP_AUTHOR_BIO =
  'Laure Olivié est la fondatrice de l’organisme de formation Laure Olivié, certifié Qualiopi. Ex-dirigeante d’ALIA BTP, elle a 7 ans d’expérience dans le BTP et est instructrice LinkedIn Learning. Avec son équipe de formateurs issus du BTP, elle forme les PME du BTP à l’IA, en présentiel en Île-de-France.';

export const GUIDE_CHATGPT_BTP_AVANT_APRES = {
  avant:
    'Notes brutes (exemple fictif — chantier « Groupe scolaire des Tilleuls ») : « Réunion MOE 14h — retard cloison lot 3 — réserve fuite hall ».',
  apres:
    'Compte rendu structuré — avec le risque signalé dans le guide : ChatGPT peut ajouter une action absente des notes si vous ne imposez pas « N’invente rien » et une relecture ligne par ligne.',
} as const;