/**
 * URLs de sites externes (hors maillage interne laureolivie.fr).
 * Utiliser avec ExternalLinkAnchor (noopener, noreferrer).
 */

export const EXTERNAL_SITE_URLS = {
  /** BeWork — formation application métier BTP applications métier BTP avec l’IA (site dédié). */
  bework: 'https://www.bework.fr/',
  /** Page formation BeWork (parcours 7 h / 14 h). */
  beworkFormation: 'https://www.bework.fr/formation',
  /** Exemples interactifs — démonstrations BeWork. */
  beworkDemonstrations: 'https://www.bework.fr/demonstrations',
  /** FAQ formation BeWork. */
  beworkFaq: 'https://www.bework.fr/faq',
  /** Demande de place / inscription session BeWork. */
  beworkParticiper: 'https://www.bework.fr/contact#participer',
  /** Démonstrations d’applications métier BTP (sous-domaine Laure Olivié). */
  beworkApp: 'https://app.laureolivie.fr/',
  /** Démo interactive — relevé d’heures chantier. */
  beworkAppReleveHeures: 'https://app.laureolivie.fr/outils/releve-heures',
  /** Démo interactive — planning de chantier. */
  beworkAppPlanning: 'https://app.laureolivie.fr/outils/planning',
  /** Démo interactive — création de devis. */
  beworkAppDevis: 'https://app.laureolivie.fr/outils/devis',
  /** Démo interactive — analyse CCAP et CCTP. */
  beworkAppAnalyseDocuments: 'https://app.laureolivie.fr/outils/analyse-documents',
  /** Legacy Teachizy — import contenus uniquement (scripts/import-teachizy). */
  teachizyFormation: 'https://formation-ia-chatgpt.teachizy.fr/',
  /** OPCO Constructys — conditions et actualités financement formation BTP. */
  constructys: 'https://www.constructys.fr/',
  /** Plateforme de dépôt des dossiers de financement Constructys. */
  constructysEgestion: 'https://egestion.constructys.fr/',
  /** Atlas — bureaux d’études, ingénierie et conseil. */
  opcoAtlasBureauxEtudes:
    'https://www.opco-atlas.fr/atlas/bureaux-etudes-techniques-cabinet-ingenieurs-societes-de-conseil.html',
  opcoAtlasFinancerProjet:
    'https://www.opco-atlas.fr/entreprise/financer-projet-formation.html',
  /** OPCO EP — critères de financement (sélection de branche). */
  opcoEpCriteresFinancement: 'https://www.opcoep.fr/criteres-de-financement',
  /** AGEFIPH — insertion professionnelle et handicap. */
  agefiph: 'https://www.agefiph.fr/',
  /** AGEFIPH — Ressource Handicap Formation (RHF). */
  agefiphRhf: 'https://www.agefiph.fr/services/ressource-handicap-formation',
  /** Cap emploi — accompagnement emploi des personnes en situation de handicap. */
  capEmploi: 'https://www.capemploi.info/',
  /** Service-Public — MDPH / MDA (orientation départementale). */
  servicePublicMdph: 'https://www.service-public.fr/particuliers/vosdroits/F16575',
  /** Mon Parcours Handicap — portail public d'information. */
  monParcoursHandicap: 'https://www.monparcourshandicap.gouv.fr/',
  /** Questionnaire de positionnement pré-formation (Tally) — toutes les sessions IA BTP. */
  questionnairePositionnement: 'https://tally.so/r/mVK6Ay',
  /** Questionnaire de satisfaction à chaud (Tally) — toutes les sessions IA BTP. */
  questionnaireSatisfaction: 'https://tally.so/r/3NNq7l',
  /** Alerte ouverture parcours métiers BTP (Tally). */
  parcoursMetiersAlerteOuverture: 'https://tally.so/r/4a8xPo',
} as const;

/** Chemins utiles sur app.laureolivie.fr */
export const BEWORK_APP_PATHS = {
  login: `${EXTERNAL_SITE_URLS.beworkApp}auth/connexion`,
  signup: `${EXTERNAL_SITE_URLS.beworkApp}auth/inscription`,
  lexique: `${EXTERNAL_SITE_URLS.beworkApp}lexique`,
  releveHeures: EXTERNAL_SITE_URLS.beworkAppReleveHeures,
  planning: EXTERNAL_SITE_URLS.beworkAppPlanning,
  devis: EXTERNAL_SITE_URLS.beworkAppDevis,
  analyseDocuments: EXTERNAL_SITE_URLS.beworkAppAnalyseDocuments,
} as const;

/** Origine des démonstrations — liens de recherche et sortants. */
export const APP_DEMO_ORIGIN = 'https://app.laureolivie.fr';

export function isAppDemoHref(href: string): boolean {
  const raw = href.trim();
  return raw === APP_DEMO_ORIGIN || raw === `${APP_DEMO_ORIGIN}/` || raw.startsWith(`${APP_DEMO_ORIGIN}/`);
}
