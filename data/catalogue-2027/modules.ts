/**
 * 38 modules uniques — catalogue 2027.
 * Document joint non accessible : contenus synthétisés depuis le brief mission.
 * Compléments pédagogiques marqués via `complementsAValider`.
 */
import { LINKS } from '@/lib/internal-links';
import {
  assertNiveauCoherent,
  dureeHeuresPourNiveau,
  MODULE_ANNEE_DISPONIBILITE,
  moduleIdFromCode,
  NIVEAU_PAR_MODULE,
  prixInterHtPourNiveau,
} from './module-niveaux';
import { getParcoursIdsPourModule } from './parcours-module-index';
import { getModuleProgrammePedagogique, programmeVersChampsCatalogue } from './module-programmes';
import type { CatalogueModule, ModuleCode, ModuleNiveau } from './types';

type ModuleRaw = Omit<
  CatalogueModule,
  'id' | 'niveau' | 'dureeHeures' | 'prixInterHt' | 'anneeDisponibilite' | 'parcoursIds'
> & {
  niveau?: ModuleNiveau;
  /** @deprecated Ignoré — dérivé du niveau. */
  dureeHeures?: number;
};

function enrichCatalogueModule(m: ModuleRaw): CatalogueModule {
  const niveau = m.niveau ?? NIVEAU_PAR_MODULE[m.code];
  const dureeHeures = dureeHeuresPourNiveau(niveau);
  const prixInterHt = prixInterHtPourNiveau(niveau);
  const { dureeHeures: _legacy, niveau: _n, ...rest } = m;
  const prog = getModuleProgrammePedagogique(m.code);
  const progFields = prog ? programmeVersChampsCatalogue(prog) : {};
  return {
    ...rest,
    ...progFields,
    id: moduleIdFromCode(m.code),
    niveau,
    dureeHeures,
    prixInterHt,
    anneeDisponibilite: MODULE_ANNEE_DISPONIBILITE,
    parcoursIds: getParcoursIdsPourModule(m.code),
  };
}

const EVAL_STANDARD =
  'Positionnement amont, exercices professionnels en session et évaluation des acquis en fin de module — intégrée à la durée annoncée.';

const DISPO_2027 = {
  disponibilite: 'ouverture-2027' as const,
  statutEditorial: 'programme-en-preparation' as const,
  href: null,
  pdfProgramme: null,
};

const DISPO_MAINTENANT_VALIDE = {
  disponibilite: 'disponible' as const,
  statutEditorial: 'programme-valide' as const,
};

const MODULES_RAW: readonly ModuleRaw[] = [
  // ── DOMAINE 1 — DIRECTION ──────────────────────────────────────────
  {
    code: 'DIR-01',
    titre: 'Calculer ses prix de revient et fixer ses prix de vente',
    domaineId: 'direction',
    sousDomaine: 'Prix et rentabilité',
    metiers: ['dirigeant', 'assistant-gestion', 'charge-affaires'],
    objectifPrincipal: 'Calculer un prix de revient fiable et fixer un prix de vente cohérent avec la marge ciblée.',
    publicCible: 'Dirigeants, associés, futurs repreneurs et assistants de gestion impliqués dans le chiffrage.',
    prerequis: 'Connaissance de base de l’activité et des postes de coûts de l’entreprise.',
    programme: [
      'Identifier les postes de coûts directs et indirects',
      'Calculer le prix de revient d’une affaire type',
      'Fixer un prix de vente et une marge cible',
      'Contrôler la cohérence du devis avec les coûts réels',
      'IA (ChatGPT — analyse de données) : repérer écarts et hypothèses manquantes sur un tableur pédagogique — montants validés par le professionnel',
    ],
    exercices: [
      'Calcul de prix de revient sur un cas d’affaire PME BTP',
      'Contrôle assisté par IA d’un extrait de coûts + grille d’hypothèses',
    ],
    livrables: [
      'Grille de prix de revient et de prix de vente',
      'Grille de contrôle IA (écarts sourcés, hypothèses explicites)',
    ],
    evaluation:
      'Positionnement amont ; livrable prix de revient contrôlé (échantillon recalculé à la main) ; satisfaction distincte des acquis.',
    dureeHeures: 7,
    ...DISPO_2027,
    motsCles: ['prix de revient', 'marge', 'devis', 'chiffrage', 'IA'],
    complementsAValider: ['Trame Excel de calcul de prix de revient adaptée au bâtiment'],
  },
  {
    code: 'DIR-02',
    titre: 'Piloter ses marges chantier par chantier',
    domaineId: 'direction',
    sousDomaine: 'Pilotage des marges',
    metiers: ['dirigeant', 'charge-affaires', 'conducteur-travaux'],
    objectifPrincipal: 'Suivre la marge affaire par affaire et détecter les dérives avant la clôture.',
    publicCible: 'Dirigeants, chargés d’affaires et conducteurs de travaux.',
    prerequis: 'Notions de prix de revient ou expérience de suivi d’affaires.',
    programme: [
      'Construire un tableau de suivi de marge par chantier',
      'Comparer prévu / réalisé (main-d’œuvre, matériaux, sous-traitance)',
      'Analyser les écarts et décider des actions correctives',
      'Préparer un point de marge pour le comité de direction',
      'IA : synthèse de pilotage (écarts, hypothèses, questions, actions) — décision finale humaine',
    ],
    exercices: [
      'Analyse de marge sur un chantier fil rouge',
      'Note d’aide à la décision assistée par IA à partir du tableau de marge',
    ],
    livrables: [
      'Tableau de pilotage des marges chantier',
      'Synthèse de pilotage IA contrôlée',
    ],
    evaluation:
      'Livrable marge + note de pilotage : écarts exacts, faits vs recommandations, plan d’action priorisé.',
    dureeHeures: 7,
    ...DISPO_2027,
    motsCles: ['marge', 'chantier', 'pilotage', 'écart'],
  },
  {
    code: 'DIR-03',
    titre: 'Organiser sa trésorerie et anticiper ses besoins',
    domaineId: 'direction',
    sousDomaine: 'Trésorerie',
    metiers: ['dirigeant', 'assistant-gestion'],
    objectifPrincipal: 'Anticiper les besoins de trésorerie et organiser le suivi des encaissements / décaissements.',
    publicCible: 'Dirigeants et assistants de gestion.',
    prerequis: 'Accès aux éléments de facturation et de planning des encaissements.',
    programme: [
      'Cartographier les flux de trésorerie typiques du BTP',
      'Construire un prévisionnel de trésorerie simple',
      'Anticiper les besoins liés aux situations et aux délais de paiement',
      'Organiser les relances et le suivi des créances',
    ],
    exercices: ['Prévisionnel de trésorerie sur 8 à 12 semaines'],
    livrables: ['Outil de suivi de trésorerie simplifié'],
    evaluation: EVAL_STANDARD,
    dureeHeures: 7,
    ...DISPO_2027,
    motsCles: ['trésorerie', 'facturation', 'situations', 'encaissements'],
  },
  {
    code: 'DIR-04',
    titre: 'Construire son plan de développement commercial',
    domaineId: 'direction',
    sousDomaine: 'Développement commercial',
    metiers: ['dirigeant', 'charge-affaires'],
    objectifPrincipal: 'Structurer un plan commercial réaliste pour une PME du BTP.',
    publicCible: 'Dirigeants, associés et responsables commerciaux.',
    prerequis: 'Vision claire de l’offre et des marchés ciblés.',
    programme: [
      'Analyser le portefeuille clients et les canaux d’acquisition',
      'Définir des cibles et un objectif d’affaires',
      'Planifier actions commerciales et indicateurs de suivi',
      'Prioriser les moyens (prospection, réseaux, partenariats)',
    ],
    exercices: ['Plan commercial sur 12 mois pour une PME BTP'],
    livrables: ['Plan de développement commercial priorisé'],
    evaluation: EVAL_STANDARD,
    dureeHeures: 14,
    ...DISPO_2027,
    motsCles: ['commercial', 'prospection', 'plan', 'clients'],
  },
  {
    code: 'DIR-05',
    titre: 'Piloter l’IA dans son entreprise : règles d’usage et plan de déploiement',
    domaineId: 'direction',
    sousDomaine: 'Gouvernance IA',
    metiers: ['dirigeant', 'referent-ia'],
    objectifPrincipal:
      'Préparer des règles d’usage, identifier les points à faire valider et construire un plan de déploiement.',
    publicCible: 'Dirigeants, associés et référents IA.',
    prerequis: 'Sensibilisation aux usages IA ou équivalent (Les bases de l’IA recommandé).',
    programme: [
      'Identifier les usages IA prioritaires pour l’entreprise',
      'Préparer des règles d’usage (données, validation humaine, responsabilités)',
      'Identifier les points à faire valider (juridique, assurance, organisation)',
      'Construire un plan de déploiement progressif par métier',
    ],
    exercices: ['Règles d’usage et feuille de route de déploiement'],
    livrables: ['Plan de déploiement IA et trame de règles d’usage'],
    evaluation: EVAL_STANDARD,
    dureeHeures: 7,
    ...DISPO_2027,
    motsCles: ['IA', 'gouvernance', 'règles d’usage', 'déploiement'],
    complementsAValider: [
      'Trame de règles d’usage IA à faire valider (ne constitue pas une conformité AI Act garantie)',
    ],
  },

  // ── DOMAINE 2 — COMMERCIAL ─────────────────────────────────────────
  {
    code: 'COM-01',
    titre: 'Construire des devis clairs et rentables',
    domaineId: 'commercial',
    sousDomaine: 'Devis et chiffrage',
    metiers: ['charge-affaires', 'dirigeant'],
    objectifPrincipal: 'Structurer un devis clair, lisible et rentable pour le client et pour l’entreprise.',
    publicCible: 'Chargés d’affaires, économistes et commerciaux BTP.',
    prerequis: 'Pratique du chiffrage ou accompagnement d’un devis type.',
    programme: [
      'Structurer les postes d’un devis BTP',
      'Rendre le devis lisible pour le client',
      'Vérifier la rentabilité avant envoi',
      'Préparer les options et les exclusions',
      'IA : restructuration assistée + grille avant envoi — prix et marge validés par le professionnel',
    ],
    exercices: [
      'Relecture et restructuration d’un devis',
      'Production d’une grille de vérification avant envoi (assistée par IA)',
    ],
    livrables: ['Trame de devis rentable', 'Grille avant envoi contrôlée'],
    evaluation:
      'Livrable devis : structure lisible, exclusions explicites, aucun prix validé uniquement par l’IA.',
    dureeHeures: 7,
    ...DISPO_2027,
    motsCles: ['devis', 'chiffrage', 'CCTP', 'DPGF'],
  },
  {
    code: 'COM-02',
    titre: 'Préparer ses négociations et organiser ses relances de devis',
    domaineId: 'commercial',
    sousDomaine: 'Négociation et relances',
    metiers: ['charge-affaires', 'dirigeant'],
    objectifPrincipal: 'Préparer une négociation et organiser un suivi de devis sans perdre de marge.',
    publicCible: 'Chargés d’affaires, dirigeants et commerciaux.',
    prerequis: 'Expérience de remise de devis.',
    programme: [
      'Préparer les arguments et les limites de négociation',
      'Organiser le suivi et les relances de devis',
      'Traiter les objections fréquentes',
      'Conclure sans engager l’entreprise au-delà de sa capacité',
    ],
    exercices: ['Plan de relance et simulation de négociation'],
    livrables: ['Grille de préparation à la négociation'],
    evaluation: EVAL_STANDARD,
    dureeHeures: 7,
    ...DISPO_2027,
    motsCles: ['négociation', 'relances', 'devis', 'commercial'],
  },
  {
    code: 'COM-03',
    titre: 'Répondre aux marchés publics : du DCE à la candidature',
    domaineId: 'commercial',
    sousDomaine: 'Marchés publics',
    metiers: ['charge-affaires'],
    objectifPrincipal: 'Analyser un DCE et préparer une candidature structurée aux marchés publics.',
    publicCible: 'Chargés d’affaires, responsables AO et économistes.',
    prerequis: 'Entreprise déjà amenée à répondre à des consultations.',
    programme: [
      'Repérer les pièces du DCE (RC, CCTP, CCAP, DPGF, BPU)',
      'Analyser les critères et les exigences',
      'Préparer le dossier de candidature',
      'Organiser le calendrier de réponse',
    ],
    exercices: ['Analyse d’un DCE fil rouge'],
    livrables: ['Checklist de candidature marchés publics'],
    evaluation: EVAL_STANDARD,
    dureeHeures: 14,
    ...DISPO_2027,
    motsCles: ['DCE', 'CCTP', 'CCAP', 'marchés publics', 'candidature'],
  },
  {
    code: 'COM-04',
    titre: 'Rédiger un mémoire technique adapté aux critères du marché',
    domaineId: 'commercial',
    sousDomaine: 'Mémoire technique',
    metiers: ['charge-affaires'],
    objectifPrincipal: 'Rédiger un mémoire technique aligné sur les critères et pondérations du règlement de consultation.',
    publicCible: 'Chargés d’affaires et rédacteurs d’offres.',
    prerequis: 'Connaissance des pièces d’un DCE.',
    programme: [
      'Lire les critères et pondérations du RC',
      'Structurer le plan du mémoire technique',
      'Rédiger une section guidée avec preuves métier',
      'Contrôler la cohérence avec le chiffrage',
    ],
    exercices: ['Rédaction d’une section de mémoire technique'],
    livrables: ['Plan de mémoire technique et section rédigée'],
    evaluation: EVAL_STANDARD,
    dureeHeures: 7,
    ...DISPO_2027,
    motsCles: ['mémoire technique', 'DCE', 'RC', 'appels d’offres'],
  },
  {
    code: 'COM-05',
    titre: 'Organiser le suivi des avenants, travaux supplémentaires et réclamations',
    domaineId: 'commercial',
    sousDomaine: 'Suivi d’affaire',
    metiers: ['charge-affaires', 'conducteur-travaux'],
    objectifPrincipal: 'Organiser le suivi des avenants, travaux supplémentaires et réclamations sans perte d’information.',
    publicCible: 'Chargés d’affaires et conducteurs de travaux.',
    prerequis: 'Expérience de suivi d’une affaire en cours.',
    programme: [
      'Repérer les faits générateurs d’avenant ou de réclamation',
      'Documenter et chiffrer les travaux supplémentaires',
      'Organiser le suivi des échanges et des validations',
      'Préparer un dossier de réclamation traçable',
    ],
    exercices: ['Dossier d’avenant sur un cas fil rouge'],
    livrables: ['Trame de suivi avenants / TS / réclamations'],
    evaluation: EVAL_STANDARD,
    dureeHeures: 7,
    ...DISPO_2027,
    motsCles: ['avenants', 'travaux supplémentaires', 'réclamations', 'chantier'],
  },
  {
    code: 'COM-06',
    titre: 'Sous-traitance : organiser ses contrats et le suivi des paiements',
    domaineId: 'commercial',
    sousDomaine: 'Sous-traitance',
    metiers: ['charge-affaires', 'dirigeant', 'conducteur-travaux'],
    objectifPrincipal: 'Organiser les contrats de sous-traitance et le suivi des paiements associés.',
    publicCible: 'Dirigeants, chargés d’affaires et conducteurs.',
    prerequis: 'Recours régulier ou occasionnel à la sous-traitance.',
    programme: [
      'Structurer un contrat de sous-traitance',
      'Organiser les pièces et le suivi des prestations',
      'Suivre les paiements et les retenues',
      'Anticiper les points de litige fréquents',
    ],
    exercices: ['Checklist contrat et suivi de paiement sous-traitant'],
    livrables: ['Trame de suivi sous-traitance'],
    evaluation: EVAL_STANDARD,
    dureeHeures: 7,
    ...DISPO_2027,
    motsCles: ['sous-traitance', 'contrats', 'paiements', 'DC4'],
  },

  // ── DOMAINE 3 — TRAVAUX ────────────────────────────────────────────
  {
    code: 'TRA-01',
    titre: 'Préparer un chantier : de la passation à l’ouverture',
    domaineId: 'travaux',
    sousDomaine: 'Préparation de chantier',
    metiers: ['conducteur-travaux', 'chef-chantier'],
    objectifPrincipal: 'Préparer un chantier de la passation à l’ouverture sans oubli critique.',
    publicCible: 'Conducteurs, aides-conducteurs et chefs de chantier en évolution.',
    prerequis: 'Expérience chantier ou accompagnement d’un conducteur.',
    programme: [
      'Réaliser une passation d’affaires complète',
      'Identifier les points techniques et organisationnels',
      'Préparer l’ouverture de chantier',
      'Organiser les premiers livrables et interlocuteurs',
      'IA (ChatGPT, Claude) : extraire contraintes d’organisation d’un CCTP et documents de chantier',
      'IA : préparer liste d’actions avant démarrage, phases et dépendances, informations pour plan d’installation',
      'IA : organiser approvisionnements / livraisons — données saisies et validées par le professionnel',
    ],
    exercices: [
      'Dossier de passation / ouverture sur un cas fil rouge',
      'Checklist de préparation assistée + contrôle des points critiques sur les pièces sources',
    ],
    livrables: [
      'Checklist de préparation de chantier',
      'Tableau des ressources et approvisionnements à vérifier',
    ],
    evaluation: EVAL_STANDARD,
    dureeHeures: 14,
    ...DISPO_2027,
    motsCles: [
      'passation',
      'ouverture chantier',
      'préparation',
      'CCTP',
      'organisation chantier',
      'IA',
      'ChatGPT',
      'Claude',
    ],
  },
  {
    code: 'TRA-02',
    titre: 'Planifier les travaux et actualiser les délais',
    domaineId: 'travaux',
    sousDomaine: 'Planning',
    metiers: ['conducteur-travaux', 'chef-chantier'],
    objectifPrincipal: 'Construire un planning réaliste et l’actualiser face aux aléas.',
    publicCible: 'Conducteurs de travaux et chefs de chantier.',
    prerequis: 'Connaissance du déroulé d’un chantier.',
    programme: [
      'Découper les tâches et les enchaînements',
      'Construire un planning initial',
      'Actualiser les délais et communiquer les écarts',
      'Anticiper les points de blocage',
      'IA (ChatGPT, Claude) : structurer phases et dépendances à partir de durées et moyens renseignés',
      'IA : répartir tâches, équipes et besoins matériels sur un cas pédagogique',
      'IA : comparer scénarios face à un retard ou un aléa — décision humaine',
    ],
    exercices: [
      'Planning et mise à jour sur un chantier type',
      'Planning prévisionnel assisté + scénario d’actualisation contrôlé',
    ],
    livrables: [
      'Planning initial et méthode d’actualisation',
      'Planning prévisionnel à vérifier',
      'Plan d’actions avec responsables et échéances',
    ],
    evaluation: EVAL_STANDARD,
    dureeHeures: 7,
    ...DISPO_2027,
    motsCles: ['planning', 'délais', 'chantier', 'organisation chantier', 'IA', 'ChatGPT', 'Claude'],
  },
  {
    code: 'TRA-03',
    titre: 'Suivre les coûts et analyser les écarts',
    domaineId: 'travaux',
    sousDomaine: 'Suivi des coûts',
    metiers: ['conducteur-travaux', 'charge-affaires'],
    objectifPrincipal: 'Suivre les coûts de chantier et analyser les écarts pour décider à temps.',
    publicCible: 'Conducteurs de travaux et chargés d’affaires.',
    prerequis: 'Accès aux éléments de suivi (heures, matériaux, situations).',
    programme: [
      'Mettre en place un suivi de coûts simple',
      'Comparer prévu / réalisé',
      'Analyser les écarts et leurs causes',
      'Préparer un point de situation chiffré',
    ],
    exercices: ['Analyse d’écarts sur un chantier'],
    livrables: ['Tableau de suivi des coûts'],
    evaluation: EVAL_STANDARD,
    dureeHeures: 7,
    ...DISPO_2027,
    motsCles: ['coûts', 'écarts', 'chantier', 'budget'],
  },
  {
    code: 'TRA-04',
    titre: 'Animer les réunions et rédiger les comptes rendus de chantier',
    domaineId: 'travaux',
    sousDomaine: 'Réunions de chantier',
    metiers: ['chef-chantier', 'conducteur-travaux'],
    objectifPrincipal: 'Animer une réunion de chantier et produire un compte rendu fiable et actionnable.',
    publicCible: 'Chefs de chantier et conducteurs de travaux.',
    prerequis: 'Participation régulière aux réunions de chantier.',
    programme: [
      'Préparer et animer une réunion de chantier',
      'Structurer un compte rendu clair',
      'Suivre les actions et les responsabilités',
      'Transmettre une information fiable à l’équipe et au client',
      'IA (Claude) : ODJ → CR → tableau d’actions — validation humaine avant diffusion',
    ],
    exercices: [
      'Rédaction d’un CR à partir de notes de réunion',
      'Structuration assistée par IA avec contrôle des décisions inventées',
    ],
    livrables: ['Trame de CR de chantier', 'Tableau des actions à valider'],
    evaluation:
      'CR + tableau d’actions : responsables et échéances renseignés ; aucune décision inventée.',
    dureeHeures: 7,
    ...DISPO_2027,
    motsCles: ['compte rendu', 'réunion', 'chantier', 'CR', 'IA'],
  },
  {
    code: 'TRA-05',
    titre: 'Préparer la réception : réserves, DOE et suivi des garanties',
    domaineId: 'travaux',
    sousDomaine: 'Réception',
    metiers: ['conducteur-travaux', 'chef-chantier'],
    objectifPrincipal:
      'Appliquer une méthode de réception : réserves, DOE et suivi des garanties (hors usages IA documentaires — voir le module conduite de travaux).',
    publicCible: 'Conducteurs de travaux et chefs de chantier.',
    prerequis: 'Expérience de fin de chantier ou accompagnement.',
    programme: [
      'Préparer la réception et la levée des réserves',
      'Organiser le DOE et les pièces à transmettre',
      'Suivre les garanties après réception',
      'Séparer méthode de réception et outils numériques d’aide',
    ],
    exercices: ['Plan de réception et checklist DOE'],
    livrables: ['Checklist réception / réserves / DOE'],
    evaluation: EVAL_STANDARD,
    dureeHeures: 7,
    ...DISPO_2027,
    motsCles: ['réception', 'réserves', 'DOE', 'garanties'],
  },

  // ── DOMAINE 4 — MANAGEMENT ─────────────────────────────────────────
  {
    code: 'MAN-01',
    titre: 'Devenir chef d’équipe : organiser et transmettre les consignes',
    domaineId: 'management',
    sousDomaine: 'Prise de poste',
    metiers: ['chef-equipe'],
    objectifPrincipal: 'Répartir les tâches, donner des consignes claires et organiser le travail d’équipe.',
    publicCible: 'Chefs d’équipe et compagnons en évolution.',
    prerequis: 'Expérience terrain et projet d’évolution vers l’encadrement.',
    programme: [
      'Organiser une journée de travail d’équipe',
      'Transmettre des consignes claires et vérifiables',
      'Répartir les tâches selon les compétences',
      'Faire un point de fin de journée',
      'IA : reformuler une consigne validée en fiche de briefing courte — sans inventer de règle sécurité',
    ],
    exercices: [
      'Plan de journée et consignes sur un cas chantier',
      'Production d’une fiche de briefing assistée, testée en binôme',
    ],
    livrables: ['Trame d’organisation d’équipe', 'Fiche de briefing vérifiée'],
    evaluation:
      'Briefing : clarté, fidélité aux consignes validées, aucune règle inventée.',
    dureeHeures: 14,
    ...DISPO_2027,
    motsCles: ['chef d’équipe', 'consignes', 'management', 'chantier'],
  },
  {
    code: 'MAN-02',
    titre: 'Manager une équipe de chantier',
    domaineId: 'management',
    sousDomaine: 'Management de chantier',
    metiers: ['chef-chantier', 'conducteur-travaux', 'dirigeant', 'chef-equipe'],
    objectifPrincipal: 'Manager une équipe de chantier au quotidien : organisation, suivi et communication.',
    publicCible: 'Chefs de chantier, conducteurs et dirigeants encadrant des équipes.',
    prerequis: 'Responsabilité d’encadrement ou évolution prochaine.',
    programme: [
      'Clarifier rôles et responsabilités',
      'Organiser le travail et le suivi des objectifs',
      'Communiquer avec l’équipe et les interlocuteurs chantier',
      'Traiter les situations courantes d’encadrement',
    ],
    exercices: ['Cas de management d’équipe sur chantier'],
    livrables: ['Plan de management d’équipe chantier'],
    evaluation: EVAL_STANDARD,
    dureeHeures: 14,
    ...DISPO_2027,
    motsCles: ['management', 'équipe', 'chantier', 'encadrement'],
  },
  {
    code: 'MAN-03',
    titre: 'Gérer les tensions et les situations difficiles',
    domaineId: 'management',
    sousDomaine: 'Situations difficiles',
    metiers: ['chef-chantier', 'chef-equipe', 'conducteur-travaux'],
    objectifPrincipal: 'Gérer les tensions et les situations difficiles sans dégrader le fonctionnement du chantier.',
    publicCible: 'Chefs de chantier, chefs d’équipe et conducteurs.',
    prerequis: 'Expérience d’encadrement ou de cohabitation d’équipes.',
    programme: [
      'Repérer les signaux de tension',
      'Conduire un entretien difficile',
      'Désamorcer un conflit terrain',
      'Remonter l’information utile à la hiérarchie',
    ],
    exercices: ['Mise en situation d’entretien difficile'],
    livrables: ['Grille de conduite d’entretien'],
    evaluation: EVAL_STANDARD,
    dureeHeures: 7,
    ...DISPO_2027,
    motsCles: ['tensions', 'conflits', 'management', 'entretien'],
  },
  {
    code: 'MAN-04',
    titre: 'Accueillir et intégrer un nouveau salarié ou un apprenti',
    domaineId: 'management',
    sousDomaine: 'Intégration',
    metiers: ['chef-equipe', 'chef-chantier', 'assistant-gestion'],
    objectifPrincipal: 'Accueillir et intégrer un nouveau salarié ou un apprenti sur chantier et en entreprise.',
    publicCible: 'Chefs d’équipe, chefs de chantier et assistants de gestion.',
    prerequis: 'Implication dans l’accueil de nouveaux collaborateurs.',
    programme: [
      'Préparer l’accueil du premier jour',
      'Transmettre consignes, sécurité et organisation',
      'Suivre l’intégration sur les premières semaines',
      'Faire un point d’étape avec le nouvel arrivant',
    ],
    exercices: ['Parcours d’intégration type'],
    livrables: ['Checklist d’accueil et d’intégration'],
    evaluation: EVAL_STANDARD,
    dureeHeures: 7,
    ...DISPO_2027,
    motsCles: ['intégration', 'apprenti', 'accueil', 'RH'],
  },

  // ── DOMAINE 5 — ADMINISTRATION ─────────────────────────────────────
  {
    code: 'ADM-01',
    titre: 'Gérer l’administratif chantier : situations, pièces et relances',
    domaineId: 'administration',
    sousDomaine: 'Administratif chantier',
    metiers: ['assistant-gestion', 'charge-affaires'],
    objectifPrincipal: 'Organiser l’administratif chantier : situations, pièces et relances.',
    publicCible: 'Assistants, secrétaires techniques et gestionnaires.',
    prerequis: 'Pratique de l’administratif BTP ou accompagnement.',
    programme: [
      'Organiser les pièces d’une affaire',
      'Préparer et suivre les situations',
      'Relancer les interlocuteurs',
      'Sécuriser la traçabilité des échanges',
      'IA : contrôle de complétude + modèles de relance — pièces originales vérifiées avant clôture',
    ],
    exercices: [
      'Dossier administratif d’une affaire type',
      'Tableau de manques assisté par IA + courrier de relance contrôlé',
    ],
    livrables: [
      'Trame de suivi situations / pièces / relances',
      'Checklist + modèle de courrier',
    ],
    evaluation:
      'Dossier : manques exacts, relances actionnables, pièces sources contrôlées.',
    dureeHeures: 7,
    ...DISPO_2027,
    motsCles: ['situations', 'administratif', 'chantier', 'relances'],
  },
  {
    code: 'ADM-02',
    titre: 'Préparer son organisation à la facturation électronique',
    domaineId: 'administration',
    sousDomaine: 'Facturation électronique',
    metiers: ['assistant-gestion', 'dirigeant'],
    objectifPrincipal: 'Préparer l’organisation interne à la facturation électronique.',
    publicCible: 'Assistants de gestion et dirigeants.',
    prerequis: 'Responsabilité ou participation à la facturation.',
    programme: [
      'Comprendre les enjeux de la facturation électronique pour l’entreprise',
      'Cartographier le circuit actuel de facturation',
      'Identifier les adaptations organisationnelles nécessaires',
      'Préparer un plan de mise en conformité progressive',
    ],
    exercices: ['Cartographie du circuit de facturation'],
    livrables: ['Plan de préparation à la facturation électronique'],
    evaluation: EVAL_STANDARD,
    dureeHeures: 7,
    ...DISPO_2027,
    motsCles: ['facturation', 'électronique', 'administratif'],
    complementsAValider: [
      'Vérifier toute échéance réglementaire sur une source officielle avant publication des dates',
    ],
  },
  {
    code: 'ADM-03',
    titre: 'Organiser le recrutement et l’intégration dans le BTP',
    domaineId: 'administration',
    sousDomaine: 'Recrutement',
    metiers: ['assistant-gestion', 'dirigeant'],
    objectifPrincipal:
      'Organiser le recrutement et l’intégration — l’IA aide aux annonces et trames d’entretien ; la décision reste humaine.',
    publicCible: 'Assistants de gestion et dirigeants.',
    prerequis: 'Implication dans le recrutement ou l’accueil.',
    programme: [
      'Rédiger une annonce claire (aide IA possible)',
      'Préparer une trame d’entretien',
      'Organiser le processus de sélection avec décision humaine',
      'Préparer l’intégration du collaborateur retenu',
    ],
    exercices: ['Annonce + trame d’entretien sur un poste type'],
    livrables: ['Kit recrutement / intégration'],
    evaluation: EVAL_STANDARD,
    dureeHeures: 7,
    ...DISPO_2027,
    motsCles: ['recrutement', 'entretien', 'intégration', 'IA'],
  },
  {
    code: 'ADM-04',
    titre: 'Les bases de la paie du bâtiment',
    domaineId: 'administration',
    sousDomaine: 'Paie',
    metiers: ['assistant-gestion'],
    objectifPrincipal: 'Comprendre les bases de la paie du bâtiment pour dialoguer avec le prestataire et contrôler les éléments.',
    publicCible: 'Assistants de gestion et gestionnaires RH.',
    prerequis: 'Accès aux éléments de paie ou accompagnement d’un prestataire.',
    programme: [
      'Repérer les spécificités de la paie du bâtiment',
      'Comprendre les éléments variables fréquents',
      'Contrôler les informations transmises au prestataire',
      'Organiser le calendrier et les échanges',
    ],
    exercices: ['Contrôle d’éléments de paie sur un cas type'],
    livrables: ['Checklist de contrôle paie bâtiment'],
    evaluation: EVAL_STANDARD,
    dureeHeures: 14,
    ...DISPO_2027,
    motsCles: ['paie', 'RH', 'bâtiment'],
  },

  // ── DOMAINE 6 — TQP ────────────────────────────────────────────────
  {
    code: 'TQP-01',
    titre: 'Contribuer à la prévention sur chantier : risques, documents et accueil sécurité',
    domaineId: 'technique-qualite-prevention',
    sousDomaine: 'Prévention',
    metiers: ['chef-chantier', 'chef-equipe', 'conducteur-travaux'],
    objectifPrincipal:
      'Repérer les risques, transmettre les informations, comprendre les documents et contribuer à leur préparation — sans produire seul un DUERP ou PPSPS conforme, ni habilitation sécurité.',
    publicCible: 'Chefs de chantier, chefs d’équipe et conducteurs.',
    prerequis: 'Présence régulière sur chantier.',
    programme: [
      'Repérer les risques courants sur chantier',
      'Comprendre le rôle des documents de prévention',
      'Contribuer à la préparation et à la transmission des informations',
      'Accueillir un intervenant sur les points de sécurité essentiels',
      'IA (ChatGPT, Claude) : structurer observations de terrain et points de vigilance',
      'IA : trames d’analyse des risques à compléter, accueil sécurité, quart d’heure sécurité',
      'IA : reformuler consignes, rappels EPI / protections collectives, signalement situation dangereuse',
      'IA : observations → tableau d’actions de prévention — validation par personne compétente',
    ],
    exercices: [
      'Accueil sécurité et contribution à un document de prévention',
      'Support de quart d’heure sécurité et checklist à partir de consignes validées',
    ],
    livrables: [
      'Trame d’accueil sécurité',
      'Support de quart d’heure sécurité',
      'Checklist de points à vérifier',
      'Tableau de suivi des actions de prévention',
    ],
    evaluation: EVAL_STANDARD,
    dureeHeures: 7,
    ...DISPO_2027,
    motsCles: [
      'prévention',
      'sécurité',
      'PPSPS',
      'DUERP',
      'accueil sécurité',
      'EPI',
      'IA',
      'ChatGPT',
      'Claude',
    ],
  },
  {
    code: 'TQP-02',
    titre: 'Comprendre les exigences énergétiques : construction neuve et rénovation',
    domaineId: 'technique-qualite-prevention',
    sousDomaine: 'Énergie',
    metiers: ['conducteur-travaux', 'charge-affaires', 'chef-chantier'],
    objectifPrincipal:
      'Distinguer les exigences énergétiques de la construction neuve et celles de la rénovation.',
    publicCible: 'Conducteurs, chargés d’affaires et chefs de chantier.',
    prerequis: 'Interventions sur opérations neuves ou en rénovation.',
    programme: [
      'Repérer les exigences énergétiques en construction neuve',
      'Repérer les exigences spécifiques à la rénovation',
      'Identifier les points de vigilance chantier',
      'Dialoguer avec les interlocuteurs techniques',
    ],
    exercices: ['Comparatif exigences neuve / rénovation sur un cas'],
    livrables: ['Fiche repères exigences énergétiques'],
    evaluation: EVAL_STANDARD,
    dureeHeures: 7,
    ...DISPO_2027,
    motsCles: ['énergie', 'rénovation', 'construction neuve', 'RE2020'],
  },
  {
    code: 'TQP-03',
    titre: 'Prévenir les non-conformités et les pathologies courantes',
    domaineId: 'technique-qualite-prevention',
    sousDomaine: 'Qualité',
    metiers: ['chef-chantier', 'conducteur-travaux'],
    objectifPrincipal: 'Prévenir les non-conformités et reconnaître les pathologies courantes.',
    publicCible: 'Chefs de chantier et conducteurs de travaux.',
    prerequis: 'Expérience terrain.',
    programme: [
      'Repérer les non-conformités fréquentes',
      'Comprendre les pathologies courantes du bâtiment',
      'Organiser les contrôles utiles en cours de chantier',
      'Documenter et remonter les écarts',
    ],
    exercices: ['Analyse de non-conformités sur photos / cas'],
    livrables: ['Checklist anti non-conformités'],
    evaluation: EVAL_STANDARD,
    dureeHeures: 7,
    ...DISPO_2027,
    motsCles: ['non-conformités', 'pathologies', 'qualité', 'chantier'],
  },

  // ── DOMAINE 7 — NUMÉRIQUE / IA (8 disponibles) ─────────────────────
  {
    code: 'NUM-01',
    titre: 'Les bases de l’IA pour les professionnels du BTP',
    domaineId: 'numerique-ia',
    sousDomaine: 'Initiation IA',
    metiers: ['assistant-gestion', 'dirigeant', 'referent-ia', 'charge-affaires', 'conducteur-travaux'],
    objectifPrincipal:
      'Comprendre l’IA générative et l’utiliser sur des documents BTP : devis, emails, comptes rendus.',
    publicCible:
      'Dirigeants, chargés d’affaires, conducteurs, assistantes et fonctions support des PME du BTP.',
    prerequis: 'Aucun prérequis technique — pratique courante des outils bureautiques.',
    programme: [
      'Principes de l’IA générative et limites',
      'Formuler une demande précise sur un document BTP',
      'Cas pratiques : devis, emails, comptes rendus',
      'Confidentialité et validation humaine',
    ],
    exercices: ['Exercices sur documents métier anonymisés'],
    livrables: ['Méthode de formulation et premiers prompts métier'],
    evaluation: EVAL_STANDARD,
    dureeHeures: 4,
    ...DISPO_MAINTENANT_VALIDE,
    href: LINKS.formationIaBtpNiveau1BatimentTp,
    pdfProgramme: LINKS.pdfProgrammeIaBtpNiveau1BatimentTp,
    legacyCode: 'NIV-01',
    motsCles: ['IA', 'ChatGPT', 'bases', 'devis', 'DOE'],
  },
  {
    code: 'NUM-02',
    titre: 'IA et appels d’offres',
    domaineId: 'numerique-ia',
    sousDomaine: 'Appels d’offres',
    metiers: ['charge-affaires', 'referent-ia'],
    objectifPrincipal:
      'Analyser un DCE, préparer le chiffrage et structurer un mémoire technique avec l’IA.',
    publicCible: 'Chargés d’affaires, responsables AO et économistes.',
    prerequis: 'Les bases de l’IA ou niveau équivalent recommandé.',
    programme: [
      'Organiser les pièces d’un DCE avant analyse',
      'Extraire les exigences avec citation des sources',
      'Préparer une checklist de chiffrage',
      'Structurer un plan de mémoire technique',
    ],
    exercices: ['Dossier fil rouge DCE / mémoire technique'],
    livrables: ['Méthode IA pour AO et trames réutilisables'],
    evaluation: EVAL_STANDARD,
    dureeHeures: 7,
    ...DISPO_MAINTENANT_VALIDE,
    href: LINKS.formationAO,
    pdfProgramme: null,
    pdfARegenerer: true,
    legacyCode: 'NIV-02',
    motsCles: ['DCE', 'CCTP', 'CCAP', 'mémoire technique', 'appels d’offres', 'IA'],
    complementsAValider: [
      'PDF programme : aligner sur session harmonisée 4 h (niveau 2) — ne pas proposer d’ancien PDF 7 h au téléchargement.',
    ],
  },
  {
    code: 'NUM-03',
    titre: 'Maîtriser Claude AI pour le BTP',
    domaineId: 'numerique-ia',
    sousDomaine: 'Claude',
    metiers: ['referent-ia', 'charge-affaires', 'conducteur-travaux', 'dirigeant'],
    objectifPrincipal:
      'Exploiter Claude (Projects, Cowork, Skills) pour industrialiser les usages documentaires BTP.',
    publicCible: 'Référents IA, dirigeants et profils métier avancés.',
    prerequis: 'Les bases de l’IA ou pratique régulière d’un outil d’IA générative.',
    programme: [
      'Structurer l’usage de Claude avec les Projets',
      'Utiliser Skills et Cowork sur des documents BTP',
      'Connecter Claude aux outils en sécurisant les données',
      'Distinguer ce qui doit rester en validation humaine',
    ],
    exercices: ['Mise en place d’un Project et d’un skill métier'],
    livrables: ['Bibliothèque de skills / trames Claude BTP'],
    evaluation: EVAL_STANDARD,
    dureeHeures: 7,
    ...DISPO_MAINTENANT_VALIDE,
    href: LINKS.formationMaitriserClaudeAiBtp,
    pdfProgramme: null,
    pdfARegenerer: true,
    legacyCode: 'NIV-04',
    motsCles: ['Claude', 'IA', 'Skills', 'Projects', 'Cowork'],
    complementsAValider: [
      'PDF programme : aligner sur session harmonisée 4 h (niveau 2).',
    ],
  },
  {
    code: 'NUM-04',
    titre: 'Créer des applications métier BTP avec l’IA',
    domaineId: 'numerique-ia',
    sousDomaine: 'Applications métier',
    metiers: ['referent-ia', 'dirigeant', 'assistant-gestion', 'conducteur-travaux', 'maitre-oeuvre'],
    objectifPrincipal:
      'Réaliser un prototype testé sur un périmètre défini — sans garantir un logiciel prêt pour la production.',
    publicCible: 'Dirigeants, référents IA et profils métier porteurs d’un projet d’outil interne.',
    prerequis: 'Les bases de l’IA ou niveau équivalent.',
    programme: [
      'Jour 1 — Cadrer le besoin et construire une première version avec l’IA',
      'Jour 2 — Améliorer l’outil, relier les fonctionnalités et préparer le déploiement',
      'Préparer les évolutions sans promettre une mise en production complète',
    ],
    exercices: ['Prototype sur un cas métier choisi'],
    livrables: ['Prototype testé + notes de documentation'],
    evaluation: EVAL_STANDARD,
    dureeHeures: 14,
    ...DISPO_MAINTENANT_VALIDE,
    href: LINKS.formationDeveloppementWebIaSansCoder,
    pdfProgramme: LINKS.pdfProgrammeDeveloppementWebIaSansCoder14h,
    legacyCode: 'NIV-10',
    motsCles: ['application', 'prototype', 'IA', 'sans coder', 'ERP'],
  },
  {
    code: 'NUM-05',
    titre: 'Excel pour le suivi de chantier et la gestion',
    domaineId: 'numerique-ia',
    sousDomaine: 'Excel',
    metiers: ['assistant-gestion', 'conducteur-travaux', 'charge-affaires'],
    objectifPrincipal: 'Utiliser Excel pour le suivi de chantier et la gestion courante.',
    publicCible: 'Assistants, gestionnaires, conducteurs et chargés d’affaires.',
    prerequis: 'Pratique basique d’Excel.',
    programme: [
      'Structurer un classeur de suivi',
      'Suivre heures, coûts et indicateurs simples',
      'Créer des tableaux utiles au pilotage',
      'Éviter les erreurs fréquentes de saisie',
    ],
    exercices: ['Classeur de suivi chantier / gestion'],
    livrables: ['Modèle Excel de suivi'],
    evaluation: EVAL_STANDARD,
    dureeHeures: 7,
    ...DISPO_2027,
    motsCles: ['Excel', 'suivi', 'chantier', 'gestion'],
  },
  {
    code: 'NUM-06',
    titre: 'BIM : lire et exploiter une maquette',
    domaineId: 'numerique-ia',
    sousDomaine: 'BIM',
    metiers: ['conducteur-travaux', 'charge-affaires', 'chef-chantier'],
    objectifPrincipal: 'Lire et exploiter une maquette BIM pour le suivi et la coordination.',
    publicCible: 'Conducteurs, chargés d’affaires et chefs de chantier.',
    prerequis: 'Intervention sur des opérations utilisant une maquette.',
    programme: [
      'Comprendre les informations utiles d’une maquette',
      'Naviguer et extraire les éléments nécessaires',
      'Exploiter la maquette pour le suivi et la coordination',
      'Identifier les limites et les validations nécessaires',
    ],
    exercices: ['Lecture et extraction sur une maquette type'],
    livrables: ['Fiche d’exploitation maquette'],
    evaluation: EVAL_STANDARD,
    dureeHeures: 14,
    ...DISPO_2027,
    motsCles: ['BIM', 'maquette', 'coordination'],
  },
  {
    code: 'NUM-07',
    titre: 'IA et conduite de travaux',
    domaineId: 'numerique-ia',
    sousDomaine: 'Conduite de travaux',
    metiers: ['conducteur-travaux', 'chef-chantier', 'referent-ia'],
    objectifPrincipal:
      'Utiliser l’IA dans le suivi documentaire de chantier (CCTP, CR, actions) — distinct de la méthode de réception (TRA-05).',
    publicCible: 'Conducteurs de travaux, chefs de chantier et assistants travaux.',
    prerequis: 'Les bases de l’IA ou niveau équivalent recommandé.',
    programme: [
      'Analyser un CCTP avec l’IA pour préparer le suivi et l’organisation',
      'Produire et structurer des comptes rendus ; transformer un CR en tableau d’actions',
      'Suivre actions et documents avec l’IA (planning, ressources, prévention documentaire)',
      'Articuler usages IA et méthode de réception (TRA-05)',
      'IA : assistant de préparation / suivi de chantier — sources validées, contrôle humain',
    ],
    exercices: [
      'Fil rouge suivi documentaire chantier',
      'Organisation + CR → tableau d’actions sur cas BTP pédagogique',
    ],
    livrables: [
      'Méthode IA de suivi documentaire',
      'Plan d’actions avec responsables et échéances',
    ],
    evaluation: EVAL_STANDARD,
    dureeHeures: 7,
    ...DISPO_MAINTENANT_VALIDE,
    href: LINKS.formationConduiteTravauxSuiviChantier,
    pdfProgramme: null,
    pdfARegenerer: true,
    legacyCode: 'NIV-03',
    motsCles: [
      'IA',
      'conduite de travaux',
      'CR',
      'CCTP',
      'DOE',
      'chantier',
      'organisation chantier',
      'planning',
      'prévention',
      'PPSPS',
    ],
    complementsAValider: [
      'PDF programme : aligner sur session harmonisée 4 h (niveau 2).',
    ],
  },
  {
    code: 'NUM-08',
    titre: 'IA et maîtrise d’œuvre',
    domaineId: 'numerique-ia',
    sousDomaine: 'Maîtrise d’œuvre',
    metiers: ['conducteur-travaux', 'referent-ia', 'charge-affaires', 'maitre-oeuvre'],
    objectifPrincipal:
      'Utiliser l’IA côté MOE : analyse dossier, CR, ordres de service et suivi des réserves.',
    publicCible: 'Maîtres d’œuvre d’exécution, conducteurs, OPC et assistants travaux.',
    prerequis: 'Les bases de l’IA ou niveau équivalent recommandé.',
    programme: [
      'Analyser un dossier avec l’IA',
      'Rédiger CR et actes administratifs guidés',
      'Suivre réserves et réception avec l’IA',
      'Respecter confidentialité et validation humaine',
    ],
    exercices: ['Cas MOE fil rouge'],
    livrables: ['Trames IA pour la maîtrise d’œuvre'],
    evaluation: EVAL_STANDARD,
    dureeHeures: 7,
    ...DISPO_MAINTENANT_VALIDE,
    href: LINKS.formationIaMaitriseOeuvre,
    pdfProgramme: null,
    pdfARegenerer: true,
    legacyCode: 'NIV-05',
    motsCles: ['IA', 'maîtrise d’œuvre', 'MOE', 'OS', 'réserves'],
    complementsAValider: [
      'PDF programme : aligner sur session harmonisée 4 h (niveau 2).',
    ],
  },
  {
    code: 'NUM-09',
    titre: 'Créer des assistants IA personnalisés pour le BTP',
    domaineId: 'numerique-ia',
    sousDomaine: 'Assistants IA',
    metiers: ['referent-ia', 'conducteur-travaux', 'charge-affaires', 'maitre-oeuvre'],
    objectifPrincipal:
      'Concevoir et configurer des assistants IA métier (instructions, sources, contrôles) pour industrialiser les tâches documentaires.',
    publicCible: 'Profils MOE, conducteurs, chargés d’affaires et référents IA.',
    prerequis: 'Les bases de l’IA ou niveau équivalent ; maîtrise Claude ou ChatGPT recommandée (Maîtriser Claude AI utile).',
    programme: [
      'Cadrer un cas d’usage et les données autorisées',
      'Rédiger instructions et garde-fous',
      'Tester sur documents BTP anonymisés',
      'Préparer la validation humaine avant déploiement',
    ],
    exercices: ['Assistant fil rouge sur dossier MOE / chantier'],
    livrables: ['Fiche d’assistant réutilisable + protocole de contrôle'],
    evaluation: EVAL_STANDARD,
    ...DISPO_MAINTENANT_VALIDE,
    href: LINKS.formationAssistantsIaPersonnalisesBtp,
    pdfProgramme: null,
    pdfARegenerer: true,
    legacyCode: 'NIV-09',
    motsCles: ['assistants', 'ChatGPT', 'Claude', 'IA', 'BTP', 'automatisation'],
    complementsAValider: [
      'PDF programme : aligner sur session harmonisée 4 h (niveau 2).',
    ],
  },
  {
    code: 'NUM-10',
    titre: 'IA et assistance à maîtrise d’ouvrage (AMO)',
    domaineId: 'numerique-ia',
    sousDomaine: 'Assistance maîtrise d’ouvrage',
    metiers: ['charge-affaires', 'conducteur-travaux', 'amo-btp', 'dirigeant'],
    objectifPrincipal:
      'Utiliser l’IA pour synthétiser pièces, tableaux de suivi et échanges MOA — sans automatiser les validations contractuelles.',
    publicCible: 'AMO, MOA, chargés de mission et profils pilotage opération côté maîtrise d’ouvrage.',
    prerequis: 'Les bases de l’IA ou niveau équivalent recommandé.',
    programme: [
      'Lire et structurer un dossier de consultation ou de suivi MOA',
      'Produire synthèses, CR et tableaux d’actions assistés',
      'Encadrer confidentialité et validation humaine',
      'Préparer trames réutilisables pour la mission AMO',
    ],
    exercices: ['Cas AMO fil rouge sur pièces pédagogiques'],
    livrables: ['Trames IA pour missions AMO'],
    evaluation: EVAL_STANDARD,
    ...DISPO_MAINTENANT_VALIDE,
    href: LINKS.formationIaAssistanceMaitriseOuvrage,
    pdfProgramme: LINKS.pdfProgrammeIaAssistanceMaitriseOuvrage,
    legacyCode: 'NIV-11',
    motsCles: ['AMO', 'maîtrise d’ouvrage', 'MOA', 'IA', 'synthèse', 'BTP'],
    complementsAValider: [
      'PDF programme : aligner sur session harmonisée 4 h (niveau 2).',
    ],
  },
  {
    code: 'NUM-11',
    titre: 'Construire ses agents IA pour le BTP',
    domaineId: 'numerique-ia',
    sousDomaine: 'Agents IA',
    metiers: ['maitre-oeuvre', 'referent-ia', 'conducteur-travaux', 'charge-affaires', 'dirigeant'],
    objectifPrincipal:
      'Concevoir et tester un prototype d’agent IA sur un processus métier — relances, extraction d’actions ou suivi documentaire, avec validations humaines.',
    publicCible:
      'Maîtres d’œuvre, conducteurs de travaux, chargés d’affaires et profils métier porteurs d’un processus à automatiser.',
    prerequis: 'Maîtrise des usages IA documentaires (niveau 2) ou positionnement équivalent ; module IA maîtrise d’œuvre conseillé pour les MOE.',
    programme: [
      'Jour 1 — Identifier un processus, définir déclencheurs, sources et limites',
      'Jour 2 — Construire le prototype, tester scénarios et paramétrer la supervision',
      'Suivre erreurs et coûts — sans promesse de mise en production complète en session',
    ],
    exercices: ['Prototype d’agent sur processus MOE ou chantier choisi'],
    livrables: ['Prototype testé, fiche de mission, grille de tests et plan de supervision'],
    evaluation: EVAL_STANDARD,
    ...DISPO_MAINTENANT_VALIDE,
    href: LINKS.formationAgentsIaAutonomesBtp,
    pdfProgramme: LINKS.pdfProgrammeAgentsIaBtpNiv13,
    legacyCode: 'NIV-13',
    motsCles: ['agents IA', 'automatisation', 'Make', 'BTP', 'MOE', 'processus'],
  },
] as const;

export const MODULES_CATALOGUE_2027: readonly CatalogueModule[] = MODULES_RAW.map(enrichCatalogueModule);

/** Durées parcours avant harmonisation grille 4 h / 14 h (lecture seule — champs legacy dans MODULES_RAW). */
export const LEGACY_DUREE_HEURES_AVANT: Record<ModuleCode, number> = Object.fromEntries(
  MODULES_RAW.map((m) => [m.code, m.dureeHeures ?? dureeHeuresPourNiveau(m.niveau ?? NIVEAU_PAR_MODULE[m.code])]),
) as Record<ModuleCode, number>;

const BY_CODE = new Map(MODULES_CATALOGUE_2027.map((m) => [m.code, m]));

export function getModuleByCode(code: ModuleCode | string): CatalogueModule | undefined {
  return BY_CODE.get(code as ModuleCode);
}

export function getModulesByDomaine(domaineId: CatalogueModule['domaineId']): CatalogueModule[] {
  return MODULES_CATALOGUE_2027.filter((m) => m.domaineId === domaineId);
}

export function getModulesDisponibles(): CatalogueModule[] {
  return MODULES_CATALOGUE_2027.filter((m) => m.disponibilite === 'disponible');
}

export function assertCatalogueModulesIntegrity(): {
  ok: boolean;
  errors: string[];
  counts: { modules: number; domaines: number; disponibles: number; ouverture2027: number };
} {
  const errors: string[] = [];
  const codes = MODULES_CATALOGUE_2027.map((m) => m.code);
  if (new Set(codes).size !== codes.length) errors.push('Codes modules en double');
  if (MODULES_CATALOGUE_2027.length !== 38) {
    errors.push(`Attendu 38 modules, trouvé ${MODULES_CATALOGUE_2027.length}`);
  }
  const disponibles = MODULES_CATALOGUE_2027.filter((m) => m.disponibilite === 'disponible');
  const ouverture = MODULES_CATALOGUE_2027.filter((m) => m.disponibilite === 'ouverture-2027');
  if (disponibles.length !== 9) errors.push(`Attendu 9 disponibles, trouvé ${disponibles.length}`);
  if (ouverture.length !== 29) errors.push(`Attendu 29 en 2027, trouvé ${ouverture.length}`);
  const niveau1 = MODULES_CATALOGUE_2027.filter((m) => m.niveau === 1);
  if (niveau1.length !== 1 || niveau1[0]?.code !== 'NUM-01') {
    errors.push('Seul NUM-01 doit être en niveau 1');
  }
  const niveau3 = MODULES_CATALOGUE_2027.filter((m) => m.niveau === 3);
  const niveau3Codes = niveau3.map((m) => m.code).sort().join(',');
  if (niveau3.length !== 2 || niveau3Codes !== 'NUM-04,NUM-11') {
    errors.push('Seuls NUM-04 et NUM-11 doivent être en niveau 3');
  }
  for (const mod of MODULES_CATALOGUE_2027) {
    const err = assertNiveauCoherent(mod.code, mod.niveau, mod.dureeHeures);
    if (err) errors.push(err);
    if (mod.prixInterHt !== prixInterHtPourNiveau(mod.niveau)) {
      errors.push(`${mod.code}: prix incohérent avec le niveau`);
    }
    if (mod.anneeDisponibilite !== MODULE_ANNEE_DISPONIBILITE) {
      errors.push(`${mod.code}: anneeDisponibilite invalide`);
    }
  }
  const domaines = new Set(MODULES_CATALOGUE_2027.map((m) => m.domaineId));
  if (domaines.size !== 7) errors.push(`Attendu 7 domaines, trouvé ${domaines.size}`);
  return {
    ok: errors.length === 0,
    errors,
    counts: {
      modules: MODULES_CATALOGUE_2027.length,
      domaines: domaines.size,
      disponibles: disponibles.length,
      ouverture2027: ouverture.length,
    },
  };
}
