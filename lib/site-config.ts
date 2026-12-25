/**
 * Configuration publique du site — source unique (identité, contact, preuves, geo siège).
 * Importer `SITE` plutôt que recoder ces valeurs dans les pages ou composants.
 */

import { formatNumberFr } from '@/lib/format-number-fr';
import { LINKS } from '@/lib/internal-links';
import {
  siteFormationModaliteDetail,
  siteFormationModaliteEncart,
} from '@/lib/service-areas';

export type SiteQualiopi = {
  readonly numero: string;
  readonly certificateur: string;
  readonly debut: string;
  readonly fin: string;
};

export type SiteAdresse = {
  readonly rue: string;
  readonly cp: string;
  readonly ville: string;
  readonly lat: number;
  readonly lng: number;
};

export type SiteContact = {
  readonly email: string;
  readonly recrutement: string;
  readonly tel: string;
  readonly telIntl: string;
};

export type SiteSatisfaction = {
  /** Affichage FR avec virgule décimale (ex. « 4,45 »). */
  readonly note: string;
  readonly repondants: number;
  readonly periode: string;
};

export type SiteConfig = {
  readonly marque: string;
  readonly raisonSociale: string;
  /** SIREN (9 chiffres) — identifiant unité légale. */
  readonly siren: string;
  /** SIRET de l’établissement siège (14 chiffres) — Paris 12e. */
  readonly siretSiege: string;
  readonly rcsGreffe: string;
  readonly rcsNumero: string;
  readonly nda: string;
  readonly qualiopi: SiteQualiopi;
  readonly adresse: SiteAdresse;
  readonly contact: SiteContact;
  readonly satisfaction: SiteSatisfaction;
  /** Chiffre d’abonnés LinkedIn — saisi manuellement (affichage avec espaces). À vérifier sur le profil. */
  readonly linkedinAbonnes: string;
  /** Libellé court expérience terrain BTP (ex. « 7 ans »). */
  readonly experienceBtp: string;
  readonly sameAs: readonly string[];
};

const LINKEDIN_PROFILE_URL = 'https://www.linkedin.com/in/laure-olivie/' as const;
const LINKEDIN_LEARNING_INSTRUCTOR_URL =
  'https://www.linkedin.com/learning/instructors/laure-olivie' as const;
const FRANCE_NUM_ACTIVATEUR_URL =
  'https://www.francenum.gouv.fr/activateurs/laure-olivie' as const;

export const SITE = {
  marque: 'Laure Olivié',
  raisonSociale: "OFC Création d'Entreprise",
  siren: '905 244 281',
  /** Siège Paris 12e — Kbis / INSEE (transfert depuis ancien établissement IDF). */
  siretSiege: '905 244 281 00028',
  rcsGreffe: 'Paris',
  rcsNumero: '905 244 281',
  nda: '11788515078',
  qualiopi: {
    numero: '520911-2',
    certificateur: 'Certifopac',
    debut: '2025-01-16',
    fin: '2028-01-15',
  },
  adresse: {
    rue: '61 rue de Lyon',
    cp: '75012',
    ville: 'Paris',
    /**
     * WGS84 — OpenStreetMap Nominatim (node osm_id 1352821643, place_rank 30).
     * Requête : street=61 Rue de Lyon, postalcode=75012, city=Paris → lat 48.8505861, lon 2.3701351.
     * Arrondi à 4 décimales pour meta geo.position / ICBM et JSON-LD GeoCoordinates.
     */
    lat: 48.8506,
    lng: 2.3701,
  },
  contact: {
    email: 'contact@laureolivie.fr',
    recrutement: 'recrutement@laureolivie.fr',
    tel: '06 95 66 18 18',
    telIntl: '+33695661818',
  },
  satisfaction: {
    note: '4,45',
    repondants: 20,
    periode: 'juillet 2025 – juin 2026',
  },
  linkedinAbonnes: '15 000',
  experienceBtp: '7 ans',
  sameAs: [LINKEDIN_PROFILE_URL, LINKEDIN_LEARNING_INSTRUCTOR_URL, FRANCE_NUM_ACTIVATEUR_URL],
} as const satisfies SiteConfig;

/** Note satisfaction numérique (JSON-LD, calculs). */
export function siteSatisfactionNoteNumber(): number {
  return Number.parseFloat(SITE.satisfaction.note.replace(',', '.'));
}

/** Ligne llms.txt / GEO — satisfaction consolidée. */
export function siteSatisfactionLlmsLine(): string {
  return `${SITE.satisfaction.note}/5 (${SITE.satisfaction.repondants} répondants, questionnaires à chaud, ${SITE.satisfaction.periode})`;
}

/** Adresse postale sur une ligne (UI, mentions). */
export function siteAdresseLigne(): string {
  return `${SITE.adresse.rue}, ${SITE.adresse.cp} ${SITE.adresse.ville}`;
}

/** Siège — libellé court SEO (ex. « Paris (75012) »). */
export function siteSiegeCourt(): string {
  return `${SITE.adresse.ville} (${SITE.adresse.cp})`;
}

/** Siège — libellé avec arrondissement (ex. « Paris 12e »). */
export function siteSiegeParis12(): string {
  return 'Paris 12e';
}

/** Siège — libellé court avec adresse (mentions légales, contact, SEO siège — pas lieu de formation). */
export const SITE_SIEGE_LIEU_COURT = `${siteSiegeParis12()} (${SITE.adresse.rue})` as const;

/** Encart UI — modalités lieu formations (cartes, hero, menu). */
export const SITE_FORMATION_MODALITE_ENCART = siteFormationModaliteEncart();

/** Texte détaillé — fiches formation et blocs modalités. */
export const SITE_FORMATION_MODALITE_DETAIL = siteFormationModaliteDetail();

/** Suffixe lieu pour mini-cartes « Format · Présentiel · … ». */
export const SITE_FORMATION_LOCATION_LABEL = SITE_FORMATION_MODALITE_ENCART;

/** Libellé court sessions collectives — adresse alignée sur SITE.adresse. */
export const SITE_INTER_LIEU_COURT = `sessions collectives au ${siteAdresseLigne()}`;

/** Lieu des sessions collectives (texte complet). */
export const SITE_INTER_LIEU = `Sessions collectives au ${siteAdresseLigne()}`;

/** Variante catalogue Qualiopi. */
export const SITE_INTER_LIEU_PREFIX = SITE_INTER_LIEU;

/** Déplacement depuis le siège (pages départements). */
export function siteDepuisSiege(): string {
  return `Depuis ${siteSiegeParis12()} (${SITE.adresse.cp})`;
}

/** Préfixe pour phrases de trajet (« Depuis Paris 12e (75012), »). */
export const SITE_DEPUIS_SIEGE_TRAJET = `${siteDepuisSiege()},` as const;

/** Balises HTML geo.* (ISO 3166-2 — département siège). */
export const SITE_GEO_META = {
  region: 'FR-75',
  placename: SITE.adresse.ville,
} as const;

/** Meta geo.position / ICBM (WGS84, siège OFC). */
export function siteGeoPositionMeta(): { geoPosition: string; icbm: string } {
  const { lat, lng } = SITE.adresse;
  return {
    geoPosition: `${lat};${lng}`,
    icbm: `${lat}, ${lng}`,
  };
}

/** Objet `metadata.other` Next.js — geo.region, placename, position, ICBM. */
export function siteMetadataGeoOther(): Record<string, string> {
  const { geoPosition, icbm } = siteGeoPositionMeta();
  return {
    'geo.region': SITE_GEO_META.region,
    'geo.placename': SITE_GEO_META.placename,
    'geo.position': geoPosition,
    ICBM: icbm,
  };
}

/** Abonnés LinkedIn — entier pour compteurs. */
export function siteLinkedinAbonnesCount(): number {
  return Number.parseInt(SITE.linkedinAbonnes.replace(/\s/g, ''), 10);
}

/** « plus de 15 000 abonnés » */
export function siteLinkedinFollowersLabel(): string {
  return `plus de ${SITE.linkedinAbonnes} abonnés`;
}

/** « 7 ans d'expérience dans le BTP » */
export function siteExperienceBtpLong(): string {
  return `${SITE.experienceBtp} d'expérience dans le BTP`;
}

/** Années d’expérience BTP (nombre). */
export function siteExperienceBtpAnnees(): number {
  return Number.parseInt(SITE.experienceBtp.replace(/\D/g, ''), 10);
}

export const SITE_LINKEDIN_PROFILE_URL = LINKEDIN_PROFILE_URL;
export const SITE_LINKEDIN_LEARNING_INSTRUCTOR_URL = LINKEDIN_LEARNING_INSTRUCTOR_URL;
export const SITE_FRANCE_NUM_ACTIVATEUR_URL = FRANCE_NUM_ACTIVATEUR_URL;

/** Chaîne YouTube — Laure Olivié (JSON-LD Person sameAs). */
export const SITE_YOUTUBE_CHANNEL_URL =
  'https://www.youtube.com/channel/UCnIc2a25xT8msvV69O2MeVg' as const;

/** Titre métier — Person (layout référence, page À propos). */
export const SITE_PERSON_JOB_TITLE = 'Formatrice IA spécialisée BTP' as const;

/** Zone de formation — présentiel catalogue (Schema.org Course / Organization). */
export const SITE_AREA_SERVED_LABEL = 'Île-de-France' as const;

/**
 * Rendez-vous découverte — durée et mode (source unique).
 * Le premier échange se fait uniquement par téléphone.
 */
export const SITE_RDV_DECOUVERTE = {
  dureeMinutes: 15,
  modeLabel: 'par téléphone',
} as const;

export const SITE_RDV_DUREE_MINUTES = SITE_RDV_DECOUVERTE.dureeMinutes;
export const SITE_RDV_DUREE_COURTE = `${SITE_RDV_DUREE_MINUTES} min` as const;
export const SITE_RDV_DUREE_LONGUE = `${SITE_RDV_DUREE_MINUTES} minutes` as const;
export const SITE_RDV_MODE_LABEL = SITE_RDV_DECOUVERTE.modeLabel;

export function siteRdvChoixLabel(typeRdv: 'visio' | 'telephone'): string {
  return typeRdv === 'visio' ? 'visio' : 'téléphone';
}

/**
 * Grille tarifaire catalogue OFC — source unique (validée le 12/11/2026).
 * Importer ces constantes plutôt que coder un montant en dur (pages, JSON-LD, llms.txt).
 */
/** OPCO et dispositifs — financement formations (`/financement-formation` et FAQ associée). */
export const SITE_FINANCEMENT = {
  opcoBtp: {
    nom: 'Constructys',
    url: 'https://www.constructys.fr',
    conditionsPriseEnChargeUrl: 'https://www.constructys.fr/conditions-de-prise-en-charge-2/',
    modalites2027Url: 'https://www.constructys.fr/decouvrez-les-modalites-de-participation-financiere-2027/',
    modalitesDemandesUrl:
      'https://www.constructys.fr/financer-vos-projets-de-formation/modalites-demandes-de-prise-charge/',
    demandesPriseEnChargeUrl: 'https://www.constructys.fr/demandes-de-prise-en-charge-2/',
    egestionUrl: 'https://egestion.constructys.fr/',
    modalites2027BatimentZipUrl: 'https://www.constructys.fr/wp-content/uploads/BATIMENT-Modalites-2027.zip',
    modalites2027NegoceZipUrl: 'https://www.constructys.fr/wp-content/uploads/NEGOCE-Modalites-2027.zip',
    modalites2027TpZipUrl: 'https://www.constructys.fr/wp-content/uploads/TP-Modalites-2027.zip',
    fseUrl: 'https://www.constructys.fr/fse/',
  },
  opcoMoe: {
    nom: 'OPCO Atlas',
    url: 'https://www.opco-atlas.fr',
    criteresFinancementUrl: 'https://www.opco-atlas.fr/criteres-financement',
    criteresBureauxEtudesUrl:
      'https://www.opco-atlas.fr/criteres-financement/bureaux-detudes-techniques-ingenieurs-et-conseils',
    criteresEconomistesUrl: 'https://www.opco-atlas.fr/criteres-financement/economistes-de-la-construction',
    brancheEconomistesUrl: 'https://www.opco-atlas.fr/atlas/economistes-de-la-construction.html',
    economistesCriteresPdfUrl:
      'https://www.opco-atlas.fr/sites/default/files/medias/files/2026/03/01-01-26%20-Crit%C3%A8res%202026%20-%20ATLAS%20-%20CRITERES%20FORMATION%20ECONOMISTES%20DE%20LA%20CONSTRUCTION%20v2.pdf',
    planDevCompetencesUrl: 'https://www.opco-atlas.fr/entreprise/plan-dev-competences.html',
    conditionsReglementUrl: 'https://www.opco-atlas.fr/entreprise/conditions-reglement.html',
    agendaUrl: 'https://www.opco-atlas.fr/agenda',
    fseBeneficierUrl: 'https://www.opco-atlas.fr/entreprise/beneficier-fse.html',
    fseFaqUrl: 'https://www.opco-atlas.fr/faq/fse.html',
  },
  opcoEp: {
    nom: 'OPCO EP',
    url: 'https://www.opcoep.fr/',
    criteresFinancementUrl: 'https://www.opcoep.fr/criteres-de-financement',
    criteresArchitectureUrl: 'https://www.opcoep.fr/criteres-de-financement?branche=196',
    servicesEnLigneUrl: 'https://messervicesenligne.opcoep.fr/',
    contactUrl: 'https://www.opcoep.fr/nous-contacter',
    financerProjetsUrl: 'https://www.opcoep.fr/entreprise/financer-mes-projets',
  },
  /** Outil public — identifier son OPCO par SIRET ou IDCC (France compétences). */
  franceCompetencesOpcoRechercheUrl: 'https://quel-est-mon-opco.francecompetences.fr/',
  /** Recherche avancée DSN (département, APE, IDCC) — même outil officiel. */
  franceCompetencesOpcoRechercheAvanceeUrl:
    'https://quel-est-mon-opco.francecompetences.fr/recherche-avancee',
  fse: { nom: 'FSE+', label: 'Fonds social européen Plus' },
  /** Délai indicatif Constructys — dossier complet via eGestion (vérifier conditions en vigueur). */
  constructysDepotJoursCalendairesAvant: 15,
} as const;

/**
 * Taux d’acompte catalogue / conventions B2B — source unique.
 * Calculs : `lib/paiement-acompte.ts`. Ne pas recoder 0,30 ailleurs.
 */
const TAUX_ACOMPTE_CATALOGUE = 0.3;

export const SITE_PAIEMENT = {
  tauxAcompte: TAUX_ACOMPTE_CATALOGUE,
  tauxSolde: 1 - TAUX_ACOMPTE_CATALOGUE,
  tauxAcomptePourcent: Math.round(TAUX_ACOMPTE_CATALOGUE * 100),
  tauxSoldePourcent: Math.round((1 - TAUX_ACOMPTE_CATALOGUE) * 100),
} as const;

/** Modalités de paiement formations — source unique (CGV, llms, infos pratiques). */
export const SITE_PAYMENT_COPY = {
  acompteSolde:
    `Un acompte de ${SITE_PAIEMENT.tauxAcomptePourcent} % est demandé à la commande. Le solde de ${SITE_PAIEMENT.tauxSoldePourcent} % est payable selon les modalités prévues au devis. Pour les formations catalogue, l’acompte est versé à la signature de la convention de formation ; la date de session est confirmée à réception de l’acompte. Le solde est réglé à réception de la facture, après la formation, par virement.`,
  acompteSoldeCourt:
    `Un acompte de ${SITE_PAIEMENT.tauxAcomptePourcent} % est demandé à la commande. Le solde de ${SITE_PAIEMENT.tauxSoldePourcent} % est payable selon les modalités prévues au devis.`,
  acompteSoldePdf:
    `Un acompte de ${SITE_PAIEMENT.tauxAcomptePourcent} % est demandé à la commande (signature de la convention). Le solde de ${SITE_PAIEMENT.tauxSoldePourcent} % est payable selon le devis : facture après la formation, par virement.`,
  inscriptionDefinitive:
    `L’inscription est définitive à réception de la convention signée et de l’acompte de ${SITE_PAIEMENT.tauxAcomptePourcent} %. Les places en sessions collectives sont attribuées dans l’ordre d’arrivée des inscriptions complètes.`,
  /** CGV, article 6 — même règle que la convention de formation. */
  reglementCgv:
    `acompte de ${SITE_PAIEMENT.tauxAcomptePourcent} % du montant total, exigible à la signature de la convention de formation. La date de session est confirmée à réception de l’acompte. Le solde de ${SITE_PAIEMENT.tauxSoldePourcent} % est réglé à réception de la facture, après la formation.`,
  moyensPaiement:
    'virement bancaire. Tout autre moyen n’est accepté que s’il est indiqué au devis.',
  defautPaiement:
    `si l’acompte de ${SITE_PAIEMENT.tauxAcomptePourcent} % n’est pas reçu, la session n’est pas confirmée et l’Organisme peut refuser l’accès des Stagiaires à la formation. Si le solde n’est pas réglé à réception de la facture, les pénalités de retard s’appliquent.`,
  financementClientRegle:
    `L’Organisme ne pratique pas la subrogation de paiement, sauf accord écrit de sa part : le Client règle l’acompte de ${SITE_PAIEMENT.tauxAcomptePourcent} % puis le solde de ${SITE_PAIEMENT.tauxSoldePourcent} % selon le devis, puis se fait rembourser par son financeur selon éligibilité.`,
  annulationMoins15Jours:
    `L’acompte de ${SITE_PAIEMENT.tauxAcomptePourcent} % reste acquis à l’Organisme à titre de dédit. Si des sommes supérieures à cet acompte ont été versées, le surplus est remboursé.`,
  cgvVersionEnVigueur: '23 décembre 2026',
  subrogationOpco:
    "Pas de subrogation de paiement par l'OPCO, sauf accord écrit d'OFC Création d'Entreprise : l'entreprise règle OFC puis se fait rembourser par son OPCO, selon éligibilité.",
  retardPaiement:
    "Tout retard de paiement entraîne des pénalités au taux légal en vigueur ainsi qu'une indemnité forfaitaire pour frais de recouvrement de 40 € (art. L.441-10 du Code de commerce).",
  /**
   * Conservé pour relecture juridique : les CGV B2B (art. 8) écartent le Code de la consommation.
   * L’article 3.2 cité n’existe pas dans les CGV publiées — ne pas afficher tant que non tranché.
   */
  retractationAcompte:
    `L'acompte de ${SITE_PAIEMENT.tauxAcomptePourcent} % n'est exigible qu'à l'issue du délai de rétractation prévu à l'article 3.2, sauf exercice de la rétractation dans ce délai.`,
  annulationEntreprise:
    `À l'initiative de l'entreprise : en cas d'annulation ou de report à moins de quinze (15) jours de la date de session, l'acompte de ${SITE_PAIEMENT.tauxAcomptePourcent} % reste acquis à OFC Création d'Entreprise à titre de dédommagement. Cette somme ne constitue pas le prix d'une action de formation et ne peut faire l'objet d'une prise en charge par l'OPCO.`,
  annulationOfc:
    "À l'initiative d'OFC Création d'Entreprise : l'acompte est intégralement remboursé ou reporté sur une nouvelle date, au choix de l'entreprise.",
} as const;

/** Formulations financement — source éditoriale unique (pages, FAQ, llms). */
export const SITE_FUNDING_COPY = {
  opcoConstructysSelonEligibilite:
    'Prise en charge OPCO (Atlas, Constructys, OPCO EP) selon éligibilité, plafonds et accord de financement.',
  opcoAtlasEtEpSelonEligibilite:
    'Prise en charge OPCO Atlas ou OPCO EP selon votre convention collective et les critères du financeur.',
  cpfIneligible: 'Non éligible au CPF',
  pasFormationIndividuelle: 'Pas de formation individuelle : sessions en entreprise (intra ou dates programmées).',
  pasSubrogation: SITE_PAYMENT_COPY.subrogationOpco,
  etudeFinancement:
    'Une prise en charge OPCO peut être étudiée selon votre situation et les critères du financeur.',
  /** L’entreprise monte et dépose le dossier ; OFC ne le dépose pas à sa place. */
  dossierOpcoEntreprise:
    'L’entreprise monte et dépose son dossier OPCO. OFC fournit le devis, le programme et les justificatifs. Pas de subrogation de paiement, sauf accord écrit d’OFC.',
  piecesNecessaires:
    'Nous vous fournissons les pièces nécessaires à votre dossier',
} as const;

/** Effectifs catalogue — source unique (fiches, CGV, FAQ). */
export const SITE_EFFECTIFS = {
  min: 5,
  max: 12,
  debutantMin: 8,
  debutantMax: 12,
} as const;

export function siteLibelleEffectifCatalogue(): string {
  return `${SITE_EFFECTIFS.min} à ${SITE_EFFECTIFS.max} participants ; ${SITE_EFFECTIFS.debutantMin} à ${SITE_EFFECTIFS.debutantMax} pour la formation de 4 h`;
}

/**
 * TVA — actions de formation professionnelle continue (exonération).
 * Attestation d’exonération : valide côté organisme (date de contrôle interne ci-dessous).
 */
export const SITE_TVA_FORMATION = {
  articleLabel: 'art. 261-4-4°-a du CGI',
  /** Dernière confirmation interne — attestation d’exonération à jour. */
  attestationExonerationVerifieeLe: '2026-12-01',
  legifranceArticle261Url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006304884',
  /** DGFiP — enseignement et exonération de TVA (conditions, attestation). */
  impotsExonerationEnseignementUrl:
    'https://www.impots.gouv.fr/professionnel/je-decouvre-la-fiscalite/je-suis-professionnel-exonerations/exoneration-tva/enseignement',
  /** BOFiP — opérations exonérées (enseignement / formation). */
  bofipExonerationsLegalesUrl:
    'https://bofip.impots.gouv.fr/bofip/1436-les-operations-exonerees-de-tva-sans-droit-a-deduction/les-exonerations-legales.html',
} as const;

/** Libellé intra — grille identique à la session collective (financement, parcours, pages commerciales). */
export const SITE_INTRA_TARIF_IDENTIQUE_COPY =
  'Tarif identique en intra-entreprise (dans vos locaux, en Île-de-France ou à Rennes, Nantes, Lyon, Bordeaux sur demande).' as const;

export const SITE_TARIFS = {
  /** Niveau 1 — Les bases de l’IA (4 h). */
  participant4hNiveau1: 150,
  /** Niveau 2 — sessions avancées 7 h (MOE, AMO bâtiment, etc.). */
  participant4hNiveau2: 310,
  /** Journée au sein d’un parcours 14 h (référence interne — pas d’offre catalogue autonome 7 h agents). */
  participant7hJournee: 310,
  /** Niveau 3 — approfondi 14 h (2 × 7 h). */
  participant14hApprofondi: 620,
} as const;

/** @see SITE_TARIFS.participant4hNiveau1 */
export const TARIF_PARTICIPANT_NIV01_HT = SITE_TARIFS.participant4hNiveau1;
/** @see SITE_TARIFS.participant4hNiveau2 */
export const TARIF_PARTICIPANT_NIV02_HT = SITE_TARIFS.participant4hNiveau2;
export const TARIF_PARTICIPANT_NIV03_HT = TARIF_PARTICIPANT_NIV02_HT;
export const TARIF_PARTICIPANT_NIV04_HT = TARIF_PARTICIPANT_NIV02_HT;
export const TARIF_PARTICIPANT_NIV05_HT = TARIF_PARTICIPANT_NIV02_HT;
export const TARIF_PARTICIPANT_NIV09_HT = TARIF_PARTICIPANT_NIV02_HT;
/** @see SITE_TARIFS.participant14hApprofondi */
export const TARIF_PARTICIPANT_NIV10_14H_HT = SITE_TARIFS.participant14hApprofondi;
/** @see SITE_TARIFS.participant7hJournee */
export const TARIF_PARTICIPANT_JOURNEE_7H_HT = SITE_TARIFS.participant7hJournee;
export const TARIF_PARTICIPANT_NIV13_HT = SITE_TARIFS.participant14hApprofondi;

/** Ligne « Combien ça coûte ? » pour public/llms.txt. */
export function siteTarifsLlmsGrilleLigne(): string {
  const { participant4hNiveau1, participant4hNiveau2, participant14hApprofondi } = SITE_TARIFS;
  /** Aligné sur `SESSION_MIN_FACTURATION_NIVEAU_2_3` (tarifs-catalogue-participant). */
  const effectifMinFacturationNiv23 = 5;
  const plancherJournee = formatNumberFr(effectifMinFacturationNiv23 * participant4hNiveau2);
  return (
    `Session collective : ${participant4hNiveau1} € HT (débutant 4 h), ${participant4hNiveau2} € HT (avancé 7 h), ` +
    `${participant14hApprofondi} € HT (approfondi 14 h : applications métier et agents IA Make). ` +
    `Maîtrise d’œuvre et AMO (7 h) : ${participant4hNiveau2} € HT / participant en session collective comme en intra. ` +
    `Niveaux 2 et 3 : ${participant4hNiveau2} € HT par participant et par journée (7 h), sur la base de ${effectifMinFacturationNiv23} participants minimum ; ` +
    `avec moins de ${effectifMinFacturationNiv23} participants, le tarif de ${effectifMinFacturationNiv23} participants s’applique (${plancherJournee} € HT la journée). ` +
    `TVA exonérée (art. 261-4-4°-a du CGI).`
  );
}

/** SIREN sans espaces. */
export function siteSirenDigits(): string {
  return SITE.siren.replace(/\s/g, '');
}

/** SIREN affichage (905 244 281). */
export function siteSirenDisplay(): string {
  return SITE.siren;
}

/** SIRET siège formaté (905 244 281 00028). */
export function siteSiretSiegeFormatted(): string {
  return SITE.siretSiege;
}

/** SIRET siège sans espaces. */
export function siteSiretSiegeDigits(): string {
  return SITE.siretSiege.replace(/\s/g, '');
}

/**
 * taxID Schema.org — SIRET siège si connu, sinon SIREN.
 */
export function siteTaxIdSchema(): string {
  return siteSiretSiegeDigits() ?? siteSirenDigits();
}

/** @deprecated Alias — préférer `siteTaxIdSchema()`. */
export function siteSiretDigits(): string {
  return siteTaxIdSchema();
}

/** Libellé RCS (ex. « RCS Paris 905 244 281 »). */
export function siteRcsLibelle(): string {
  return `RCS ${SITE.rcsGreffe} ${SITE.rcsNumero}`;
}

/** Ligne identifiants publics (SIREN · SIRET · RCS · NDA). */
export function siteIdentifiantsOrganismeLine(): string {
  return [
    `SIREN ${siteSirenDisplay()}`,
    `SIRET ${siteSiretSiegeFormatted()}`,
    siteRcsLibelle(),
    `NDA ${SITE.nda}`,
  ].join(' · ');
}

/** Bloc court « Organisme certifié Qualiopi · … » (pieds de page formations). */
export function siteBlocFooterOrganismeQualiopi(): string {
  return `Organisme certifié Qualiopi · ${siteIdentifiantsOrganismeLine()}`;
}

/** Identifiant provider Course JSON-LD (SIRET siège ou SIREN). */
export function siteProviderIdentifierSchema(): { name: 'SIRET' | 'SIREN'; value: string } {
  const siret = siteSiretSiegeFormatted();
  if (siret) {
    return { name: 'SIRET', value: siret };
  }
  return { name: 'SIREN', value: siteSirenDisplay() };
}

/** @id Organization — graph layout (#organization). */
export function siteSchemaOrganizationId(siteUrl: string): string {
  return `${siteUrl.replace(/\/$/, '')}/#organization`;
}

/** @id Person — graph layout (#laure-olivie). */
export function siteSchemaPersonId(siteUrl: string): string {
  return `${siteUrl.replace(/\/$/, '')}/#laure-olivie`;
}

/** sameAs Person — LinkedIn, LinkedIn Learning, France Num (+ YouTube E-E-A-T). */
export function sitePersonSchemaSameAs(): readonly string[] {
  return [
    SITE_LINKEDIN_PROFILE_URL,
    SITE_LINKEDIN_LEARNING_INSTRUCTOR_URL,
    FRANCE_NUM_ACTIVATEUR_URL,
    SITE_YOUTUBE_CHANNEL_URL,
  ];
}

/** Thématiques `knowsAbout` — nœud EducationalOrganization (layout `#organization`). */
export const SITE_EDUCATIONAL_ORGANIZATION_KNOWS_ABOUT = [
  'IA pour la maîtrise d’œuvre',
  "IA pour l'assistance à maîtrise d'ouvrage",
  'Claude AI',
  'ChatGPT',
  'dépouillement des offres',
  'situations de travaux',
] as const;

/** hasCredential Qualiopi — EducationalOrganization (n° depuis SITE.qualiopi). */
export function siteQualiopiHasCredentialSchema(): Record<string, unknown> {
  const debut = `${SITE.qualiopi.debut.slice(8, 10)}/${SITE.qualiopi.debut.slice(5, 7)}/${SITE.qualiopi.debut.slice(0, 4)}`;
  const fin = `${SITE.qualiopi.fin.slice(8, 10)}/${SITE.qualiopi.fin.slice(5, 7)}/${SITE.qualiopi.fin.slice(0, 4)}`;
  return {
    '@type': 'EducationalOccupationalCredential',
    name: 'Certification Qualiopi — Actions de formation',
    credentialCategory: 'Certification qualité',
    identifier: SITE.qualiopi.numero,
    description: `Certification Qualiopi délivrée par ${SITE.qualiopi.certificateur} à ${SITE.raisonSociale} au titre des actions de formation. Certificat n° ${SITE.qualiopi.numero}, valable du ${debut} au ${fin}.`,
    url: `https://www.laureolivie.fr${LINKS.qualiopi}`,
    recognizedBy: {
      '@type': 'Organization',
      name: SITE.qualiopi.certificateur,
    },
    validFrom: SITE.qualiopi.debut,
    validUntil: SITE.qualiopi.fin,
  };
}

/** Référence `@id` Organization — fiches `Course` (entité complète dans le layout). */
export function buildSchemaOrganizationReference(siteUrl: string): Record<string, unknown> {
  return { '@id': siteSchemaOrganizationId(siteUrl.replace(/\/$/, '')) };
}

/** Nœud JSON-LD layout — EducationalOrganization (sans @context). */
export function buildSiteLayoutEducationalOrganizationNode(
  siteUrl: string,
  logoAbsoluteUrl: string,
): Record<string, unknown> {
  const base = siteUrl.replace(/\/$/, '');
  return {
    '@type': ['Organization', 'EducationalOrganization'],
    '@id': siteSchemaOrganizationId(base),
    name: SITE.marque,
    legalName: SITE.raisonSociale,
    alternateName: [SITE.marque, 'organisme de formation Laure Olivié', SITE.raisonSociale],
    url: base,
    email: SITE.contact.email,
    telephone: SITE.contact.telIntl,
    logo: logoAbsoluteUrl,
    taxID: siteTaxIdSchema(),
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.adresse.rue,
      postalCode: SITE.adresse.cp,
      addressLocality: siteSiegeParis12(),
      addressCountry: 'FR',
    },
    areaServed: {
      '@type': 'AdministrativeArea',
      name: SITE_AREA_SERVED_LABEL,
    },
    hasCredential: siteQualiopiHasCredentialSchema(),
    knowsAbout: [...SITE_EDUCATIONAL_ORGANIZATION_KNOWS_ABOUT],
    sameAs: [...SITE.sameAs],
    founder: { '@id': siteSchemaPersonId(base) },
  };
}

/** Nœud JSON-LD Person — page /a-propos (sans @context). */
export function buildSiteAProposPersonSchemaNode(siteUrl: string): Record<string, unknown> {
  const base = siteUrl.replace(/\/$/, '');
  return {
    '@type': 'Person',
    '@id': siteSchemaPersonId(base),
    name: SITE.marque,
    jobTitle: SITE_PERSON_JOB_TITLE,
    url: `${base}/a-propos`,
    worksFor: { '@id': siteSchemaOrganizationId(base) },
    sameAs: [...sitePersonSchemaSameAs()],
  };
}

/** Identifiant logique — guides PDF conducteur de travaux (V9, nov. 2026). */
export type SiteGuideId = 'claude' | 'chatgpt';

export type SiteGuideChangelogEntry = {
  readonly date: string;
  readonly text: string;
};

export type SiteGuideEntry = {
  readonly id: SiteGuideId;
  readonly slug: string;
  readonly path: string;
  readonly title: string;
  readonly subtitle: string;
  readonly pdfPath: string;
  readonly pdfSize: string;
  readonly ogImageJpg: string;
  readonly ogImageWebp: string;
  readonly pages: number;
  readonly version: string;
  readonly datePublished: string;
  readonly dateModified: string;
  readonly changelog: readonly SiteGuideChangelogEntry[];
};

/**
 * Guide IA BTP transversal (9 cas, 31 prompts) — page `/ressources/guide-ia-btp`.
 * Constantes détaillées : `lib/guide-ia-btp.ts`.
 */
export { GUIDE_IA_BTP } from '@/lib/guide-ia-btp';

/**
 * Guides gratuits conducteur de travaux — source unique (pages `/ressources/guide-*-btp`).
 * Chemins PDF : `public/guides/` · visuels OG : `public/images/guides/`.
 */
export const GUIDES = {
  claude: {
    id: 'claude',
    slug: 'guide-claude-btp',
    path: '/ressources/guide-claude-btp',
    title: 'Le guide Claude BTP',
    subtitle: 'Le conducteur de travaux augmenté par l’IA',
    pdfPath: '/guides/guide-claude-btp-conducteur-de-travaux.pdf',
    pdfSize: '2,4 Mo',
    ogImageJpg: '/images/guides/guide-claude-btp-og.jpg',
    ogImageWebp: '/images/guides/guide-claude-btp-og.webp',
    pages: 25,
    version: 'V9',
    datePublished: '2026-11-28',
    dateModified: '2026-11-29',
    changelog: [
      {
        date: '2026-11-28',
        text: 'V9 : tarifs des abonnements, sécurité et RGPD, Microsoft 365, comparatif Claude / ChatGPT',
      },
      {
        date: '2026-11-29',
        text: 'Refonte de la page web : structure alignée sur le guide conducteur de travaux, sommaire PDF et 10 prompts à copier.',
      },
    ],
  },
  chatgpt: {
    id: 'chatgpt',
    slug: 'guide-chatgpt-btp',
    path: '/ressources/guide-chatgpt-btp',
    title: 'Le guide ChatGPT BTP',
    subtitle: 'Le conducteur de travaux augmenté par ChatGPT',
    pdfPath: '/guides/guide-chatgpt-btp-conducteur-de-travaux.pdf',
    pdfSize: '1,9 Mo',
    ogImageJpg: '/images/guides/guide-chatgpt-btp-og.jpg',
    ogImageWebp: '/images/guides/guide-chatgpt-btp-og.webp',
    pages: 24,
    version: 'V9',
    datePublished: '2026-11-28',
    dateModified: '2026-11-29',
    changelog: [
      {
        date: '2026-11-28',
        text: 'V9 : tarifs des abonnements, sécurité et RGPD, Microsoft 365, comparatif Claude / ChatGPT',
      },
      {
        date: '2026-11-29',
        text: 'Refonte UX/UI de la page web : alignement graphique sur les guides Claude BTP et conducteur de travaux.',
      },
    ],
  },
} as const satisfies Record<SiteGuideId, SiteGuideEntry>;

export function getSiteGuide(id: SiteGuideId): SiteGuideEntry {
  return GUIDES[id];
}

/** Date « Mis à jour le … » — affichage français long (SSR). */
export function formatSiteGuideDateFr(isoDate: string): string {
  return new Date(`${isoDate}T12:00:00`).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
