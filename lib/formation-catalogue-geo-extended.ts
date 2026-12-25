/**
 * Sections GEO explicites — fiches catalogue.
 * Réponses factuelles pour moteurs IA ; alignées sur le contenu visible.
 */
import type { FormationCatalogueCode } from '@/lib/formation-catalogue-visibility';
import {
  CATALOGUE_DUREE_SESSION_METIER,
  getFormationByCode,
  isFormationSurDevis,
  libelleDureeFormation,
} from '@/data/formations';
import { LINKS } from '@/lib/internal-links';
import { MODALITE_PEDAGOGIQUE_CATALOGUE } from '@/lib/infos-pratiques-catalogue';
import { getFormationCatalogueByRef } from '@/lib/formations-catalogue-display';
import { SITE_INTER_LIEU_COURT } from '@/lib/site-config';

export type FormationGeoMaillageLink = {
  href: string;
  label: string;
};

export type FormationCatalogueGeoExtended = {
  queApprendre: string;
  documentsBtp: readonly string[];
  outilsIa: readonly string[];
  dureeReponse: string;
  livrables: readonly string[];
  debutants: string;
  propresDossiers: string;
  iaRemplacePro: string;
  deroulement: string;
  /** ≥ 3 liens vers le hub catalogue et pages pilier du cluster. */
  clusterMaillage: readonly FormationGeoMaillageLink[];
};

const COMMON_DEROULEMENT = `${MODALITE_PEDAGOGIQUE_CATALOGUE}. Alternance démonstrations courtes et ateliers pratiques sur les documents des participants (anonymisés si besoin). Émargement, feuille de présence et certificat de réalisation.`;

const COMMON_PROPRES_DOSSIERS =
  'Oui, lorsque le format le permet : chaque participant travaille de préférence sur ses propres documents professionnels, anonymisés si nécessaire (DCE, CCTP, devis, CR, etc.).';

const COMMON_IA_NON =
  'Non. L’IA assiste l’analyse, la structuration et la rédaction — toute sortie doit être relue et validée par le professionnel avant remise ou diffusion.';

const CLUSTER_BASE: FormationGeoMaillageLink[] = [
  { href: LINKS.formations, label: 'Catalogue des formations IA pour le BTP' },
  { href: LINKS.financement, label: 'Financement Constructys formation IA BTP' },
];

export const FORMATION_CATALOGUE_GEO_EXTENDED: Record<
  FormationCatalogueCode,
  FormationCatalogueGeoExtended
> = {
  'NIV-01': {
    queApprendre:
      'Utiliser ChatGPT et Claude pour rédiger des devis, emails, comptes rendus, trames de DOE et contenus professionnels — avec méthode de prompt et contrôle des résultats.',
    documentsBtp: ['Devis et désignations', 'Comptes rendus de chantier', 'DOE et PV de réception', 'Emails clients et fournisseurs'],
    outilsIa: ['ChatGPT', 'Claude AI'],
    dureeReponse: '',
    livrables: [
      'Bibliothèque de prompts BTP',
      'Trames de devis, comptes rendus, DOE et PV',
      'Checklist de validation humaine',
      'Certificat de réalisation',
    ],
    debutants:
      'Oui — aucun prérequis IA. Savoir utiliser un ordinateur et le français écrit suffit. Idéal comme première formation IA BTP.',
    propresDossiers: COMMON_PROPRES_DOSSIERS,
    iaRemplacePro: COMMON_IA_NON,
    deroulement: COMMON_DEROULEMENT,
    clusterMaillage: [
      ...CLUSTER_BASE,
      { href: LINKS.chatgptArtisans, label: 'ChatGPT pour entreprises BTP' },
      { href: LINKS.formationIaBtpIdfZones, label: 'Formation IA BTP Île-de-France' },
    ],
  },
  'NIV-02': {
    queApprendre:
      'Organiser un DCE, extraire les exigences, croiser les pièces, préparer une checklist de chiffrage et structurer un mémoire technique avec une méthode guidée réutilisable.',
    documentsBtp: ['DCE (RC, CCTP, CCAP, DPGF, BPU)', 'Ancien devis', 'Trame de mémoire technique', 'Checklist avant dépôt'],
    outilsIa: ['Claude AI Pro', 'Claude Cowork'],
    dureeReponse: '',
    livrables: [
      'Grille de lecture du DCE',
      'Checklist des points de chiffrage',
      'Structure de mémoire technique',
      'Bibliothèque de prompts et méthode de validation',
    ],
    debutants:
      'Non : bases d’une IA générative et connaissance générale des appels d’offres requises. Abonnement professionnel à l’outil de session obligatoire.',
    propresDossiers:
      'Oui en intra : un dossier fil rouge collectif (DCE, ancien devis, trame MT) sélectionné avec l’entreprise. En sessions collectives : dossiers pédagogiques anonymisés possibles.',
    iaRemplacePro:
      'Non. L’IA n’assure ni chiffrage définitif, ni conformité de l’offre, ni interprétation juridique. Le professionnel valide prix, quantités, moyens et engagements.',
    deroulement: `${MODALITE_PEDAGOGIQUE_CATALOGUE}. 75 % pratique sur un dossier fil rouge. Accueil, modules métier et bilan — ${CATALOGUE_DUREE_SESSION_METIER} au total.`,
    clusterMaillage: [
      ...CLUSTER_BASE,
      { href: LINKS.iaAnalyseDce, label: 'Analyser un DCE avec l’IA' },
      { href: LINKS.iaMemoireTechnique, label: 'Mémoire technique BTP avec l’IA' },
      { href: LINKS.formationIaMarchePublicTravaux, label: 'Formation IA marchés publics travaux' },
    ],
  },
  'NIV-03': {
    queApprendre:
      'Piloter un chantier avec l’IA : analyser un CCTP, produire des CR, suivre actions et réserves, préparer PPSPS et structurer un DOE.',
    documentsBtp: ['CCTP et DPGF', 'Comptes rendus de chantier', 'PPSPS et documents sécurité', 'PV de réserves et DOE'],
    outilsIa: ['Claude AI (Skills)', 'ChatGPT'],
    dureeReponse: '',
    livrables: ['Bibliothèque de skills BTP (mise à disposition)', 'CR et checklists sur vos dossiers', 'Méthode de suivi documentaire'],
    debutants:
      'Bases IA recommandées (niveau 1 ou pratique régulière). Licence IA payante obligatoire, Claude (Pro ou Team) ou ChatGPT (Plus ou Business), une par participant, payée par l\'entreprise, non incluse dans le tarif.',
    propresDossiers: COMMON_PROPRES_DOSSIERS,
    iaRemplacePro: COMMON_IA_NON,
    deroulement: `${MODALITE_PEDAGOGIQUE_CATALOGUE}. 70 % pratique — 4 modules phasés chantier (installation → sécurité → gestion → administratif).`,
    clusterMaillage: [
      ...CLUSTER_BASE,
      { href: LINKS.formationConducteurTravaux, label: 'Formation IA conducteur de travaux BTP' },
      { href: LINKS.iaCompteRenduChantier, label: 'Compte rendu de chantier avec l’IA' },
      { href: LINKS.promptsIaConducteurTravaux, label: '20 prompts IA conducteur de travaux' },
    ],
  },
  'NIV-04': {
    queApprendre:
      'Structurer des Projets Claude, créer des Skills métier, déléguer la production documentaire à Cowork et connecter Claude à vos outils (messagerie, drive).',
    documentsBtp: ['Dossiers chantier complets', 'CR, mémoires, courriers', 'Modèles entreprise', 'Bibliothèque de skills'],
    outilsIa: ['Claude AI Pro', 'Claude Cowork', 'Claude Code', 'Connecteurs (Gmail, Drive)'],
    dureeReponse: '',
    livrables: ['Projet Claude structuré', 'Skills BTP opérationnels', 'Dossier produit avec Cowork'],
    debutants:
      'Non — formation avancée. Utilisation régulière de Claude et abonnement Claude Pro requis.',
    propresDossiers:
      'Oui — pièces de chantier, CCTP, CCAP et modèles internes apportés par chaque participant.',
    iaRemplacePro: COMMON_IA_NON,
    deroulement: `${MODALITE_PEDAGOGIQUE_CATALOGUE}. 70 % pratique — fil rouge PME BTP du Projet au connecteur fiabilisé.`,
    clusterMaillage: [
      ...CLUSTER_BASE,
      { href: LINKS.formationApplicationMetierBtpNiveau1, label: 'Créer sa première application métier BTP' },
      { href: LINKS.formationPmeBtp, label: 'Déployer l’IA dans une PME du BTP' },
      { href: LINKS.guideClaudeBtpOfc, label: 'Guide Claude BTP — Projects et Skills' },
    ],
  },
  'NIV-05': {
    queApprendre:
      'Préparer CCTP et DPGF, analyser un DCE et comparer les offres, rédiger des comptes rendus et plannings, produire ordres de service et suivre réserves jusqu’à la réception côté maîtrise d’œuvre.',
    documentsBtp: [
      'CCTP, descriptifs et trames de DPGF',
      'DCE (CCTP, CCAP, annexes) et offres des entreprises',
      'Comptes rendus de chantier et plannings courts',
      'Ordres de service, listes de réserves et pièces de réception',
    ],
    outilsIa: ['ChatGPT', 'Claude AI'],
    dureeReponse: '',
    livrables: [
      'Prompts et modèles MOE réutilisables',
      'CCTP / DPGF et synthèse DCE sourcée',
      'CR, tableaux d’actions et suivi des réserves',
    ],
    debutants:
      'Oui pour l’IA — aisance numérique suffisante. Abonnement ChatGPT Plus ou Claude Pro requis.',
    propresDossiers:
      'Oui — CCTP types, DCE, DPGF, CR, OS et réserves apportés par les participants, anonymisés si besoin.',
    iaRemplacePro: COMMON_IA_NON,
    deroulement: `${MODALITE_PEDAGOGIQUE_CATALOGUE}. 70 % pratique — 6 modules (420 min), évaluations intégrées aux exercices.`,
    clusterMaillage: [
      ...CLUSTER_BASE,
      { href: LINKS.guideMaitriseOeuvreIa, label: 'Guide maîtrise d’œuvre × IA' },
      { href: LINKS.formationIaAssistanceMaitriseOuvrage, label: 'Formation IA assistance à maîtrise d’ouvrage' },
      { href: LINKS.iaCompteRenduChantier, label: 'Compte rendu de chantier avec l’IA' },
    ],
  },
  'NIV-12': {
    queApprendre:
      'Rédiger CCTP, descriptif et notice de sécurité incendie, produire métré, DPGF et comparatif des offres, CR de chantier, planning court et réponses aux emails récurrents côté maîtrise d’œuvre.',
    documentsBtp: ['CCTP types et contrats cadres', 'Plans (export PDF / DXF)', 'DPGF chiffrés des entreprises', 'Notes et photos de chantier'],
    outilsIa: ['ChatGPT', 'Claude AI'],
    dureeReponse: '',
    livrables: [
      'Trame de CCTP et descriptif',
      'DPGF, comparatif des offres et base de prix',
      'Gabarit de CR, planning type et bibliothèque de réponses',
    ],
    debutants:
      'Oui pour l’IA — aisance numérique suffisante. Abonnement ChatGPT Plus ou Claude Pro requis.',
    propresDossiers:
      'Oui — CCTP types, plans, DPGF, CR et notes de chantier du cabinet, anonymisés si besoin.',
    iaRemplacePro: COMMON_IA_NON,
    deroulement: `${MODALITE_PEDAGOGIQUE_CATALOGUE}. 70 % pratique sur les dossiers du cabinet — format intra 7 h, complémentaire de la formation maîtrise d’œuvre (7 h).`,
    clusterMaillage: [
      ...CLUSTER_BASE,
      { href: LINKS.formationIaMaitriseOeuvre, label: 'Formation IA maîtrise d’œuvre BTP : CCTP, DPGF et suivi de chantier' },
    ],
  },
  'NIV-11': {
    queApprendre:
      'Protéger les données des consultations, analyser les offres et préparer un rapport d’analyse sourcé, contrôler les livrables MOE et rendre compte au maître d’ouvrage côté AMO.',
    documentsBtp: [
      'Programme, RC, CCTP, CCAP et DPGF',
      'Offres et mémoires techniques des candidats',
      'Avis du contrôleur technique et observations CSPS',
      'CR de comité de pilotage',
    ],
    outilsIa: ['ChatGPT', 'Claude AI'],
    dureeReponse: '',
    livrables: [
      'Assistant « Consultations » et assistant « Pilotage »',
      'Grille et trame de rapport d’analyse des offres',
      'Charte IA et gabarit de CR de pilotage',
    ],
    debutants:
      'Oui pour l’IA — aisance numérique suffisante. Abonnement ChatGPT Plus ou Claude Pro requis.',
    propresDossiers:
      'Oui — consultations et dossiers d’opération réels apportés par les participants, anonymisés si besoin.',
    iaRemplacePro: COMMON_IA_NON,
    deroulement: `${MODALITE_PEDAGOGIQUE_CATALOGUE}. 70 % pratique sur consultations réelles — format intra 7 h, complémentaire de la formation maîtrise d’œuvre.`,
    clusterMaillage: [
      ...CLUSTER_BASE,
      { href: LINKS.formationIaAssistanceMaitriseOuvrage, label: 'Formation IA assistance à maîtrise d’ouvrage' },
      { href: LINKS.formationIaMaitriseOeuvre, label: 'Formation IA maîtrise d’œuvre' },
    ],
  },
  'NIV-06': {
    queApprendre:
      'Cadrer un besoin métier, utiliser le développement assisté par l’IA pour construire un prototype fonctionnel (suivi, CR, tableau documentaire) et tester en sécurisant les données.',
    documentsBtp: [
      'Exports situations de travaux',
      'Notes et CR chantier',
      'Tableaux DICT / PPSPS / attestations',
      'Données fournisseurs anonymisées',
    ],
    outilsIa: ['Développement assisté par l’IA', 'Environnement de développement IA'],
    dureeReponse: '',
    livrables: [
      'Prototype fonctionnel ou socle d’application métier',
      'Cahier des charges et méthode de cadrage',
      'Checklist de contrôle',
    ],
    debutants:
      'Aucune compétence en programmation pour le niveau 1. Une pratique courante de l’IA générative est recommandée.',
    propresDossiers:
      'Oui — jeu de données professionnelles anonymisées recommandé pour l’atelier de construction.',
    iaRemplacePro:
      'Non. Le développement assisté par l’IA aide à produire un prototype ; architecture, sécurité et maintenance peuvent nécessiter un développeur ou un DSI.',
    deroulement: `${MODALITE_PEDAGOGIQUE_CATALOGUE}. Fiche retirée — voir application métier BTP (14 h sur 2 jours, applications métier BTP avec l’IA).`,
    clusterMaillage: [
      ...CLUSTER_BASE,
      { href: LINKS.formationApplicationMetierBtpNiveau2, label: 'Application métier BTP connectée — niveau 2' },
      { href: LINKS.formationMaitriserClaudeAiBtp, label: 'Maîtriser Claude pour le BTP' },
      { href: LINKS.formationIaBtpNiveau1BatimentTp, label: 'Découvrir l’IA générative dans le BTP' },
    ],
  },
  'NIV-07': {
    queApprendre:
      'Structurer une base de données, gérer utilisateurs et rôles, connecter des API, automatiser des workflows métier BTP et produire des documents (devis, CR, PDF).',
    documentsBtp: [
      'Modèles de devis et fiches chantier',
      'Exports tableaux de suivi',
      'Templates CR et rapports',
      'Données clients / affaires anonymisées',
    ],
    outilsIa: ['Développement assisté par l’IA', 'API et services externes', 'Base de données'],
    dureeReponse: '',
    livrables: [
      'Application connectée avec stockage de données',
      'Authentification et gestion des rôles',
      'Automatisations et génération documentaire',
    ],
    debutants:
      'Non — avoir suivi le niveau 1 ou maîtriser des compétences équivalentes (prototype, cahier des charges, interface).',
    propresDossiers:
      'Oui — prototype ou socle existant recommandé ; données anonymisées pour les tests de connexion et d’automatisation.',
    iaRemplacePro:
      'Non. L’objectif est une application connectée fonctionnelle ; la sécurité avancée et la mise en production peuvent nécessiter un développeur ou un DSI.',
    deroulement: `${MODALITE_PEDAGOGIQUE_CATALOGUE}. Fiche retirée — voir application métier BTP (14 h sur 2 jours).`,
    clusterMaillage: [
      ...CLUSTER_BASE,
      { href: LINKS.formationApplicationMetierBtpNiveau1, label: 'Créer sa première application métier BTP' },
      { href: LINKS.formationApplicationMetierBtpNiveau3, label: 'Application métier BTP avancée — niveau 3' },
    ],
  },
  'NIV-08': {
    queApprendre:
      'Intégrer l’IA dans une application métier : analyse documentaire, workflows IA, automatisation de processus BTP, sécurité des données et déploiement.',
    documentsBtp: [
      'DCE et pièces marché',
      'Bibliothèque entreprise',
      'Documents chantier et administratifs',
      'Modèles mémoire technique et CR',
    ],
    outilsIa: ['Intelligence artificielle intégrée', 'Analyse documentaire', 'Workflows IA', 'Automatisations'],
    dureeReponse: '',
    livrables: [
      'Fonctions IA intégrées (analyse, extraction, génération)',
      'Workflow document → analyse → validation humaine',
      'Plan de déploiement et maintenance',
    ],
    debutants:
      'Non — autonomie sur une application simple et compétences niveau 2 (données, utilisateurs, API) ou expérience équivalente.',
    propresDossiers:
      'Oui — documents métier anonymisés pour tester l’analyse documentaire et les workflows IA.',
    iaRemplacePro:
      'Non. La validation finale des documents et décisions métier reste sous la responsabilité de l’utilisateur — l’IA assiste, ne remplace pas le métier.',
    deroulement: `${MODALITE_PEDAGOGIQUE_CATALOGUE}. Fiche retirée — voir application métier BTP (14 h sur 2 jours).`,
    clusterMaillage: [
      ...CLUSTER_BASE,
      { href: LINKS.formationApplicationMetierBtpNiveau2, label: 'Application métier BTP connectée — niveau 2' },
      { href: LINKS.formationMaitriserClaudeAiBtp, label: 'Maîtriser Claude pour le BTP' },
    ],
  },
  'NIV-09': {
    queApprendre:
      'Fonctionnalités clés de ChatGPT et Claude (projets, skills, connecteurs), conception d’assistants métier, atelier sur un cas BTP prioritaire et préparation du déploiement en équipe — sans créer d’application.',
    documentsBtp: [
      'Devis et trames de chiffrage',
      'Comptes rendus de chantier',
      'Courriers et relances',
      'Pièces d’appels d’offres (RC, CCTP)',
      'Documents administratifs chantier (PPSPS, DOE…)',
    ],
    outilsIa: ['ChatGPT (Plus)', 'Claude (Pro)'],
    dureeReponse: '',
    livrables: [
      'Un assistant métier testé (avec grille de contrôle) et un skill adapté ou prêt à finaliser',
      'Bibliothèque de skills BTP personnalisables',
      'Plan d’action individuel sur 30 jours',
      'Accès plateforme de formation pendant 1 an',
      'Attestation individuelle de fin de formation',
    ],
    debutants:
      'Utilisation courante de ChatGPT ou Claude requise. Abonnements Plus/Pro ou comptes entreprise compatibles actifs avant la session.',
    propresDossiers:
      'Oui — modèles et documents métier (anonymisés si besoin). Vérification humaine obligatoire.',
    iaRemplacePro: COMMON_IA_NON,
    deroulement: `${MODALITE_PEDAGOGIQUE_CATALOGUE}. Environ 70 % de pratique — 7 h en présentiel (${SITE_INTER_LIEU_COURT}, intra Île-de-France et, sur demande, Rennes, Nantes, Lyon et Bordeaux), journée de formation effective + atelier cas métier.`,
    clusterMaillage: [
      { href: LINKS.claudeAiBtp, label: 'Guide Claude AI pour le BTP' },
      { href: LINKS.formationMaitriserClaudeAiBtp, label: 'Formation Maîtriser Claude pour le BTP' },
      { href: LINKS.formationChatgptBtp, label: 'Formation ChatGPT BTP' },
      { href: LINKS.avisClients, label: 'Avis clients formation IA BTP' },
    ],
  },
  'NIV-13': {
    queApprendre:
      'Comprendre un agent IA autonome, cartographier une tâche répétitive BTP, configurer un scénario Make AI Agents (devis, relances ou échéances chantier) et documenter les contrôles humains avant mise en production.',
    documentsBtp: [
      'Tableaux de suivi devis',
      'Modèles de relances clients',
      'Listes d’actions chantier',
      'Agendas et plannings d’intervention',
    ],
    outilsIa: ['Make AI Agents'],
    dureeReponse: '',
    livrables: [
      'Scénario Make configuré et testé',
      'Schéma du flux et checklist de validation',
      'Plan d’action 30 jours',
      'Certificat de réalisation',
    ],
    debutants:
      'Formation niveau 1 : bases IA BTP (Les bases de l’IA) ou pratique équivalente de ChatGPT / Claude. Compte Make avec AI Agents actif — non inclus dans le tarif.',
    propresDossiers:
      'Oui — données d’exemple ou documents anonymisés. Aucun envoi client automatisé sans validation explicite.',
    iaRemplacePro: COMMON_IA_NON,
    deroulement: `${MODALITE_PEDAGOGIQUE_CATALOGUE}. 14 h sur 2 jours, dont 10 h de pratique — prototype d’agent testé (devis, CR, demandes d’intervention ou factures au choix).`,
    clusterMaillage: [
      ...CLUSTER_BASE,
      { href: LINKS.formationAgentsIaAutonomesBtp, label: 'Formation agents IA autonomes BTP' },
      { href: LINKS.formationAutomatiserTachesIaBtp, label: 'Automatiser ses tâches avec l’IA dans le BTP' },
      { href: LINKS.formationIaBtpNiveau1BatimentTp, label: 'Formation IA BTP niveau débutant' },
    ],
  },
  'NIV-14': {
    queApprendre:
      'Choisir une tâche répétitive BTP, relier vos outils avec Make, intégrer une étape IA contrôlée, tester cinq situations et documenter le scénario pour l’équipe (relances de devis, actions de CR ou demandes d’intervention).',
    documentsBtp: [
      'Tableaux de suivi devis',
      'Comptes rendus de chantier',
      'Formulaires de demande d’intervention',
      'Modèles de relances',
    ],
    outilsIa: ['Make', 'ChatGPT ou Claude (étape IA)'],
    dureeReponse: '',
    livrables: [
      'Scénario Make testé',
      'Grille de tests',
      'Fiche de fonctionnement',
      'Comparatif temps avant / après',
      'Certificat de réalisation',
    ],
    debutants:
      'Pratique de ChatGPT ou Claude, ou formation niveau 1 IA BTP. Compte Make actif — non inclus dans le tarif.',
    propresDossiers:
      'Oui — données d’exemple ou documents anonymisés. Validation humaine avant envoi ou mise à jour.',
    iaRemplacePro: COMMON_IA_NON,
    deroulement: `${MODALITE_PEDAGOGIQUE_CATALOGUE}. Environ 71 % de pratique — 14 h sur 2 jours dont 10 h d’atelier Make.`,
    clusterMaillage: [
      ...CLUSTER_BASE,
      { href: LINKS.formationAgentsIaAutonomesBtp, label: 'Construire ses agents IA pour le BTP' },
      { href: LINKS.formationAssistantsIaPersonnalisesBtp, label: 'Créer ses assistants IA BTP' },
    ],
  },
  'NIV-10': {
    queApprendre:
      'Cadrer un besoin métier, concevoir une application avec Claude ou ChatGPT, la construire avec comptes et droits, préparer les exports, choisir un hébergement, sécuriser, tester et organiser le déploiement — sans coder.',
    documentsBtp: [
      'Cahier des charges et maquette des écrans',
      'Circuit de validation et export test',
      'Check-list sécurité et recette',
      'Guide utilisateurs et plan d’action 30 jours',
    ],
    outilsIa: ['Claude Team ou ChatGPT Business', 'Hébergement de l’application'],
    dureeReponse: '',
    livrables: [
      'Cahier des charges + maquette des écrans',
      'Application avec comptes utilisateurs',
      'Circuit de validation + export test',
      'Application en ligne, check-list sécurité et recette',
      'Guide utilisateurs + plan d’action 30 jours',
    ],
    debutants:
      'Aucun prérequis en programmation. Niveaux 1 et 2 suivis ou usage de Claude ou ChatGPT. Abonnement Claude Team ou ChatGPT Business non inclus. Ordinateur 8 Go de RAM avec droits administrateur.',
    propresDossiers:
      'Oui — le groupe travaille sur un projet métier défini en amont, avec des documents anonymisés si besoin.',
    iaRemplacePro: COMMON_IA_NON,
    deroulement: `${MODALITE_PEDAGOGIQUE_CATALOGUE}. 70 % pratique — 14 heures sur 2 jours : Jour 1 — concevoir et construire l’application ; Jour 2 — héberger, sécuriser et déployer.`,
    clusterMaillage: [
      ...CLUSTER_BASE,
      { href: LINKS.contact, label: 'Contacter Laure Olivié' },
      { href: LINKS.accessibiliteHandicap, label: 'Accessibilité handicap' },
      { href: LINKS.formationPlateforme, label: 'Espace de formation laureolivie.fr' },
    ],
  },
};

/** Injecte la durée depuis `data/formations.ts`. */
export function getFormationCatalogueGeoExtended(
  ref: FormationCatalogueCode,
): FormationCatalogueGeoExtended {
  const base = FORMATION_CATALOGUE_GEO_EXTENDED[ref];
  const formation = getFormationByCode(ref)!;
  const entry = getFormationCatalogueByRef(ref);
  const duree = libelleDureeFormation(formation);
  const effectif = entry?.effectif ?? '';
  const tarifMention = isFormationSurDevis(formation)
    ? 'Tarif sur devis — financement OPCO selon éligibilité.'
    : 'Tarif HT / participant — financement OPCO selon éligibilité.';
  return {
    ...base,
    dureeReponse: `${duree} en présentiel (${effectif}). ${tarifMention}`,
  };
}
