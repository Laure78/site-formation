/**
 * Contenu éditorial des fiches catalogue Qualiopi — séparé de la présentation
 * (`TrainingPageTemplate` / facade `CatalogueFormationPageTemplate`).
 */
import type { FormationCatalogueCode } from '@/lib/formation-catalogue-visibility';
import type { TrainingParcoursKind } from '@/lib/training-page-helpers';
import { LINKS } from '@/lib/internal-links';
import { filterLinksWhenParcoursMetiersHidden } from '@/lib/parcours-metiers-2027-visibility';
import { formatPrixHt, getFormationByCode, libelleDureeFormation } from '@/data/formations';
import {
  libelleTarifParticipantCatalogue,
  TARIF_PARTICIPANT_NIV02_HT,
  TARIF_PARTICIPANT_NIV09_HT,
} from '@/lib/tarifs-catalogue-participant';
import { DEV_WEB_IA_EFFECTIF_LABEL } from '@/lib/formation-developpement-web-ia-content';
import { SITE_RDV_DUREE_COURTE } from '@/lib/site-config';
import {
  NIV10_LIVRABLES_GROUPES,
  NIV10_OBJECTIFS,
  NIV10_PREREQUIS_TEXTE,
} from '@/lib/formation-niv10';
import {
  ASSISTANTS_IA_LIVRABLES,
  ASSISTANTS_IA_PEDAGOGIE,
  ASSISTANTS_IA_PREREQUIS_ITEMS,
  ASSISTANTS_IA_PROPOSITION_VALEUR,
} from '@/lib/formation-assistants-ia-personnalises-btp-content';
import { mapProgrammeBlocsToCatalogueModules } from '@/lib/catalogue-programme-bloc-mapper';
import { programmeModulesFromOfc, requireProgrammeOfc } from '@/lib/programmes-ofc';
import {
  SITE_FORMATION_LOCATION_LABEL,
  SITE_FORMATION_MODALITE_ENCART,
  SITE_INTER_LIEU,
  SITE_INTER_LIEU_COURT,
  SITE_INTER_LIEU_PREFIX,
  siteExperienceBtpLong,
} from '@/lib/site-config';
import {
  formationDureeAfficheeParNiveau,
  formationNiveauOfficielLabel,
} from '@/lib/formation-niveaux-officiels';
import { NIV03_PEDAGOGICAL_METHODS } from '@/lib/catalogue-formation-programmes-niv03';
import { NIV12_PROGRAMME_BLOCS } from '@/lib/catalogue-formation-programmes-niv12';
import { AGENTS_IA_DELIVERABLES } from '@/lib/formation-agents-ia-autonomes-btp-content';
import {
  AUTOMATISER_TACHES_IA_DELIVERABLES,
  AUTOMATISER_TACHES_RESULTAT_HERO,
} from '@/lib/formation-automatiser-ses-taches-ia-btp-content';
import { NIV13_PEDAGOGICAL_METHODS } from '@/lib/catalogue-formation-programmes-niv13';
import { MENTIONS_TVA_REGIMES_COURT } from '@/lib/tarifs-sessions';
import type { CatalogueAteliersReelsConfig } from '@/lib/catalogue-formation-ateliers-reels';
import { ATELIERS_REELS_NIV03, ATELIERS_REELS_NIV05 } from '@/lib/catalogue-formation-ateliers-reels';

export type CataloguePainPoint = { title: string; texte: string };

export type CatalogueProgramLink = {
  /** Texte avant le lien (ex. « Pour les bases IA ») */
  prefix: string;
  href: string;
  label: string;
};

export type CataloguePrerequisiteBlock = {
  title: string;
  items: readonly string[];
};

export type CatalogueProgramModuleSection = {
  title: string;
  points: readonly string[];
};

export type CatalogueProgramModule = {
  title: string;
  points: readonly string[];
  /** Libellé programme (MODULE 1, ACCUEIL, J1 · M1…). */
  label?: string;
  /** Durée brute (ex. « 60 min ») — prioritaire sur le parsing du titre. */
  duration?: string;
  /** Sous-sections (titre + points) — affichage structuré. */
  sections?: readonly CatalogueProgramModuleSection[];
  /** Mise en pratique métier (encadré sous la liste). */
  practice?: string;
  /** Compétence travaillée — affichée en tête du module si renseignée. */
  competence?: string;
  /** Livrable module — sinon extrait d’une puce « Livrable : … ». */
  deliverable?: string;
};

export type CatalogueNavItem = {
  href: string;
  label: string;
};

export type CatalogueFormationPageContent = {
  programmeRef: FormationCatalogueCode;
  parcoursKind: TrainingParcoursKind;
  levelBadgeLabel: string;
  /** Sous-titre hero (public ou prérequis courts). */
  heroPublicLine?: string;
  heroFacts: readonly string[];
  /** Mini-cartes hero (durée, niveau, format…) — sinon dérivées des données formation. */
  heroFactCards?: readonly { label: string; value: string }[];
  /** Part de pratique affichée (ex. « 70 % »). */
  practiceShare?: string;
  /** Format court (ex. « Présentiel »). */
  formatLabel?: string;
  /** Lieu / zone (ex. « Île-de-France »). */
  locationLabel?: string;
  quickFactsLevel: string;
  /** Navigation interne sticky (ancres). */
  navItems?: readonly CatalogueNavItem[];
  painPointsTitle: string;
  painPoints: readonly CataloguePainPoint[];
  /** Ancre de la section problèmes (défaut : `#pour-qui`). */
  painPointsSectionId?: string;
  outcomes: readonly string[];
  outcomesDescription: string;
  /** Encadré pédagogique (ex. rôle IA vs professionnel). */
  pedagogicalNote?: string;
  /** Titre section limites IA (défaut : « Ce que l’IA aide — ce que vous validez »). */
  iaLimitsTitle?: string;
  practicalCase?: {
    title: string;
    paragraphs: readonly string[];
    steps: readonly string[];
    note?: string;
  };
  workflow?: readonly string[];
  iaLimits?: readonly { iaAide: string; validation: string }[];
  deliverablesIntro?: string;
  deliverables: readonly string[];
  deliverablesTitle?: string;
  publicPrerequisites?: readonly CataloguePrerequisiteBlock[];
  intraExtraBullets?: readonly string[];
  interExtraBullets?: readonly string[];
  programIntro: string;
  /** Modules programme — source unique pour l’accordéon. */
  programModules?: readonly CatalogueProgramModule[];
  /** Encadré « méthodes » au-dessus de l’accordéon programme (optionnel). */
  programmeMethodsBullets?: readonly string[];
  programLinks?: readonly CatalogueProgramLink[];
  instructorTitle?: string;
  instructorBody?: string;
  instructorExtraLinks?: readonly { href: string; label: string }[];
  finalCta: {
    title: string;
    description: string;
    secondaryLabel?: string;
    primaryLabel?: string;
    /** CTA visio — défaut `/prendre-rdv`. */
    primaryHref?: string;
    /** @deprecated Préférer `primaryHref` (visio) et `secondaryHref` (devis). */
    devisHref?: string;
    secondaryHref?: string;
    /** Note discrète sous les CTA (ex. « Rendez-vous découverte · 15 min »). */
    note?: string;
  };
  pdfHref?: string;
  /** Titre bloc objectifs (défaut : « Après cette formation, vous saurez… »). */
  objectivesTitle?: string;
  /** Titre section programme (défaut : « Programme — {durée session} »). */
  programmeHeading?: string;
  /** Libellés prix du bloc tarif (onglets Inter / Intra) quand le tarif n’est pas « par participant ». */
  priceLabelOverride?: { inter: string; intra: string };
  /** Remplace la bandeau TrainingQuickFacts par défaut (tarifs 7 h / 14 h, etc.). */
  quickFactsOverride?: readonly { label: string; value: string }[];
  /** Passerelle vers application métier BTP — masquer sur la fiche BeWork elle-même. */
  showBeworkPasserelle?: boolean;
  /** Lien retour vers la landing SEO associée (maillage fiche ↔ landing). */
  seoLandingLink?: { href: string; label: string };
  /** Afficher la barre de réassurance sous le hero (défaut true). */
  showTrustBar?: boolean;
  /** Masquer l’encadré « En bref » sous le hero (GEO conservé dans les métadonnées / SEO). */
  hideHeroEnBref?: boolean;
  /** Section cartes « ateliers réels » (après limites IA). */
  ateliersReels?: CatalogueAteliersReelsConfig;
};

const DEFAULT_FINAL_CTA = {
  title: 'Vous souhaitez former votre équipe à l’IA ?',
  description:
    'Cadrage métier, niveau et cas pratiques avant la session pour adapter le programme.',
  primaryLabel: 'Prenez RDV',
  primaryHref: LINKS.prendreRdv,
  secondaryLabel: 'Demander un devis',
  secondaryHref: LINKS.contact,
  note: `Rendez-vous découverte · ${SITE_RDV_DUREE_COURTE}`,
} as const;

const NIV_01_FORMATION = getFormationByCode('NIV-01')!;

const NIV_01: CatalogueFormationPageContent = {
  programmeRef: 'NIV-01',
  parcoursKind: 'usages-ia-btp',
  levelBadgeLabel: 'Niveau 1 · Débutant · Formation IA BTP',
  heroPublicLine:
    'Dirigeants, conducteurs de travaux, chargés d’affaires, bureaux d’études et fonctions support du BTP.',
  heroFacts: [
    libelleDureeFormation(NIV_01_FORMATION),
    '70 % de pratique',
    `${NIV_01_FORMATION.effectifMin} à ${NIV_01_FORMATION.effectifMax} participants`,
    SITE_FORMATION_MODALITE_ENCART,
  ],
  practiceShare: '70 %',
  formatLabel: 'Présentiel',
  locationLabel: SITE_FORMATION_LOCATION_LABEL,
  quickFactsLevel: formationNiveauOfficielLabel(1),
  painPointsTitle: 'Cette formation est faite pour vous si…',
  painPoints: [
    { title: 'Devis', texte: 'Gagner du temps pour rédiger et structurer vos devis.' },
    { title: 'Comptes rendus', texte: 'Transformer vos notes en comptes rendus structurés.' },
    { title: 'Documents de chantier', texte: 'Préparer DOE, PV et suivis de réserves.' },
    { title: 'Emails', texte: 'Rédiger et reformuler vos communications professionnelles.' },
  ],
  outcomes: [...getFormationByCode('NIV-01')!.objectifs],
  outcomesDescription:
    'Structurer devis, CR et emails avec l’IA — le professionnel valide prix, métrés et conformité.',
  pedagogicalNote: 'L’IA prépare et structure. Le professionnel contrôle et valide.',
  practicalCase: {
    title: 'Comment se déroule la formation ?',
    paragraphs: [
      'Les exercices peuvent être réalisés à partir de vos devis, comptes rendus, DOE, PV ou emails. Les documents doivent être anonymisés avant leur utilisation dans un outil d’intelligence artificielle.',
    ],
    steps: [
      'Vous apportez un document ou un cas métier.',
      'Vous apprenez à construire la méthode et le prompt.',
      'Vous repartez avec une méthode réutilisable.',
    ],
  },
  deliverables: [
    'Bibliothèque de prompts BTP',
    'Trames de devis, comptes rendus, DOE et PV',
    'Checklist de validation humaine',
    'Certificat de réalisation',
  ],
  publicPrerequisites: [
    {
      title: 'Prérequis',
      items: [requireProgrammeOfc('NIV-01').prerequis],
    },
  ],
  programIntro: '4 h (9h–13h) · 70 % pratique · ChatGPT et Claude.',
  programmeHeading: 'Le programme de la formation (4 h)',
  programModules: programmeModulesFromOfc('NIV-01'),
  workflow: [
    'Cadrer l’objectif et le format.',
    'Fournir des sources anonymisées.',
    'Analyser et produire une première version.',
    'Évaluer, corriger, valider avant usage.',
  ],
  iaLimits: [
    { iaAide: 'Structurer un devis ou un CR', validation: 'Prix, métrés et décisions' },
    { iaAide: 'Reformuler un message', validation: 'Faits, destinataires et envoi' },
    { iaAide: 'Proposer une checklist', validation: 'Contrôle sur les pièces d’origine' },
    { iaAide: 'Comparer des formulations', validation: 'Choix final du professionnel' },
  ],
  programLinks: [
    {
      prefix: 'Pour la méthode pas à pas sur les devis (hors programme du jour), voir le guide',
      href: LINKS.iaDevis,
      label: 'IA devis bâtiment',
    },
    {
      prefix: 'Pour analyser un DCE et structurer un mémoire technique, voir la',
      href: LINKS.formationAO,
      label: 'formation IA appels d’offres BTP',
    },
    {
      prefix: 'Pour approfondir Claude (Projets, Skills, Cowork), voir la',
      href: LINKS.formationMaitriserClaudeAiBtp,
      label: 'formation Maîtriser Claude AI pour le BTP',
    },
  ],
  finalCta: {
    title: 'Vous souhaitez former votre équipe à l’IA ?',
    description:
      'Les besoins et cas d’usage de votre entreprise sont étudiés avant la session, pour adapter le programme à votre équipe.',
    primaryLabel: 'Prenez RDV',
    primaryHref: LINKS.prendreRdv,
    secondaryLabel: 'Demander un devis',
    secondaryHref: LINKS.contact,
    note: `Rendez-vous découverte · ${SITE_RDV_DUREE_COURTE}`,
  },
  pdfHref: LINKS.pdfProgrammeIaBtpNiveau1BatimentTp,
};

const NIV_02: CatalogueFormationPageContent = {
  programmeRef: 'NIV-02',
  parcoursKind: 'usages-ia-btp',
  levelBadgeLabel: `Appels d’offres · ${formationDureeAfficheeParNiveau(2)} (1 journée)`,
  heroPublicLine:
    'Bases de l’IA générative requises. Abonnement professionnel à l’outil utilisé pendant la session (non inclus dans le tarif).',
  heroFacts: [
    `${formationDureeAfficheeParNiveau(2)} (1 journée)`,
    '75 % de pratique',
    SITE_FORMATION_MODALITE_ENCART,
    formationNiveauOfficielLabel(2),
    'Dossier fil rouge BTP',
  ],
  quickFactsLevel: formationNiveauOfficielLabel(2),
  practiceShare: '75 %',
  formatLabel: 'Présentiel',
  locationLabel: SITE_FORMATION_LOCATION_LABEL,
  pedagogicalNote: 'L’IA assiste l’analyse. Le chiffrage et les engagements restent à valider par le professionnel.',
  painPointsTitle: 'Vos réponses aux appels d’offres mobilisent trop de temps ?',
  painPoints: [
    {
      title: 'Pièces dispersées',
      texte: 'Les informations utiles sont réparties entre RC, CCTP, CCAP, DPGF et annexes.',
    },
    {
      title: 'Écarts CCTP / DPGF',
      texte: 'Des incohérences entre pièces créent un risque d’oubli ou de mauvaise interprétation.',
    },
    {
      title: 'Contrôle du chiffrage',
      texte: 'Sans checklist, une prestation ou une exigence peut passer à côté.',
    },
    {
      title: 'Mémoire technique',
      texte: 'Le plan est difficile à aligner sur les critères et pondérations du RC.',
    },
  ],
  outcomes: [...getFormationByCode('NIV-02')!.objectifs],
  outcomesDescription:
    'Méthode pour analyser un DCE, préparer le chiffrage et structurer un mémoire — contrôle humain avant dépôt.',
  practicalCase: {
    title: 'Comment se déroule la formation ?',
    paragraphs: [
      'Fil rouge : DCE, devis ou trame de mémoire (entreprise ou dossier pédagogique anonymisé). Documents anonymisés ; pas de pièces sensibles sans cadre adapté.',
    ],
    steps: [
      'Vous apportez un dossier fil rouge anonymisé.',
      'Vous construisez la méthode d’analyse et les prompts.',
      'Vous repartez avec une méthode réutilisable.',
    ],
    note: 'Les documents doivent être anonymisés. Les informations sensibles, personnelles ou couvertes par une obligation de confidentialité ne doivent pas être déposées dans un outil IA sans cadre adapté.',
  },
  workflow: [
    'Organiser les pièces.',
    'Extraire les exigences.',
    'Croiser les documents.',
    'Préparer les points de chiffrage.',
    'Structurer le mémoire technique.',
    'Contrôler l’offre avant dépôt.',
  ],
  iaLimits: [
    { iaAide: 'Synthétiser une pièce', validation: 'L’interprétation contractuelle' },
    { iaAide: 'Extraire des exigences', validation: 'Les prestations du lot' },
    { iaAide: 'Comparer deux documents', validation: 'Les quantités et métrés' },
    { iaAide: 'Préparer une checklist', validation: 'Les prix et marges' },
    { iaAide: 'Structurer un mémoire technique', validation: 'Les moyens et engagements remis' },
  ],
  deliverablesIntro: 'Une bibliothèque de trames et d’assistants à personnaliser — selon l’avancement du groupe.',
  deliverables: [
    'Grille de lecture du DCE',
    'Tableau de comparaison CCTP–DPGF',
    'Checklist des points de chiffrage',
    'Trame de questions à adresser à la MOE',
    'Structure de mémoire technique',
    'Checklist avant dépôt',
    'Bibliothèque de prompts',
    'Méthode de validation humaine',
  ],
  publicPrerequisites: [
    {
      title: 'Prérequis',
      items: [requireProgrammeOfc('NIV-02').prerequis],
    },
  ],
  intraExtraBullets: ['Dossier fil rouge de l’entreprise'],
  interExtraBullets: ['Dossier pédagogique commun'],
  programIntro: '7 h · 70 % pratique · fil rouge appels d’offres.',
  programmeHeading: 'Le programme de la formation (7 h)',
  programModules: programmeModulesFromOfc('NIV-02'),
  programLinks: [
    {
      prefix: 'Avant la session, vous pouvez télécharger le',
      href: LINKS.guideRepondreAoBtpOfc2026,
      label: 'guide AO BTP 2026 v4 — 24 pages, 6 prompts, Claude et ChatGPT (PDF gratuit)',
    },
    {
      prefix: 'Pour les bases IA avant ce niveau, voir la',
      href: LINKS.formationIaBtpNiveau1BatimentTp,
      label: 'formation IA BTP niveau 1',
    },
    {
      prefix: 'Pour approfondir Claude sur vos dossiers AO :',
      href: LINKS.formationMaitriserClaudeAiBtp,
      label: 'formation Maîtriser Claude AI pour le BTP',
    },
    {
      prefix: 'Pour le cadre marchés publics :',
      href: LINKS.formationIaMarchePublicTravaux,
      label: 'formation IA marché public de travaux',
    },
  ],
  instructorTitle: 'Une formation conçue par une spécialiste de l’IA appliquée au BTP',
  instructorBody:
    'Laure Olivié, organisme certifié Qualiopi . Expérience du bâtiment et des travaux publics, spécialisation IA appliquée aux métiers du BTP. Références : FFB Grand Paris, CSFE, Le Moniteur Formations.',
  instructorExtraLinks: [{ href: LINKS.qualiopi, label: 'Certification Qualiopi' }],
  finalCta: DEFAULT_FINAL_CTA,
  pdfHref: LINKS.pdfProgrammeIaBtpNiveau2AppelsOffre,
  seoLandingLink: {
    href: LINKS.formationIaAppelsOffresBtp,
    label: 'Pourquoi se former à l’IA pour les appels d’offres ?',
  },
};

const NIV_03: CatalogueFormationPageContent = {
  programmeRef: 'NIV-03',
  parcoursKind: 'usages-ia-btp',
  levelBadgeLabel: 'Niveau 2 · Perfectionnement',
  heroPublicLine:
    'Conducteurs de travaux, chefs de chantier, responsables travaux et assistant(e)s travaux.',
  heroFacts: [
    `${formationDureeAfficheeParNiveau(2)} (1 journée)`,
    '70 % de pratique',
    `${getFormationByCode('NIV-03')!.effectifMin} à ${getFormationByCode('NIV-03')!.effectifMax} participants`,
    SITE_FORMATION_MODALITE_ENCART,
    'Bibliothèque 20+ skills Claude BTP',
  ],
  quickFactsLevel: formationNiveauOfficielLabel(2),
  practiceShare: '70 %',
  formatLabel: 'Présentiel',
  locationLabel: SITE_FORMATION_LOCATION_LABEL,
  pedagogicalNote: 'L’IA prépare et structure. Le professionnel contrôle et valide.',
  painPointsTitle: 'Vous perdez du temps sur le pilotage chantier ?',
  painPoints: [
    {
      title: 'CCTP & DPGF',
      texte: 'Analyser les pièces techniques et préparer le démarrage sans repartir de zéro à chaque affaire.',
    },
    {
      title: 'Sécurité',
      texte: 'PPSPS, DUERP et SOGED : structurer les documents réglementaires sans y passer des heures.',
    },
    {
      title: 'Suivi quotidien',
      texte: 'Comptes rendus, relances entreprises, approvisionnements et sous-traitants (DC4).',
    },
    {
      title: 'Réception & DOE',
      texte: 'Situations, PV de réserves, DOE et courriers de clôture — avec relecture humaine.',
    },
  ],
  outcomes: [...getFormationByCode('NIV-03')!.objectifs],
  outcomesDescription:
    'Formation IA appliquée à la conduite de travaux : industrialiser l’analyse CCTP/DPGF, la sécurité chantier, les comptes rendus et le DOE avec des skills Claude — validation humaine avant tout envoi.',
  practicalCase: {
    title: 'Comment se déroule la formation ?',
    paragraphs: [
      'Les exercices s’appuient sur vos CCTP, DPGF, modèles de CR, courriers ST ou dossiers de réception — anonymisés avant utilisation dans Claude.',
      'Un fil rouge chronologique : du démarrage à la réception sur un chantier type bâtiment.',
    ],
    steps: [
      'Vous apportez des pièces de chantier anonymisées.',
      'Vous activez et testez les skills sur le fil rouge.',
      'Vous repartez avec des skills personnalisés.',
    ],
    note: 'Licence IA payante obligatoire, Claude (Pro ou Team) ou ChatGPT (Plus ou Business), une par participant, payée par l’entreprise, non incluse dans le tarif.',
  },
  deliverables: [
    'Accès à la bibliothèque 20+ skills Claude BTP (par phase de chantier)',
    'Skills opérationnels testés sur le fil rouge (CCTP, PPSPS, CR, DOE…)',
    'Fiches méthode et supports de prompts par module',
    'Certificat de réalisation',
    'Échange visio J+30 pour ancrer les usages',
  ],
  publicPrerequisites: [
    {
      title: 'Prérequis',
      items: [requireProgrammeOfc('NIV-03').prerequis],
    },
  ],
  intraExtraBullets: ['Suivi visio J+30 inclus'],
  programIntro:
    '7 h · 70 % pratique sur vos documents chantier (installation, suivi, gestion). Réception : module TRA-05 du parcours Conducteur de travaux.',
  programmeMethodsBullets: [...NIV03_PEDAGOGICAL_METHODS],
  programmeHeading: 'Le programme de la formation (7 h)',
  programModules: programmeModulesFromOfc('NIV-03'),
  programLinks: [
    {
      prefix: 'Pour les bases IA, voir la',
      href: LINKS.formationIaBtpNiveau1BatimentTp,
      label: 'formation IA BTP niveau 1',
    },
    {
      prefix: 'Pour approfondir Claude (Skills, Cowork), voir la',
      href: LINKS.formationMaitriserClaudeAiBtp,
      label: 'formation Maîtriser Claude AI pour le BTP',
    },
    {
      prefix: 'Pour les usages métier et les prompts, voir le',
      href: LINKS.formationIaConducteurDeTravaux,
      label: 'guide IA conducteur de travaux',
    },
  ],
  finalCta: {
    ...DEFAULT_FINAL_CTA,
    title: 'Vous souhaitez former vos conducteurs de travaux à l’IA ?',
    description:
      'Organisez une session pour vos équipes travaux : devis, effectif et financement OPCO possible selon éligibilité.',
  },
  pdfHref: LINKS.pdfProgrammeConduiteTravauxNiv03,
  seoLandingLink: {
    href: LINKS.formationIaConducteurDeTravaux,
    label: 'Pourquoi se former à l’IA pour les conducteurs de travaux ?',
  },
  iaLimits: [
    { iaAide: 'Structurer un compte rendu', validation: 'Valider les faits et responsabilités' },
    { iaAide: 'Extraire les clauses d’un CCTP', validation: 'Confirmer l’interprétation contractuelle' },
    { iaAide: 'Préparer une trame de PPSPS', validation: 'Valider les mesures de prévention' },
    { iaAide: 'Classer les réserves', validation: 'Contrôler leur levée sur le terrain' },
  ],
  ateliersReels: ATELIERS_REELS_NIV03,
};

const NIV_04: CatalogueFormationPageContent = {
  programmeRef: 'NIV-04',
  parcoursKind: 'usages-ia-btp',
  levelBadgeLabel: 'Niveau 2 · Avancé',
  heroPublicLine:
    'Référents IA, dirigeants, responsables digitaux, chargés d’affaires et conducteurs de travaux souhaitant industrialiser l’usage de Claude dans l’entreprise.',
  heroFacts: [
    `${formationDureeAfficheeParNiveau(2)} (1 journée)`,
    '70 % de pratique',
    'Projets, Cowork, connecteurs, Claude Code',
    SITE_FORMATION_MODALITE_ENCART,
  ],
  quickFactsLevel: formationNiveauOfficielLabel(2),
  practiceShare: '70 %',
  formatLabel: 'Présentiel',
  locationLabel: SITE_FORMATION_LOCATION_LABEL,
  pedagogicalNote: 'L’IA prépare et structure. Le professionnel contrôle et valide.',
  painPointsTitle: 'Vous voulez structurer Claude dans l’entreprise ?',
  painPoints: [
    {
      title: 'Projets éparpillés',
      texte: 'Chaque affaire repart sans instructions ni base documentaire partagée.',
    },
    {
      title: 'Production documentaire',
      texte: 'CR, mémoires et dossiers chronophages sans méthode industrialisée.',
    },
    {
      title: 'Outils déconnectés',
      texte: 'Messagerie, drive et agenda non reliés à vos workflows Claude.',
    },
    {
      title: 'Automatisations fragiles',
      texte: 'Scripts et lots documentaires difficiles à fiabiliser et réutiliser.',
    },
  ],
  outcomes: [...getFormationByCode('NIV-04')!.objectifs],
  outcomesDescription:
    'Industrialiser Projets, skills, Cowork et connecteurs Claude sur vos cas BTP — relecture humaine systématique.',
  deliverables: [
    'Projet « chantier type » structuré',
    'Dossier produit avec Cowork',
    'Connecteur configuré avec workflow sécurisé',
    'Automatisation Claude Code testée',
    'Plan d’action individuel à 30 jours',
    'Certificat de réalisation',
  ],
  publicPrerequisites: [
    {
      title: 'Prérequis',
      items: [requireProgrammeOfc('NIV-04').prerequis],
    },
  ],
  programIntro:
    '7 h (1 journée) · Projets, Cowork, connecteurs, Claude Code et atelier intégrateur · 70 % pratique. Pour aller plus loin côté maîtrise d’œuvre, voir le tutoriel skill Claude MOE dans les liens ci-dessous.',
  programmeHeading: 'Le programme de la formation (7 h)',
  programModules: programmeModulesFromOfc('NIV-04'),
  pdfHref: LINKS.pdfProgrammeMaitriserClaudeBtpNiv04,
  programLinks: [
    {
      prefix: 'Pour les appels d’offres, voir la',
      href: LINKS.formationAO,
      label: 'formation IA appels d’offres BTP',
    },
    {
      prefix: 'Pour le pilotage chantier, voir la',
      href: LINKS.formationConduiteTravauxSuiviChantier,
      label: 'formation conduite de travaux',
    },
    {
      prefix: 'Pour côté maîtrise d’œuvre, consultez le',
      href: LINKS.blogTutoSkillClaudeMaitriseOeuvre,
      label: 'tutoriel skill Claude pour la maîtrise d’œuvre',
    },
  ],
  finalCta: DEFAULT_FINAL_CTA,
};

const NIV_05: CatalogueFormationPageContent = {
  programmeRef: 'NIV-05',
  parcoursKind: 'usages-ia-btp',
  levelBadgeLabel: 'Niveau 2 — Avancé',
  heroPublicLine:
    'Maîtres d’œuvre de conception et d’exécution, bureaux d’études, économistes de la construction, MOE, pilotes OPC, conducteurs de travaux MOE et assistants travaux.',
  programmeHeading: 'Le programme de la formation (7 h)',
  heroFacts: [
    `${formationDureeAfficheeParNiveau(2)} (1 journée)`,
    '70 % de pratique',
    '6 modules — conception à réception',
    `${getFormationByCode('NIV-05')!.effectifMin} à ${getFormationByCode('NIV-05')!.effectifMax} participants en session collective`,
    SITE_FORMATION_MODALITE_ENCART,
    'Intra et sessions collectives',
  ],
  quickFactsLevel: formationNiveauOfficielLabel(2),
  practiceShare: '70 %',
  formatLabel: 'Présentiel',
  locationLabel: SITE_FORMATION_LOCATION_LABEL,
  pedagogicalNote: 'L’IA prépare et structure. Le professionnel contrôle et valide.',
  painPointsTitle: 'Entre conception et chantier, la MOE noie sous les pièces ?',
  painPoints: [
    {
      title: 'CCTP et DPGF',
      texte: 'Descriptifs, métrés et bordereaux à structurer et recouper à chaque consultation.',
    },
    {
      title: 'DCE et offres',
      texte: 'Pièces à croiser, écarts entre entreprises et demandes de clarification à formuler.',
    },
    {
      title: 'Comptes rendus',
      texte: 'Notes, dictées et photos à transformer en CR exploitables et tableaux d’actions.',
    },
    {
      title: 'OS, réserves, réception',
      texte: 'Actes contractuels, listes de réserves et suivi GPA à tenir à jour sans perte de temps.',
    },
  ],
  outcomes: [...getFormationByCode('NIV-05')!.objectifs],
  outcomesDescription:
    'CCTP, DPGF, DCE, CR, OS et réserves — ChatGPT et Claude, de la conception au suivi de chantier.',
  practicalCase: {
    title: 'Comment se déroule la formation ?',
    paragraphs: [
      'Ateliers sur vos dossiers MOE (CCTP types, DCE, DPGF, CR, OS, réserves) — anonymisés si besoin. Chaque module se termine par un livrable réutilisable ; les évaluations sont intégrées aux exercices pratiques.',
    ],
    steps: [
      'Vous apportez un dossier fil rouge ou des pièces types du cabinet.',
      'Vous progressez des CCTP et DPGF jusqu’aux réserves et à la réception.',
      'Vous repartez avec prompts, modèles et tableaux prêts à l’emploi.',
    ],
  },
  deliverables: [
    'Prompt réutilisable pour une mission MOE',
    'Extrait de CCTP + trame de DPGF',
    'Synthèse DCE + tableau comparatif des offres',
    'Gabarit de compte rendu + tableau des actions',
    'Liste de réserves + tableau de suivi des levées',
    'Certificat de réalisation',
  ],
  publicPrerequisites: [
    {
      title: 'Prérequis',
      items: [requireProgrammeOfc('NIV-05').prerequis],
    },
  ],
  iaLimits: [
    { iaAide: 'Trames de CCTP, DPGF et descriptifs par lot', validation: 'Vérifier références normatives et quantités' },
    { iaAide: 'Synthèse DCE et tableau comparatif d’offres', validation: 'Recouper chaque point avec les pièces sources' },
    { iaAide: 'CR, plannings courts et courriers de suivi', validation: 'Valider faits et engagements avant envoi' },
    { iaAide: 'Projets d’OS, réserves et pièces de réception', validation: 'Contrôler habilitations et clauses contractuelles' },
  ],
  ateliersReels: ATELIERS_REELS_NIV05,
  programIntro:
    '7 h · 70 % pratique · 6 modules · ateliers sur vos dossiers MOE (anonymisés si besoin).',
  programModules: programmeModulesFromOfc('NIV-05'),
  pdfHref: LINKS.pdfProgrammeIaMaitriseOeuvre,
  programLinks: [
    {
      prefix: 'À lire :',
      href: LINKS.blogClaudeIaMaitriseOeuvre,
      label: "12 usages de Claude en maîtrise d'œuvre",
    },
    {
      prefix: 'Pour aller plus loin —',
      href: LINKS.blogFormerMaitriseOeuvreIaSkills,
      label: "la méthode un skill par cas d'usage",
    },
    {
      prefix: 'Pour le pilotage chantier côté entreprise, voir la',
      href: LINKS.formationConduiteTravauxSuiviChantier,
      label: 'formation conduite de travaux',
    },
    {
      prefix: 'Côté maîtrise d’ouvrage, voir la',
      href: LINKS.formationIaAssistanceMaitriseOuvrage,
      label: 'formation IA et assistance à maîtrise d’ouvrage',
    },
    {
      prefix: 'Guide gratuit —',
      href: LINKS.guideMaitriseOeuvreIa,
      label: 'maîtrise d’œuvre et intelligence artificielle',
    },
    {
      prefix: 'Méthode —',
      href: LINKS.iaRedactionCctp,
      label: 'rédiger un CCTP avec l’IA',
    },
    {
      prefix: 'Méthode —',
      href: LINKS.iaAnalyseOffresMoe,
      label: 'comparatif des offres et rapport d’analyse',
    },
    {
      prefix: 'Méthode —',
      href: LINKS.iaDpgfQuantitatifs,
      label: 'DPGF, quantitatifs et croisement CCTP',
    },
  ],

  finalCta: {
    ...DEFAULT_FINAL_CTA,
    title: 'Vous souhaitez former votre équipe MOE à l’IA ?',
    description:
      'Réservez un rendez-vous découverte ou demandez un devis pour une session intra ou une session collective — réponse sous 48 h ouvrées.',
  },
};

const NIV_10: CatalogueFormationPageContent = {
  programmeRef: 'NIV-10',
  parcoursKind: 'creation-ia',
  levelBadgeLabel: 'Niveau 3 — Approfondi',
  heroPublicLine:
    'Dirigeants, conducteurs de travaux, chargés d’affaires et fonctions support du BTP — sans prérequis en programmation.',
  heroFacts: [
    '14 heures — 2 jours',
    '9h00 – 12h30 · 13h30 – 17h00',
    SITE_FORMATION_MODALITE_ENCART,
    DEV_WEB_IA_EFFECTIF_LABEL,
    '70 % pratique · 30 % méthodologie',
  ],
  quickFactsLevel: formationNiveauOfficielLabel(3),
  practiceShare: '70 %',
  formatLabel: 'Présentiel',
  locationLabel: SITE_FORMATION_LOCATION_LABEL,
  pedagogicalNote:
    'L’IA génère une première version. Vous validez le périmètre, les tests et la responsabilité du projet.',
  painPointsTitle: 'Pourquoi vos idées d’outils BTP restent au stade de projet ?',
  painPoints: [
    {
      title: 'Périmètre flou',
      texte: 'Cadrez un besoin métier réaliste avant de lancer une première version.',
    },
    {
      title: 'Dépendance Excel',
      texte: 'Centralisez suivi chantier, devis ou planning dans un outil dédié.',
    },
    {
      title: 'Sans coder',
      texte: 'Pilotez l’IA étape par étape pour obtenir une V1 testable.',
    },
    {
      title: 'Feuille de route',
      texte: 'Repartez avec une méthode pour poursuivre le projet après la session.',
    },
  ],
  outcomes: [...NIV10_OBJECTIFS],
  outcomesDescription:
    'Objectifs pédagogiques observables — le déroulé détaillé figure dans la section programme (14 h).',
  deliverablesIntro:
    'À l’issue des deux journées, vous repartez avec les livrables du programme : conception, application, mise en ligne et prise en main.',
  deliverables: NIV10_LIVRABLES_GROUPES.flatMap((groupe) => [...groupe.items]),
  iaLimitsTitle: 'IA et responsabilité : qui valide quoi ?',
  iaLimits: [
    { iaAide: 'Générer une première version à partir d’un besoin cadré', validation: 'Valider le périmètre et les fonctionnalités' },
    { iaAide: 'Proposer la structure des données et des écrans', validation: 'Contrôler la conformité à vos processus' },
    { iaAide: 'Proposer des corrections et améliorations', validation: 'Tester et décider des changements' },
    { iaAide: 'Structurer des instructions (prompts)', validation: 'Contrôler le résultat à chaque étape' },
    { iaAide: 'Aider à préparer des exports', validation: 'Valider le format avec le destinataire' },
    { iaAide: 'Aider à sauvegarder et documenter', validation: 'Garder la responsabilité du projet' },
  ],
  interExtraBullets: [`Session collective — 14 heures — 2 jours, ${DEV_WEB_IA_EFFECTIF_LABEL}`],
  intraExtraBullets: ['Session intra en présentiel dans vos locaux en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux'],
  publicPrerequisites: [
    {
      title: 'Prérequis',
      items: [NIV10_PREREQUIS_TEXTE],
    },
  ],
  programIntro:
    'Deux journées de 7 heures : concevoir et construire l’application le jour 1, puis héberger, sécuriser et déployer le jour 2. 70 % pratique.',
  programmeHeading: 'Votre programme de formation en 2 jours',
  programModules: programmeModulesFromOfc('NIV-10'),
  pdfHref: LINKS.pdfProgrammeDeveloppementWebIaSansCoder14h,
  instructorTitle: 'Votre formateur en applications métier et automatisation',
  instructorBody:
    'Christophe D., formateur IA BTP, automatisation et agents IA, ou un formateur de l’équipe OFC. Coordination pédagogique : Laure Olivié, référente handicap.',
  showBeworkPasserelle: false,
  hideHeroEnBref: true,
  finalCta: DEFAULT_FINAL_CTA,
};

const NIV_13: CatalogueFormationPageContent = {
  programmeRef: 'NIV-13',
  parcoursKind: 'usages-ia-btp',
  levelBadgeLabel: 'Niveau 3 · Approfondi',
  heroPublicLine:
    'Présentiel en sessions collectives (Paris 12e) ou intra-entreprise dans les locaux de l’entreprise — Île-de-France et, sur demande, Rennes, Nantes, Lyon et Bordeaux · 14 h sur 2 jours, dont 10 h de pratique.',
  heroFacts: [
    '14 h sur 2 jours (dont 10 h de pratique)',
    'Présentiel en session collective (Paris 12e) et intra — Île-de-France et métropoles sur demande',
    'Make · Claude Code ou Codex',
    'Prototype testé en atelier',
  ],
  practiceShare: '71 %',
  formatLabel: 'Présentiel',
  locationLabel: SITE_FORMATION_LOCATION_LABEL,
  quickFactsLevel: formationNiveauOfficielLabel(3),
  pedagogicalNote:
    'L’agent exécute le scénario que vous configurez — vous validez chaque envoi ou engagement vers clients et partenaires.',
  painPointsTitle: 'Quelles tâches voulez-vous confier à un agent IA ?',
  painPoints: [
    {
      title: 'Relances devis',
      texte: 'Repérer les dossiers à relancer et préparer un brouillon avant envoi.',
    },
    {
      title: 'CR de chantier',
      texte: 'Extraire actions, dates et responsables à partir d’un compte rendu.',
    },
    {
      title: 'Demandes d’intervention',
      texte: 'Qualifier une demande et proposer une affectation sous contrôle humain.',
    },
    {
      title: 'Supervision',
      texte: 'Tester cinq situations et mesurer temps et coût avant déploiement.',
    },
  ],
  objectivesTitle: 'Après la formation, vous saurez',
  outcomes: [...getFormationByCode('NIV-13')!.objectifs],
  outcomesDescription:
    'Concevoir un prototype d’agent sur un processus réel, avec fiche de mission, grille de tests et plan de supervision.',
  deliverables: [...AGENTS_IA_DELIVERABLES],
  deliverablesTitle: 'Ce que vous repartez avec',
  publicPrerequisites: [
    {
      title: 'Prérequis',
      items: [requireProgrammeOfc('NIV-13').prerequis],
    },
  ],
  programIntro:
    '14 h sur 2 jours (dont 10 h de pratique) · Make pour relier les outils · Claude Code ou Codex selon le prototype · un cas au choix parmi devis, CR, demandes d’intervention ou factures fournisseurs.',
  pdfHref: LINKS.pdfProgrammeAgentsIaBtpNiv13,
  programmeMethodsBullets: [...NIV13_PEDAGOGICAL_METHODS],
  programModules: programmeModulesFromOfc('NIV-13'),
  programmeHeading: 'Le programme de la formation (14 h)',
  workflow: [
    'Choisir le processus et rédiger la fiche de mission.',
    'Construire le prototype dans un environnement de test.',
    'Tester cinq situations et corriger les règles.',
    'Mesurer le gain de temps et préparer la supervision.',
  ],
  iaLimits: [
    { iaAide: 'Exécuter un scénario sur déclencheur', validation: 'Périmètre, filtres et données sources' },
    { iaAide: 'Préparer relances ou rappels', validation: 'Contenu et destinataires avant envoi' },
    { iaAide: 'Synthétiser un suivi commercial ou chantier', validation: 'Exactitude des chiffres et dates' },
    { iaAide: 'Suggérer la prochaine action', validation: 'Décision et engagement de l’entreprise' },
  ],
  programLinks: [
    {
      prefix: 'Pour les bases ChatGPT et Claude, voir la',
      href: LINKS.formationIaBtpNiveau1BatimentTp,
      label: 'formation IA BTP niveau débutant (4 h)',
    },
    {
      prefix: 'Pour les assistants conversationnels, voir la',
      href: LINKS.formationAssistantsIaPersonnalisesBtp,
      label: 'formation assistants IA personnalisés',
    },
  ],
  finalCta: {
    title: 'Prêt à automatiser une première tâche métier ?',
    description:
      'Demandez le programme ou un devis pour une session intra — Île-de-France ou métropoles sur demande (Bordeaux, Lyon, Nantes, Rennes).',
    primaryLabel: 'Prenez RDV',
    primaryHref: LINKS.prendreRdv,
    secondaryLabel: 'Demander un devis',
    secondaryHref: LINKS.contact,
  },
};

const NIV_14: CatalogueFormationPageContent = {
  programmeRef: 'NIV-14',
  parcoursKind: 'usages-ia-btp',
  levelBadgeLabel: 'Niveau 3 · Approfondi',
  heroPublicLine:
    `Présentiel en sessions collectives et en intra-entreprise — ${SITE_FORMATION_MODALITE_ENCART}.`,
  heroFacts: [
    '14 h sur 2 jours',
    'Dont 10 h de pratique',
    'Make',
    'Validation humaine avant envoi',
  ],
  practiceShare: '71 %',
  formatLabel: 'Présentiel',
  locationLabel: SITE_FORMATION_LOCATION_LABEL,
  quickFactsLevel: formationNiveauOfficielLabel(3),
  pedagogicalNote:
    'L’IA et Make préparent les contenus et enchaînent les étapes — vous validez chaque envoi ou mise à jour.',
  painPointsTitle: 'Quelle tâche répétitive voulez-vous automatiser ?',
  painPoints: [
    {
      title: 'Relances',
      texte: 'Enchaîner statut devis, brouillon et validation avant envoi.',
    },
    {
      title: 'Suivi chantier',
      texte: 'Relier CR, tableau d’actions et alertes sans perdre la relecture.',
    },
    {
      title: 'Make + IA',
      texte: 'Intégrer une étape IA dans un scénario reliant au moins deux outils.',
    },
    {
      title: 'Fiabilité',
      texte: 'Tester cinq situations et documenter la reprise en cas d’erreur.',
    },
  ],
  objectivesTitle: 'Après la formation, vous saurez',
  outcomes: [...getFormationByCode('NIV-14')!.objectifs],
  outcomesDescription:
    'Relier vos outils, intégrer une étape IA et fiabiliser un scénario sur un cas métier BTP.',
  deliverables: [...AUTOMATISER_TACHES_IA_DELIVERABLES],
  deliverablesTitle: 'Ce que vous repartez avec',
  deliverablesIntro: AUTOMATISER_TACHES_RESULTAT_HERO,
  publicPrerequisites: [
    {
      title: 'Prérequis',
      items: [requireProgrammeOfc('NIV-14').prerequis],
    },
  ],
  programIntro:
    '14 h sur 2 jours · 8 modules · Make — relances de devis, suivi des actions de chantier ou traitement des demandes d’intervention.',
  programModules: programmeModulesFromOfc('NIV-14'),
  programmeHeading: 'Le programme de la formation (14 h)',
  pdfHref: LINKS.pdfProgrammeAutomatiserTachesIaBtp,
  iaLimits: [
    { iaAide: 'Enchaîner des étapes entre outils sur un déclencheur', validation: 'Périmètre, données et autorisations' },
    { iaAide: 'Extraire des champs ou générer des brouillons', validation: 'Relire le contenu avant envoi' },
    { iaAide: 'Créer des lignes dans un tableau de suivi', validation: 'Vérifier site, lot, dates et responsable' },
    { iaAide: 'Configurer des alertes en cas d’erreur', validation: 'Tester et définir qui intervient' },
  ],
  programLinks: [
    {
      prefix: 'Pour une montée en charge sur plusieurs agents, voir',
      href: LINKS.formationAgentsIaAutonomesBtp,
      label: 'Construire ses agents IA pour le BTP',
    },
    {
      prefix: 'Pour les bases IA,',
      href: LINKS.formationIaBtpNiveau1BatimentTp,
      label: 'formation niveau débutant (4 h)',
    },
  ],
  finalCta: {
    title: 'Quel processus voulez-vous automatiser ?',
    description:
      'Indiquez le cas d’usage, les outils de votre équipe et le nombre de participants — réponse sous 48 h ouvrées.',
    primaryLabel: 'Prenez RDV',
    primaryHref: LINKS.prendreRdv,
    secondaryLabel: 'Demander un devis',
    secondaryHref: LINKS.contact,
  },
};

const NIV_09: CatalogueFormationPageContent = {
  programmeRef: 'NIV-09',
  parcoursKind: 'usages-ia-btp',
  levelBadgeLabel: `Niveau 2 · Avancé · ${formationDureeAfficheeParNiveau(2)} · Présentiel`,
  heroPublicLine: undefined,
  heroFacts: [
    libelleDureeFormation(getFormationByCode('NIV-09')!),
    'Environ 70 % de pratique',
    `Jusqu'à ${getFormationByCode('NIV-09')!.effectifMax} participants`,
    SITE_INTER_LIEU_PREFIX,
  ],
  practiceShare: '70 %',
  formatLabel: 'Présentiel',
  locationLabel: SITE_FORMATION_LOCATION_LABEL,
  quickFactsLevel: formationNiveauOfficielLabel(2),
  pedagogicalNote: 'L’IA prépare et structure. Le professionnel contrôle et valide avant tout envoi.',
  painPointsTitle: 'Vous voulez industrialiser ChatGPT et Claude dans l’équipe ?',
  painPoints: [
    {
      title: 'Assistants métier',
      texte: 'Configurer un assistant sur vos devis, CR ou courriers, avec protocole de relecture.',
    },
    {
      title: 'Skills réutilisables',
      texte: 'Créer ou adapter un skill pour une tâche récurrente et documenter son usage.',
    },
    {
      title: 'Confidentialité',
      texte: 'Anonymiser les pièces et cadrer ce qui peut être confié à l’IA en entreprise.',
    },
    {
      title: 'Déploiement',
      texte: 'Prioriser les usages et préparer un plan d’action réaliste sur 30 jours.',
    },
  ],
  outcomes: [...getFormationByCode('NIV-09')!.objectifs],
  outcomesDescription:
    'À l’issue de la journée, vous savez concevoir, tester et préparer le déploiement d’assistants IA sur ChatGPT et Claude — sans développer d’application.',
  deliverables: [...ASSISTANTS_IA_LIVRABLES],
  deliverablesTitle: 'Ce que vous repartez avec',
  publicPrerequisites: [
    {
      title: 'Prérequis',
      items: [requireProgrammeOfc('NIV-09').prerequis],
    },
  ],
  programIntro: ASSISTANTS_IA_PROPOSITION_VALEUR,
  programmeMethodsBullets: [...ASSISTANTS_IA_PEDAGOGIE],
  programmeHeading: 'Le programme de la formation (7 h)',
  programModules: programmeModulesFromOfc('NIV-09'),
  pdfHref: LINKS.pdfProgrammeAssistantsIaPersonnalisesBtp,
  interExtraBullets: [
    SITE_INTER_LIEU,
    `${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV09_HT)}, sous réserve de validation fiscale (${MENTIONS_TVA_REGIMES_COURT})`,
  ],
  intraExtraBullets: [
    'Intra-entreprise : dans vos locaux en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux',
    `${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV09_HT)}, même grille qu’en session collective (${MENTIONS_TVA_REGIMES_COURT})`,
  ],
  iaLimits: [
    { iaAide: 'Rédiger brouillons (devis, CR, courriers, synthèses DCE)', validation: 'Relire et valider avant envoi client ou marché' },
    { iaAide: 'Structurer consignes, skills et projets', validation: 'Contrôler confidentialité et périmètre des documents déposés' },
    { iaAide: 'Proposer des formulations et mises en forme', validation: 'Adapter au contexte chantier et à la charte entreprise' },
    { iaAide: 'Partager assistants et skills en équipe', validation: 'Désigner un référent et tracer les mises à jour' },
  ],
  programLinks: [
    {
      prefix: 'Pour les bases IA, voir la',
      href: LINKS.formationIaBtpNiveau1BatimentTp,
      label: 'formation IA BTP niveau 1',
    },
    {
      prefix: 'Pour industrialiser Claude en entreprise, voir la',
      href: LINKS.formationMaitriserClaudeAiBtp,
      label: 'formation Maîtriser Claude AI pour le BTP',
    },
  ],
  instructorTitle: 'Laure Olivié — formatrice IA spécialisée BTP',
  instructorBody:
    `${siteExperienceBtpLong()}, ancienne dirigeante d’ALIA BTP (travaux publics). Formatrice certifiée Qualiopi, instructrice LinkedIn Learning. Elle conçoit et anime cette session en présentiel (sessions collectives à Paris 12e, intra en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux).`,
  hideHeroEnBref: true,
  finalCta: {
    ...DEFAULT_FINAL_CTA,
    title: 'Construisons votre assistant sur mesure',
    description:
      `${SITE_INTER_LIEU} ou format intra en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux. Prise en charge OPCO possible selon éligibilité — places limitées à 12 participants.`,
    secondaryLabel: 'Télécharger le programme',
    secondaryHref: LINKS.pdfProgrammeAssistantsIaPersonnalisesBtp,
    note: undefined,
  },
};

const NIV_11: CatalogueFormationPageContent = {
  programmeRef: 'NIV-11',
  parcoursKind: 'usages-ia-btp',
  levelBadgeLabel: 'Niveau 2 · Perfectionnement',
  heroPublicLine:
    'AMO, conduite d’opération, programmation et maîtrise d’ouvrage déléguée — ingénieurs, chefs de projet et chargés d’opération.',
  heroFacts: [
    `${formationDureeAfficheeParNiveau(2)} (1 journée)`,
    '70 % de pratique',
    '5 modules AMO opérationnels',
    `${SITE_INTER_LIEU_COURT} ou intra en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux`,
  ],
  quickFactsLevel: 'Niveau 2',
  practiceShare: '70 %',
  formatLabel: 'Présentiel',
  locationLabel: SITE_FORMATION_LOCATION_LABEL,
  pedagogicalNote: 'L’IA prépare et structure. Le professionnel contrôle et valide.',
  objectivesTitle: 'À l’issue de la formation, les participants seront capables de :',
  painPointsTitle: 'L’AMO croule sous les pièces à relire ?',
  painPoints: [
    {
      title: 'Consultations',
      texte: 'Programme, RC, CCTP, CCAP et DPGF à relire et croiser avant le lancement.',
    },
    {
      title: 'Analyse des offres',
      texte: 'Mémoires techniques et offres de prix à comparer, rapport d’analyse à justifier.',
    },
    {
      title: 'Pilotage des intervenants',
      texte: 'Livrables MOE, avis du contrôleur technique, observations du CSPS à suivre.',
    },
    {
      title: 'Reporting MOA',
      texte: 'CR de comité de pilotage, tableau de bord et notes d’alerte à produire vite.',
    },
  ],
  outcomes: [...getFormationByCode('NIV-11')!.objectifs],
  outcomesDescription:
    'Consultations, analyse des offres et pilotage des intervenants pour l’AMO — ChatGPT et Claude, validation humaine.',
  practicalCase: {
    title: 'Comment se déroule la formation ?',
    paragraphs: [
      'Ateliers sur vos consultations et dossiers d’opération — anonymisés si besoin. Chaque participant construit un assistant « Consultations » puis un assistant « Pilotage », enrichis d’un Skill par cas d’usage.',
    ],
    steps: [
      'Vous apportez une consultation ou une opération fil rouge.',
      'Vous construisez vos assistants module par module.',
      'Vous repartez avec un plan d’action à 30 jours.',
    ],
  },
  deliverablesTitle: 'Ce que vous emportez',
  deliverables: [
    'Modèle de charte IA + check-list « avant d’envoyer un document à l’IA »',
    'Mémo « ChatGPT ou Claude pour l’AMO » + modèle de prompt CRAFT',
    'Assistant « Consultations » + grille d’analyse et trame de rapport d’analyse des offres',
    'Assistant « Pilotage » + gabarit de CR de pilotage et note d’alerte MOA',
    'Base de Skills AMO + accès 1 an à l’espace apprenant',
    'Certificat de réalisation',
  ],
  publicPrerequisites: [
    {
      title: 'Prérequis',
      items: [requireProgrammeOfc('NIV-11').prerequis],
    },
  ],
  iaLimits: [
    { iaAide: 'Relire et croiser les pièces d’une consultation', validation: 'Vérifier chaque incohérence sur les pièces sources' },
    { iaAide: 'Pré-rédiger le rapport d’analyse des offres', validation: 'Noter, classer et proposer — décision du maître d’ouvrage' },
    { iaAide: 'Synthétiser avis CT et observations CSPS', validation: 'Contrôler les références et les suites à donner' },
    { iaAide: 'Rédiger CR de pilotage et notes d’alerte', validation: 'Relire et valider avant diffusion' },
  ],
  intraExtraBullets: [
    `${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV02_HT)} — exonération de TVA, art. 261-4-4°-a du CGI`,
    'Journée dans vos locaux en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux, sur vos consultations',
  ],
  interExtraBullets: [
    `${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV02_HT)}, sous réserve d’une session collective ouverte`,
  ],
  hideHeroEnBref: true,
  programmeHeading: 'Le programme de la formation (7 h)',
  programIntro: '7 h · 70 % pratique · ateliers sur vos consultations et opérations (anonymisées si besoin).',
  programModules: programmeModulesFromOfc('NIV-11'),
  pdfHref: LINKS.pdfProgrammeIaAssistanceMaitriseOuvrage,
  programLinks: [
    {
      prefix: 'Côté maîtrise d’œuvre, voir la',
      href: LINKS.formationIaMaitriseOeuvre,
      label: 'formation IA et maîtrise d’œuvre',
    },
  ],
  finalCta: {
    ...DEFAULT_FINAL_CTA,
    title: 'Vous souhaitez former votre équipe AMO à l’IA ?',
    description:
      'Demandez un devis pour une session intra sur vos consultations — réponse sous 48 h ouvrées.',
  },
};

const NIV_12: CatalogueFormationPageContent = {
  programmeRef: 'NIV-12',
  parcoursKind: 'usages-ia-btp',
  levelBadgeLabel: 'Niveau 2 · Perfectionnement',
  heroPublicLine:
    'Maîtres d’œuvre de conception et d’exécution, architectes, économistes, BET et OPC.',
  heroFacts: [
    '4 heures',
    '70 % de pratique',
    '7 séquences sur vos dossiers',
    'Intra en Île-de-France',
  ],
  quickFactsLevel: formationNiveauOfficielLabel(2),
  practiceShare: '70 %',
  formatLabel: 'Présentiel',
  locationLabel: SITE_FORMATION_LOCATION_LABEL,
  pedagogicalNote: 'L’IA prépare et structure. Le professionnel contrôle et valide.',
  painPointsTitle: 'Votre cabinet passe trop de temps sur les pièces écrites ?',
  painPoints: [
    { title: 'CCTP et descriptifs', texte: 'Rédaction répétitive à partir des mêmes CCTP types et contrats cadres.' },
    { title: 'DPGF et offres', texte: 'Métrés, DPGF et comparatifs d’offres à reprendre à chaque consultation.' },
    { title: 'CR et rapports', texte: 'Notes de chantier, dictées et photos à transformer en CR propres.' },
    { title: 'Plannings et emails', texte: 'Phasages courts et réponses récurrentes aux entreprises et au client.' },
  ],
  outcomes: [
    'Organiser un projet IA par client ou par opération, en protégeant les données du cabinet',
    'Rédiger CCTP, descriptif et notice de sécurité incendie à partir de vos références',
    'Produire métré, DPGF et comparatif des offres, et constituer une base de prix',
    'Produire CR de chantier et rapport photo à partir de notes ou d’une dictée',
    'Construire un planning court et une bibliothèque de réponses aux emails récurrents',
  ],
  outcomesDescription:
    'CCTP, DPGF, CR et plannings pour la maîtrise d’œuvre — ChatGPT ou Claude, quantités et prix contrôlés par le maître d’œuvre.',
  practicalCase: {
    title: 'Comment se déroule la formation ?',
    paragraphs: [
      'Ateliers sur les documents réels du cabinet (CCTP types, plans, DPGF, CR, notes de chantier) — anonymisés si besoin. Chaque séquence produit un livrable réutilisable dès le lendemain.',
    ],
    steps: [
      'Vous apportez vos pièces types et un dossier en cours.',
      'Vous produisez un livrable par séquence.',
      'Vous repartez avec un plan d’action à 30 jours.',
    ],
  },
  deliverables: [
    'Règles d’usage de l’IA du cabinet',
    'Projet IA client / opération prêt à l’emploi',
    'Trame de CCTP + descriptif de travaux',
    'DPGF, tableau comparatif des offres et base de prix',
    'Gabarit de CR + rapport photo, planning type Excel, bibliothèque de réponses',
    'Certificat de réalisation',
  ],
  publicPrerequisites: [
    {
      title: 'Prérequis pédagogiques',
      items: ['Aisance avec les outils numériques — aucun prérequis IA'],
    },
    {
      title: 'Prérequis techniques',
      items: [
        'Abonnement ChatGPT Plus ou Claude Pro (ou offre Team) actif sur chaque poste — non inclus',
        'CCTP types, plans, DPGF, CR et notes de chantier réels (anonymisés)',
      ],
    },
  ],
  iaLimits: [
    { iaAide: 'Rédiger une trame de CCTP ou de descriptif', validation: 'Vérifier les références normatives et réglementaires sur les textes' },
    { iaAide: 'Produire un métré et un DPGF depuis les plans', validation: 'Contrôler quantités et prix avant tout usage' },
    { iaAide: 'Comparer les DPGF chiffrés des entreprises', validation: 'Vérifier écarts et oublis sur les offres d’origine' },
    { iaAide: 'Mettre en forme CR, plannings et emails', validation: 'Relire et valider avant diffusion' },
  ],
  intraExtraBullets: [
    `${libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV02_HT)} — exonération de TVA, art. 261-4-4°-a du CGI`,
    'Demi-journée dans vos locaux en Île-de-France, sur les dossiers du cabinet',
  ],
  interExtraBullets: ['Session collective sur demande — contactez-nous pour connaître les prochaines dates'],
  priceLabelOverride: {
    inter: 'Session collective sur demande',
    intra: libelleTarifParticipantCatalogue(TARIF_PARTICIPANT_NIV02_HT),
  },
  programIntro: '4 h · 70 % pratique · ateliers sur les dossiers du cabinet (anonymisés si besoin).',
  programModules: mapProgrammeBlocsToCatalogueModules(NIV12_PROGRAMME_BLOCS),
  pdfHref: LINKS.pdfProgrammeIaMaitriseOeuvreCctpDpgf,
  programLinks: [
    {
      prefix: 'Pour l’exécution (DCE, OS, réserves et réception), voir la',
      href: LINKS.formationIaMaitriseOeuvre,
      label: 'formation IA et maîtrise d’œuvre (4 h)',
    },
    {
      prefix: 'Côté maîtrise d’ouvrage, voir la',
      href: LINKS.formationIaAssistanceMaitriseOuvrage,
      label: 'formation IA et assistance à maîtrise d’ouvrage',
    },
  ],
  finalCta: {
    ...DEFAULT_FINAL_CTA,
    title: 'Vous souhaitez former votre cabinet de maîtrise d’œuvre à l’IA ?',
    description:
      'Demandez un devis pour une session intra sur vos dossiers — réponse sous 48 h ouvrées.',
  },
};

const BY_REF: Partial<Record<FormationCatalogueCode, CatalogueFormationPageContent>> = {
  'NIV-01': NIV_01,
  'NIV-02': NIV_02,
  'NIV-03': NIV_03,
  'NIV-04': NIV_04,
  'NIV-05': NIV_05,
  'NIV-11': NIV_11,
  'NIV-12': NIV_12,
  'NIV-09': NIV_09,
  'NIV-10': NIV_10,
  'NIV-13': NIV_13,
  'NIV-14': NIV_14,
};

export function getCatalogueFormationPageContent(
  ref: FormationCatalogueCode,
): CatalogueFormationPageContent {
  const content = BY_REF[ref];
  if (!content) {
    throw new Error(`Contenu fiche catalogue manquant pour ${ref} — étendre catalogue-formation-page-content.ts`);
  }
  if (!content.programLinks?.length) return content;
  return {
    ...content,
    programLinks: filterLinksWhenParcoursMetiersHidden([...content.programLinks]),
  };
}

export function hasCatalogueFormationPageTemplate(ref: FormationCatalogueCode): boolean {
  return ref in BY_REF;
}
