import { LINKS } from '@/lib/internal-links';
import type { GuideFaqItem } from '@/lib/schema/guide';

export const GUIDE_CHATGPT_BTP_EN_BREF =
  'Le guide ChatGPT BTP montre, en 24 pages et avec des captures d’écran, comment un conducteur de travaux utilise ChatGPT pour ses comptes rendus, courriers, comparatifs de devis et suivi des réserves. Gratuit et sans inscription, il a été rédigé par Laure Olivié (OFC Création d’Entreprise, certifié Qualiopi) à partir de ses formations en entreprise.';

export const GUIDE_CHATGPT_BTP_A_RETENIR = [
  'Un projet ChatGPT par chantier regroupe instructions, fichiers et conversations.',
  'Le mode Work enchaîne seul les étapes d’une tâche longue.',
  'Dans notre test, ChatGPT a ajouté une action absente des notes : chaque ligne d’un CR doit être relue.',
  'Les références citées par l’IA doivent toujours être vérifiées.',
  'Pour une PME, l’offre Business convient dès 2 utilisateurs.',
] as const;

/** Ancres conservées depuis l’ancienne page `GuidePage`. */
export const GUIDE_CHATGPT_BTP_WEB_SOMMAIRE = [
  { id: 'contenu', label: 'Que contient le guide ChatGPT BTP ?' },
  { id: 'pour-qui', label: 'Pour qui est ce guide ?' },
  { id: 'piege', label: 'Le piège à connaître : relire chaque ligne' },
  { id: 'prudence', label: 'Les règles de prudence' },
  { id: 'formation', label: 'Se former en présentiel en Île-de-France' },
  { id: 'a-retenir', label: 'À retenir' },
  { id: 'prompts-chantier', label: 'Les 10 prompts du guide' },
  { id: 'faq', label: 'Questions fréquentes' },
  { id: 'auteur', label: 'Qui a écrit ce guide ?' },
  { id: 'historique', label: 'Historique des mises à jour' },
] as const;

export const GUIDE_CHATGPT_BTP_STATS = [
  { k: '24 pages', v: 'Guide pratique illustré' },
  { k: '0 €', v: 'Gratuit, sans inscription' },
  { k: '10 prompts', v: "Cas d'usage métier" },
  { k: 'V9', v: 'Édition novembre 2026' },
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
  'Laure Olivié est la fondatrice de l’organisme de formation OFC Création d’Entreprise, certifié Qualiopi. Ex-dirigeante d’ALIA BTP, elle a 7 ans d’expérience dans le BTP et est instructrice LinkedIn Learning. Avec son équipe de formateurs issus du BTP, elle forme les PME du BTP à l’IA, en présentiel en Île-de-France.';

export const GUIDE_CHATGPT_BTP_AVANT_APRES = {
  avant:
    'Notes brutes (exemple fictif — chantier « Groupe scolaire des Tilleuls ») : « Réunion MOE 14h — retard cloison lot 3 — réserve fuite hall ».',
  apres:
    'Compte rendu structuré — avec le risque signalé dans le guide : ChatGPT peut ajouter une action absente des notes si vous ne imposez pas « N’invente rien » et une relecture ligne par ligne.',
} as const;