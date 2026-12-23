import { LINKS } from '@/lib/internal-links';
import type { GuideFaqItem } from '@/lib/schema/guide';

export const GUIDE_CLAUDE_BTP_PATH = '/ressources/guide-claude-btp' as const;

export const GUIDE_CLAUDE_BTP_SCHEMA_NAME =
  'Guide Claude pour le BTP — usages concrets pour le conducteur de travaux';

export const GUIDE_CLAUDE_BTP_H1 =
  'Guide Claude pour le BTP. Des usages concrets pour le conducteur de travaux.';

export const GUIDE_CLAUDE_BTP_INTRO =
  'Découvrez comment utiliser Claude dans vos activités quotidiennes : comptes rendus de chantier, analyse de CCTP, courriers, planning, suivi des réserves et préparation des livrables.';

export const GUIDE_CLAUDE_BTP_INTRO_SECOND =
  'Un guide pratique illustré de captures d’écran pour intégrer progressivement l’intelligence artificielle dans votre entreprise du BTP.';

export const GUIDE_CLAUDE_BTP_FORMATION_CODE = 'NIV-04' as const;

/** Ancres de navigation — page web (sans doublon d’URL). */
export const GUIDE_CLAUDE_BTP_WEB_SOMMAIRE = [
  { id: 'presentation-guide-claude', label: 'Présentation du guide' },
  { id: 'fonctionnalites-claude', label: 'Fonctionnalités Claude appliquées au BTP' },
  { id: 'nouveautes-v9', label: 'Nouveautés de la version 9' },
  { id: 'prompts-claude-btp', label: 'Bibliothèque de 10 prompts métier' },
  { id: 'methode-analyse-cctp-claude', label: 'Analyser un CCTP avec Claude' },
  { id: 'parcours-sommaire', label: 'Parcours en 4 parties' },
  { id: 'sommaire-pdf', label: 'Sommaire détaillé du PDF' },
  { id: 'exemple-avant-apres', label: 'Exemple avant / après' },
  { id: 'checklist-prudence', label: 'Checklist « Es-tu sûr ? »' },
  { id: 'audience-claude', label: 'À qui s’adresse ce guide ?' },
  { id: 'formation-associee', label: 'Formation associée' },
  { id: 'faq', label: 'Questions fréquentes' },
  { id: 'ressources-complementaires', label: 'Ressources complémentaires' },
] as const;

/** Vue d’ensemble des 4 parties du PDF (cartes numérotées). */
export const GUIDE_CLAUDE_BTP_PARCOURS = [
  {
    step: 1,
    title: 'Prendre en main Claude',
    description: 'Interface, premiers réglages et méthode CRAFT pour rédiger des prompts efficaces.',
    anchor: 'sommaire-pdf',
  },
  {
    step: 2,
    title: 'Utiliser Claude au quotidien',
    description: 'Compte rendu de chantier, bibliothèque de 10 prompts et journée type sur le terrain.',
    anchor: 'prompts-claude-btp',
  },
  {
    step: 3,
    title: 'Maîtriser les fonctionnalités avancées',
    description: 'Projets, skills, artefacts, connecteurs, Claude in Chrome, Design, Code et Microsoft 365.',
    anchor: 'fonctionnalites-claude',
  },
  {
    step: 4,
    title: 'Déployer Claude en entreprise',
    description: 'Sécurité, RGPD, comparatif d’outils, tarifs et plan de démarrage sur 30 jours.',
    anchor: 'sommaire-pdf',
  },
] as const;

/** Sommaire thématique aligné sur le PDF V9 (numéros de page du fichier). */
export const GUIDE_CLAUDE_BTP_SOMMAIRE = [
  {
    rubrique: 'Partie 1 — Prendre en main Claude',
    items: [
      { label: 'Prise en main — interface et premiers réglages', page: 4 },
      { label: 'Les prompts et la méthode CRAFT', page: 5 },
    ],
  },
  {
    rubrique: 'Partie 2 — Utiliser Claude au quotidien sur les chantiers',
    items: [
      { label: 'Démonstration — compte rendu de chantier', page: 6 },
      {
        label:
          'Bibliothèque — 10 prompts chantier (CR, constat, riverain, CCTP, réunion, devis, PPSPS, réserves, DOE, accueil sécurité)',
        page: 7,
      },
      { label: 'Une journée type avec Claude', page: 18 },
    ],
  },
  {
    rubrique: 'Partie 3 — Maîtriser les fonctionnalités avancées',
    items: [
      { label: 'Projets Claude', page: 8 },
      { label: 'Skills', page: 9 },
      { label: 'Un skill en action', page: 10 },
      { label: 'Artefacts', page: 11 },
      { label: 'Connecteurs', page: 12 },
      { label: 'Claude in Chrome et Claude Design', page: 13 },
      { label: 'Application de bureau', page: 14 },
      { label: 'Claude Code', page: 15 },
      { label: 'Autres fonctions utiles', page: 16 },
      { label: 'Claude pour Microsoft 365', page: 17 },
    ],
  },
  {
    rubrique: 'Partie 4 — Déployer Claude dans son entreprise',
    items: [
      { label: 'Limites et vigilance', page: 19 },
      { label: 'Sécurité et RGPD', page: 20 },
      { label: 'Questions fréquentes (dans le PDF)', page: 21 },
      { label: 'Choisir son outil — comparatif', page: 22 },
      { label: 'Tarifs des abonnements', page: 23 },
      { label: 'Plan de démarrage sur 30 jours', page: 24 },
    ],
  },
] as const;

/** Bandeau chiffres — la clé « pages » est interpolée côté page avec `GUIDES.claude.pages`. */
export const GUIDE_CLAUDE_BTP_STATS = [
  { k: 'pages', v: 'Guide pratique illustré' },
  { k: '10 prompts métier', v: 'Prêts à copier dans le PDF' },
  { k: 'Version V9', v: 'Édition novembre 2026' },
  { k: 'Accès 100 % gratuit', v: 'Sans inscription' },
] as const;

export const GUIDE_CLAUDE_BTP_HERO_LABEL = 'Guide gratuit' as const;

export const GUIDE_CLAUDE_BTP_TRUST_PILLS = [
  { title: 'Concret et opérationnel', text: 'Captures d’écran et démonstrations pas à pas.' },
  { title: 'Pensé métier', text: 'Conducteur de travaux, chefs de chantier et équipes travaux.' },
  { title: 'À jour', text: 'Tarifs, RGPD et Microsoft 365 relevés en novembre 2026.' },
  { title: 'Approuvé par le terrain', text: 'Conçu à partir des formations OFC en Île-de-France.' },
] as const;

/** Cartes « Nouveautés V9 » (maquette landing). */
export const GUIDE_CLAUDE_BTP_V9_CARDS = [
  {
    title: 'Tarifs et abonnements',
    text: 'Grilles Claude observées fin novembre 2026 pour cadrer le budget PME.',
  },
  {
    title: 'Sécurité et RGPD',
    text: 'Bonnes pratiques sur les données chantier, connecteurs et relecture.',
  },
  {
    title: 'Microsoft 365',
    text: 'Périmètre des intégrations utiles au BTP et limites à connaître.',
  },
  {
    title: 'Comparatif d’outils',
    text: 'Claude et ChatGPT : comment choisir selon vos usages documentaires.',
  },
] as const;

/** Cartes « Claude au quotidien » (maquette — 4 usages). */
export const GUIDE_CLAUDE_BTP_QUOTIDIEN = [
  {
    title: 'Comptes rendus de chantier',
    text: 'Structurer présents, avancement, observations et tableau d’actions à partir de vos notes.',
    anchor: 'prompts-claude-btp',
  },
  {
    title: 'Courriers et relances',
    text: 'Constats de retard, réponses riverains et relances entreprises avec un ton professionnel.',
    anchor: 'prompts-claude-btp',
  },
  {
    title: 'Analyse de CCTP',
    text: 'Synthèse des contraintes, essais et points d’arrêt — chaque point cité avec son article.',
    anchor: 'prompts-claude-btp',
  },
  {
    title: 'Suivi des réserves',
    text: 'Tableaux de réserves, DOE et courriers de levée — modèles à adapter et valider.',
    anchor: 'prompts-claude-btp',
  },
] as const;

/** Focus maquette — 4 briques (le détail complet reste dans le PDF). */
export const GUIDE_CLAUDE_BTP_FEATURES_FOCUS = ['Projets', 'Skills', 'Artefacts', 'Connecteurs'] as const;

/** Sommaire visuel — 6 chapitres (colonne gauche maquette). */
export const GUIDE_CLAUDE_BTP_CHAPTERS = [
  { n: 1, title: 'Prendre en main Claude', text: 'Interface, premiers réglages et méthode CRAFT.' },
  { n: 2, title: 'Compte rendu de chantier', text: 'Démonstration complète sur un cas fictif.' },
  { n: 3, title: 'Bibliothèque de 10 prompts', text: 'CR, CCTP, devis, PPSPS, réserves, DOE…' },
  {
    n: 4,
    title: 'Fonctionnalités avancées',
    text: 'Projets, skills, artefacts, connecteurs, Claude Code et M365.',
  },
  {
    n: 5,
    title: 'Déployer Claude en entreprise',
    text: 'Sécurité, comparatif, tarifs et plan sur 30 jours.',
  },
  { n: 6, title: 'Checklist de prudence', text: 'Relire et valider chaque livrable avant envoi.' },
] as const;

export const GUIDE_CLAUDE_BTP_FINAL_CTA = {
  title: 'Téléchargez gratuitement le Guide Claude pour le BTP',
  text: 'PDF illustré, 10 prompts métier et méthode CRAFT — pour intégrer Claude dans vos routines chantier, avec relecture humaine.',
} as const;

/** Exemple fictif du PDF (chantier « Groupe scolaire des Tilleuls ») — légendes sous visuels avant/après. */
export const GUIDE_CLAUDE_BTP_AVANT_APRES = {
  avant:
    'Notes brutes : « Réunion MOE 14h — retard cloison lot 3 — réserve fuite hall — manque plan VMC — SSI à confirmer ».',
  apres:
    'Compte rendu structuré : présents, avancement par lot, observations, tableau d’actions. Les zones « À confirmer » signalent ce que le conducteur doit valider avant envoi.',
} as const;

export const GUIDE_CLAUDE_BTP_V9_NOUVEAUTES = [
  'Tarifs des abonnements Claude (relevés fin novembre 2026).',
  'Sécurité, confidentialité et RGPD appliqués au BTP.',
  'Claude pour Microsoft 365 — intégrations et limites.',
  'Comparatif Claude et ChatGPT pour choisir selon le contexte.',
] as const;

export const GUIDE_CLAUDE_BTP_EDITIONS_ANTERIEURES = [
  'Captures d’écran pas à pas et méthode CRAFT.',
  'Projets, skills, artefacts et connecteurs expliqués sur des cas chantier.',
  'Claude in Chrome, Claude Design, application de bureau et Claude Code (selon abonnement).',
  'Checklist de relecture et 10 prompts prêts à copier.',
] as const;

export const GUIDE_CLAUDE_BTP_FEATURES = [
  {
    name: 'Conversations',
    usage: 'Rédiger des courriers et analyser des documents',
    note: 'Accessible sur les offres grand public et entreprise ; capacités variables selon le plan.',
  },
  {
    name: 'Projets',
    usage: 'Organiser les informations d’un chantier',
    note: 'Fonctionnalité Pro / Team — un projet par chantier ou par client.',
  },
  {
    name: 'Skills',
    usage: 'Standardiser les comptes rendus et livrables',
    note: 'Pro, Team ou supérieur ; partage d’équipe selon l’offre.',
  },
  {
    name: 'Artefacts',
    usage: 'Produire des supports et outils interactifs',
    note: 'Selon abonnement ; le livrable reste à valider par un professionnel.',
  },
  {
    name: 'Connecteurs',
    usage: 'Exploiter les informations des outils connectés',
    note: 'Configuration admin sur les offres entreprise ; périmètre Drive, messagerie, etc. selon le connecteur.',
  },
  {
    name: 'Claude in Chrome',
    usage: 'Assister certaines tâches dans le navigateur',
    note: 'Extension dédiée ; l’utilisateur valide chaque action sensible.',
  },
  {
    name: 'Claude Design',
    usage: 'Concevoir des supports visuels',
    note: 'Disponibilité et quotas selon l’offre — vérifier sur claude.ai.',
  },
  {
    name: 'Claude Code',
    usage: 'Développer des petits outils métier',
    note: 'Offres incluant Claude Code ; pas indispensable pour les usages décrits dans le guide.',
  },
  {
    name: 'Microsoft 365',
    usage: 'Exploiter les intégrations disponibles',
    note: 'Couvert en V9 : périmètre et conditions d’accès détaillés dans le PDF.',
  },
] as const;

export const GUIDE_CLAUDE_BTP_CHECKLIST = [
  'Vérifier les informations produites par l’IA.',
  'Contrôler les références contractuelles (CCTP, CCAP, marché).',
  'Vérifier normes et DTU auprès des sources compétentes — ne pas se fier à une citation IA seule.',
  'Anonymiser les données sensibles selon le contexte et la politique entreprise.',
  'Identifier les informations manquantes et demander complément avant diffusion.',
  'Faire valider les documents par le professionnel responsable avant envoi.',
] as const;

export const GUIDE_CLAUDE_BTP_AUDIENCE = [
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
    title: 'Assistantes travaux',
    text: 'Standardisation des modèles, relances DOE et suivi des réserves.',
  },
  {
    title: 'Directeurs d’exploitation',
    text: 'Homogénéiser les livrables et déployer projets et skills à l’échelle des équipes.',
  },
  {
    title: 'Dirigeants de PME du BTP',
    text: 'Cadrer abonnements, sécurité des données et plan de démarrage sur 30 jours.',
  },
] as const;

export const GUIDE_CLAUDE_BTP_FAQ: readonly GuideFaqItem[] = [
  {
    question: 'Le guide Claude BTP est-il gratuit ?',
    answer:
      'Oui. Le PDF V9 se télécharge depuis cette page, sans inscription. Il complète une formation présentielle mais ne la remplace pas.',
  },
  {
    question: 'Faut-il savoir coder pour utiliser Claude ?',
    answer:
      'Non pour la grande majorité des usages du guide : tout se fait en français. Claude Code est optionnel et se pilote par consignes textuelles.',
  },
  {
    question: 'Quel abonnement Claude choisir pour une PME du BTP ?',
    answer:
      'Pour plusieurs utilisateurs et le partage de projets ou skills, l’offre Team est en général le bon point de départ. Le guide V9 détaille les tarifs observés fin novembre 2026 et les différences entre offres.',
  },
  {
    question: 'Quelle différence entre un projet et un skill ?',
    answer:
      'Le projet conserve le contexte d’un chantier (pièces, consignes, historique). Le skill encapsule une méthode réutilisable — par exemple la trame du compte rendu — appelée à la demande.',
  },
  {
    question: 'Claude peut-il analyser un CCTP ou un CCAP ?',
    answer:
      'Oui pour structurer une synthèse ou une fiche de points d’attention, à partir des pièces que vous fournissez. Les références contractuelles doivent être relues et validées par un professionnel.',
  },
  {
    question: 'Comment protéger les données de ses chantiers ?',
    answer:
      'Compte entreprise, règles d’anonymisation, choix des connecteurs et des pièces jointes : le guide aborde la sécurité et le RGPD (p. 20 du PDF). Aucune donnée critique ne doit être saisie sans cadre validé en interne.',
  },
  {
    question: 'Claude remplace-t-il les logiciels métier ?',
    answer:
      'Non. Claude assiste la rédaction et l’analyse documentaire ; le planning, le chiffrage et les outils de gestion de chantier restent vos références.',
  },
  {
    question: 'Existe-t-il une formation Claude dédiée au BTP ?',
    answer:
      'Oui : la formation « Maîtriser Claude AI pour le BTP » (7 h, présentiel en Île-de-France) est dispensée par l’organisme de formation Laure Olivié, certifié Qualiopi. Prise en charge OPCO (Atlas, Constructys, OPCO EP) selon éligibilité.',
  },
] as const;

export const GUIDE_CLAUDE_BTP_RESSOURCES_LINKS = [
  { href: LINKS.guideConducteurTravauxIaBtp, label: 'Guide conducteur de travaux — édition 2 (pack TRAVAUX)' },
  { href: LINKS.guideChatgptBtpConducteur, label: 'Guide ChatGPT BTP — V9, 10 prompts' },
  { href: LINKS.guideChefDeChantierOfc, label: 'Guide du chef de chantier — 6 skills Claude' },
  { href: LINKS.guideChargeAffairesOfc, label: 'Guide du chargé d’affaires — 12 cas Claude' },
  { href: LINKS.ressourcesTutos, label: 'Index des tutoriels IA BTP' },
  { href: LINKS.formations, label: 'Catalogue des formations IA BTP' },
  { href: LINKS.ressources, label: 'Toutes les ressources gratuites' },
] as const;

export const GUIDE_CLAUDE_BTP_EN_BREF =
  'Le guide Claude BTP explique, en 25 pages et avec des captures d’écran, comment un conducteur de travaux utilise Claude au quotidien : comptes rendus de chantier, courriers, synthèse de CCTP, planning et suivi des réserves. Gratuit et sans inscription, il a été rédigé par Laure Olivié (organisme de formation Laure Olivié, certifié Qualiopi) à partir de ses formations en entreprise, en présentiel en Île-de-France.';