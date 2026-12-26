import { SEO_GEO_REGION } from '@/lib/seo-geo-keywords';

/** Durée Maîtriser Claude AI (Claude) — littéral pour éviter d’importer `data/formations` dans le chrome client. */
const DUREE_NIV04_CLAUDE = '7 h';

/** Logo horizontal (header, footer, schema Organization) — WebP uniquement. */
/** Alt unique — voir `SITE_LOGO_ALT` (identique header / footer). */
export const SITE_LOGO_ALT =
  'Laure Olivié — formation IA pour le BTP, organisme certifié Qualiopi';

export const SITE_BRAND_LOGO = {
  src: '/images/logo-laure-olivie-formation-ia-btp.webp',
  alt: SITE_LOGO_ALT,
  width: 1024,
  height: 341,
} as const;

/** Classe d’affichage du logo horizontal (ratio ~3:1). */
export const SITE_BRAND_LOGO_IMAGE_CLASS =
  'h-9 w-auto max-w-[11rem] object-contain object-left sm:h-10 sm:max-w-[13rem]' as const;

/** Logo horizontal — fond sombre (footer #101936), tagline FORMATION IA • BTP incluse. */
export const SITE_BRAND_LOGO_FOOTER = {
  src: '/images/logo-laure-olivie-formation-ia-btp-footer-transparent.png',
  alt: SITE_LOGO_ALT,
  width: 888,
  height: 185,
} as const;

export const SITE_BRAND_LOGO_FOOTER_IMAGE_CLASS =
  'h-14 w-auto max-w-[17rem] object-contain object-left sm:h-16 sm:max-w-[20rem] md:max-w-[22rem]' as const;

/** Portrait header / schéma Person — distinct du logo de marque et des favicons. */
export const SITE_HEADER_LOGO_SRC = '/images/laure-avatar-bleu.webp' as const;

/** Monogramme LO (carré) — source des favicons / PWA (`scripts/generate-site-brand-icons.mjs`). */
export const SITE_FAVICON_MARK_SRC = '/images/logo-laure-olivie-mark-square.png' as const;

/**
 * Query de cache-bust pour favicons / PWA dérivés de `SITE_FAVICON_MARK_SRC`.
 * À incrémenter quand on régénère `app/favicon.ico`, `public/icon-*.png`, etc.
 */
export const SITE_FAVICON_CACHE_BUST = '20261029-lo-mark' as const;

export const SITE_LOGO_TITLE = "Retour à l'accueil — laureolivie.fr" as const;

export const PHOTOS = {
  // Photo profil rond fond bleu (LinkedIn / Graz)
  profileBlue: {
    src: '/images/laure-olivie-portrait-rond-fond-bleu-formation-ia-btp.webp',
    alt: "Laure Olivié, portrait rond sur fond bleu — formatrice en intelligence artificielle pour le BTP",
    width: 364,
    height: 404,
  },

  /** Logo horizontal — chrome site (header, footer) */
  siteBrandLogo: SITE_BRAND_LOGO,

  /** Logo footer — version fond bleu marine (sans filtre CSS) */
  siteBrandLogoFooter: SITE_BRAND_LOGO_FOOTER,

  /** Avatar site — portrait circulaire IA & BTP (auteur articles, schéma Person) */
  siteAvatar: {
    src: SITE_HEADER_LOGO_SRC,
    alt: SITE_LOGO_ALT,
    width: 1024,
    height: 1024,
  },

  /** Logo Qualiopi Certifopac — bloc officiel AFC (mention + République française intégrées) */
  qualiopiLogoOfficiel: {
    src: '/images/logo-qualiopi-certifopac-actions-formation.png',
    alt: 'Logo Qualiopi — certification qualité des prestataires d\'actions de formation',
    width: 1536,
    height: 802,
  },

  // Photo legacy — bloc auteur précédent ; le composant `@/components/AuthorBio` utilise `siteAvatar`.
  linkedinGraz: {
    src: '/images/laure-olivie-linkedin-graz.png',
    alt: "Laure Olivié, portrait professionnel — autrice d'articles sur l'IA appliquée au bâtiment",
    width: 682,
    height: 1024,
  },
  
  // Photo avec panneau LinkedIn (portrait)
  linkedinPanel: {
    src: '/images/laure-olivie-linkedin-learning-panneau.png',
    alt: "Laure Olivié devant un panneau LinkedIn Learning — instructrice formations IA pour le BTP",
    width: 770,
    height: 1024,
  },
  
  // Photo LinkedIn Learning portrait
  linkedinPortrait: {
    src: '/images/laure-olivie-linkedin-learning-portrait.png',
    alt: "Portrait Laure Olivié, formatrice en intelligence artificielle pour entreprises du bâtiment",
    width: 770,
    height: 1024,
  },
  
  // Photo studio fond clair (portrait)
  studioLight: {
    src: '/images/laure-olivie-studio-fond-clair.png',
    alt: "Laure Olivié en studio fond clair — session sur l'automatisation administrative en BTP",
    width: 912,
    height: 1024,
  },
  
  // Photo studio fond sombre
  studioDark: {
    src: '/images/laure-olivie-studio-fond-sombre.png',
    alt: "Laure Olivié en studio fond sombre — instructrice LinkedIn Learning IA et ChatGPT",
    width: 1024,
    height: 682,
  },
  
  // Photo formation en entreprise
  formationEntreprise: {
    src: '/images/formation-ia-intra-entreprise-batiment.webp',
    alt: 'Atelier en entreprise du bâtiment — participants autour de table avec plans, casque et support Laure Olivié',
    width: 1024,
    height: 571,
  },

  /** Page à propos — parcours terrain BTP (dirigeante / conduite de travaux) */
  parcoursChantierFondations: {
    src: '/images/laure-parcours-btp-chantier-fondations.png',
    alt: "Laure Olivié en gilet sur chantier, contrôle maçonnerie et fondations",
    width: 682,
    height: 1024,
  },
  parcoursChantierPlans: {
    src: '/images/laure-parcours-btp-chantier-plans.png',
    alt: "Laure Olivié sur chantier avec plans techniques, coordination d'équipes BTP",
    width: 1024,
    height: 682,
  },

  /** À propos — Rencontres FFB (atelier IA bâtiment) */
  rencontresArtisansIaFfbBtp: {
    src: '/images/rencontres-artisans-ia-ffb-btp.jpg',
    alt: "Atelier FFB en salle : participants aux ordinateurs, formatrice auprès d'un stagiaire",
    width: 1024,
    height: 682,
  },

  /** Étude de cas FFB & CSFE — « Les Rencontres FFB », atelier IA en salle */
  etudeCasFfbRencontresAtelier2026: {
    src: '/images/rencontres-artisans-ia-ffb-atelier.jpg',
    alt: "Rencontres FFB : atelier IA en salle, stagiaires sur ordinateur avec la formatrice",
    width: 1024,
    height: 764,
  },

  /** Étude de cas FFB & CSFE — vignette navigation FFB (logo sur mur végétal) */
  etudeCasFfbLogoMurAccueil2026: {
    src: '/images/ffb-logo-moss-mur.png',
    alt: "Logo FFB sur mur de mousse verte dans un hall d'accueil",
    width: 771,
    height: 1024,
  },

  /** Étude de cas FFB & CSFE — vignette navigation CSFE (signalétique) */
  etudeCasCsfeSignaletique2026: {
    src: '/images/csfe-signaletique.png',
    alt: "Panneau d'orientation CSFE — professionnels de l'étanchéité, flèche à gauche",
    width: 771,
    height: 1024,
  },

  /** Accueil — bloc étude de cas FFB & étanchéité */
  accueilEtudeCasFfbLaureIntervention: {
    src: '/images/formation-ia-btp-ffb-salle.webp',
    alt: "Laure Olivié forme des pros du bâtiment à l'IA, écran de projection en salle",
    title: 'Étude de cas FFB et filière étanchéité — retour d\'expérience formation IA BTP',
    width: 1024,
    height: 682,
  },

  /** Hub `/etudes-de-cas` — carte formation IA BTP (session présentiel) */
  etudesCasHubFormationIaBtp2026: {
    src: '/images/etudes-cas-formation-ia-btp-salle.webp',
    alt: 'Session formation IA BTP en présentiel — pros du bâtiment sur ordinateurs',
    title: 'Étude de cas formation IA BTP — sessions FFB et filière étanchéité',
    width: 1152,
    height: 864,
  },

  /** Hub `/etudes-de-cas` — carte compte rendu vocal de chantier */
  etudesCasHubCompteRenduVocal2026: {
    src: '/images/etudes-cas-compte-rendu-vocal-chantier.webp',
    alt: 'Conducteur de travaux dicte un compte rendu vocal sur chantier — formation IA BTP',
    title: 'Étude de cas — compte rendu de chantier avec l\'IA',
    width: 1152,
    height: 864,
  },

  // Bannière LinkedIn Learning - Recrutement
  bannerRecrutement: {
    src: '/images/linkedin-learning-recrutement-btp.png',
    alt: "Bannière LinkedIn Learning — IA et recrutement pour PME du BTP avec Laure Olivié",
    width: 1024,
    height: 747,
  },
  
  // Bannière LinkedIn Learning - Difficulté recrutement
  bannerRecrutementDifficile: {
    src: '/images/linkedin-learning-recrutement-difficile.png',
    alt: "Bannière LinkedIn Learning — recrutement difficile et IA pour entreprises du bâtiment",
    width: 1024,
    height: 682,
  },
  
  // Bannière LinkedIn Learning - Solutions concrètes
  bannerSolutionsConcretres: {
    src: '/images/linkedin-learning-solutions-concretes.png',
    alt: "Bannière LinkedIn Learning — solutions concrètes IA pour cas pratiques chantier BTP",
    width: 1024,
    height: 682,
  },
  
  // Ouvrier avec plan
  ouvrierPlan: {
    src: '/images/formation-ia-conducteur-travaux-plans.webp',
    alt: "Professionnel BTP consulte des plans de chantier sur table — gestion documentaire chantier",
    width: 1024,
    height: 682,
  },
  
  // Architecte concentration (portrait)
  architecteConcentration: {
    src: '/images/formation-ia-analyse-plans-btp.webp',
    alt: "Professionnel du bâtiment concentré sur des plans techniques — analyse DCE et chiffrage assistés par IA",
    width: 764,
    height: 1024,
  },
  
  // Ouvrier chantier confiant (carré)
  ouvrierConfiant: {
    src: '/images/ouvrier-chantier-confiant.png',
    alt: "Ouvrier qualifié sur chantier — illustration productivité administrative bâtiment",
    width: 1024,
    height: 1024,
  },

  /** Intervention — carte experte IA & BTP (studio) */
  interventionClaude: {
    src: '/images/laure-intervention-claude-experte-ia-btp.png',
    alt: "Laure Olivié, formatrice experte IA appliquée au BTP et travaux publics, portrait studio",
    width: 552,
    height: 614,
  },

  /** Page pilier /claude-ai-btp — affiche promotionnelle circulaire */
  claudeBtpGuideHero2026: {
    src: '/images/claude-ai-btp-hero.png',
    alt: "Affiche circulaire « Maîtriser Claude AI dans le BTP » — présentation par Laure Olivié",
    width: 1024,
    height: 1024,
  },

  /** Portrait pro avec bandeau « Formatrice IA spécialisée BTP » */
  formatriceLowerThird: {
    src: '/images/laure-formatrice-ia-btp-lower-third.png',
    alt: "Laure Olivié en intervention pédagogique, bandeau « formatrice IA spécialisée BTP »",
    width: 1024,
    height: 790,
  },

  /** Cours LinkedIn Learning — extrait vidéo (recrutement PME & TPE) */
  coursRecrutementVideo1: {
    src: '/images/laure-cours-ia-artisans-tpe-video-1.png',
    alt: "Extrait LinkedIn Learning recrutement PME et TPE du BTP, animé par Laure Olivié",
    width: 1024,
    height: 670,
  },

  coursRecrutementVideo2: {
    src: '/images/laure-cours-ia-artisans-tpe-video-2.png',
    alt: "Laure Olivié présente des cas d'usage IA pour le recrutement BTP sur LinkedIn Learning",
    width: 1024,
    height: 593,
  },

  /** Lecteur vidéo — cours recrutement BTP */
  linkedinPlayerRecrutement: {
    src: '/images/laure-linkedin-learning-recrutement-player.png',
    alt: "Lecteur vidéo LinkedIn Learning — cours IA et recrutement BTP avec Laure Olivié",
    width: 1024,
    height: 714,
  },

  /** Interface cours — sommaire des leçons */
  linkedinSommaireCours: {
    src: '/images/laure-linkedin-learning-sommaire-cours.png',
    alt: "Sommaire LinkedIn Learning — leçons IA pour PME et TPE du BTP par Laure Olivié",
    width: 1024,
    height: 621,
  },

  /** Leçon « Fidéliser dès le premier jour » */
  linkedinLeconFideliser: {
    src: '/images/laure-linkedin-learning-lecon-fideliser.png',
    alt: "Leçon LinkedIn Learning « Fidéliser dès le premier jour » — IA et RH BTP",
    width: 1024,
    height: 718,
  },

  /** Portrait principal 2026 — contact, ProfilePhoto, blog (carte laureolivie.fr) */
  portraitPro2026: {
    src: '/images/laure-olivie-portrait-bleu-circulaire.webp',
    alt: "Portrait circulaire Laure Olivié sur fond bleu, avec icônes grue et bâtiment",
    title: 'Laure Olivié — formatrice IA spécialisée BTP, Qualiopi, Île-de-France',
    width: 1024,
    height: 1024,
  },

  /** Hero page À propos — portrait circulaire IA & BTP (crane, ampoule, bâtiment) */
  aProposHero2026: {
    src: '/images/laure-olivie-a-propos-hero.jpg',
    alt: "Laure Olivié, formatrice IA BTP — portrait page à propos, fond bleu OFC",
    title: 'Laure Olivié — formatrice IA spécialisée BTP, Qualiopi, Île-de-France',
    description:
      "Portrait Laure Olivié sur fond bleu OFC : formatrice intelligence artificielle et ChatGPT pour TPE, PME et professionnels du BTP — symboles chantier et innovation.",
    width: 1024,
    height: 1024,
  },

  /** Page À propos — chantier, tablette et plans (section expertise métier). */
  aProposExperienceChantier: {
    src: '/images/a-propos/experience-chantier-tablette.webp',
    alt: 'Professionnelle du BTP sur chantier, casque et gilet, plan technique sur tablette',
    width: 406,
    height: 162,
  },

  /** Page À propos — session de formation IA en petit groupe. */
  aProposFormationGroupe: {
    src: '/images/a-propos/formation-ia-btp-groupe.webp',
    alt: 'Session formation IA BTP en présentiel, équipe autour d’un ordinateur portable',
    width: 414,
    height: 185,
  },

  /** Page À propos — bandeau chantier (CTA fin de page). */
  aProposChantierBandeau: {
    src: '/images/a-propos/chantier-bandeau-rdv.webp',
    alt: 'Chantier BTP avec grue et immeuble en construction sous un ciel bleu',
    width: 265,
    height: 74,
  },

  /** Hero page /formateurs — visuel BTP (découpe diagonale transparente). */
  formateursPageHero: {
    src: '/images/header-formateurs-btp.webp',
    alt: 'Plan de chantier, casque de sécurité et ordinateur portable sur un bureau BTP',
    width: 739,
    height: 436,
  },

  /** Hub /formateurs — Laure (même cadrage 7:9 que les autres intervenants, fond gris appliqué en CSS). */
  formateurLaureOlivieHub: {
    src: '/images/laure-olivie-linkedin-graz.png',
    alt: 'Laure Olivié, formatrice en intelligence artificielle appliquée au BTP',
    width: 682,
    height: 1024,
    objectPosition: '50% 18%',
  },
  /** Portraits intervenants catalogue — page /formateurs (visuels fournis, usage interne OFC). */
  formateurMarcDelcourt: {
    src: '/images/formateurs/marc-delcourt.jpg',
    alt: 'Marc D., formateur direction et gestion PME BTP',
    width: 796,
    height: 1024,
    objectPosition: '50% 18%',
  },
  formateurManuelGomez: {
    src: '/images/formateurs/manuel-gomez.jpg',
    alt: 'Manuel G., formateur en intelligence artificielle appliquée au BTP',
    width: 796,
    height: 1024,
    /** Portrait source très serré — recadrage + réduction dans le cadre. */
    objectPosition: '50% 38%',
    objectScale: 0.78,
  },
  formateurChristopheDelgery: {
    src: '/images/formateurs/christophe-delgery.jpg',
    alt: 'Christophe D., formateur IA BTP et automatisation',
    width: 767,
    height: 1024,
    objectPosition: '50% 18%',
  },
  formateurLouisNdam: {
    src: '/images/formateurs/louis-ndam.jpg',
    alt: 'Louis N., formateur IA et management de projet BTP',
    width: 319,
    height: 319,
    objectPosition: '50% 14%',
  },
  /** Visuels formations 2026 */
  formationIATP2026: {
    src: '/images/formation-ia-tp.png',
    alt: "Session formation IA appliquée aux travaux publics et chantiers",
    width: 1024,
    height: 768,
  },
  formationIAArtisans2026: {
    src: '/images/laure-olivie-formation-ia-batiment-salle.png',
    alt: "Laure Olivié animant « L'IA au service du bâtiment » — écran projeté, public BTP",
    width: 1024,
    height: 682,
  },
  formationIAAppelsOffres2026: {
    src: '/images/formation-ia-appels-offres.png',
    alt: "Session « Répondre aux appels d'offres avec l'IA » animée par Laure Olivié",
    width: 1024,
    height: 768,
  },
  formationIASensibilisation2026: {
    src: '/images/formation-ia-sensibilisation.png',
    alt: "Affiche sensibilisation IA — usages pratiques pour équipes du BTP",
    width: 866,
    height: 856,
  },
  formationIAClaude2026: {
    src: '/images/formation-ia-claude.png',
    alt: "Affiche formation — Claude AI et ChatGPT pour entreprises du bâtiment",
    width: 1024,
    height: 768,
  },
  formationIARH2026: {
    src: '/images/formation-ia-rh.png',
    alt: "Affiche formation — enjeux RH, recrutement et organisation en entreprise du BTP",
    width: 1024,
    height: 768,
  },

  /** Photos terrain / pédagogie 2026 (sessions réelles BTP) */
  btpFormationSalleIntervention2026: {
    src: '/images/btp-formation-salle-intervention.png',
    alt: "Intervenante devant un groupe de professionnels du bâtiment en salle de formation",
    width: 1024,
    height: 682,
  },
  btpFormationBureauConseil2026: {
    src: '/images/btp-formation-bureau-conseil.png',
    alt: "Échange professionnel en entreprise du bâtiment autour d'un conseil IA",
    width: 1024,
    height: 682,
  },

  /** Fiche formation IA architecture / Claude — présentation en petit groupe, salle */
  formationIABtpArchiClaudePresentielGroupe2026: {
    src: '/images/formation-ia-architecture-claude-presentiel-groupe.jpg',
    alt: "Formation Claude et IA en architecture : Laure Olivié anime un petit groupe en salle",
    width: 1024,
    height: 682,
  },
  btpFormationChantierPlans2026: {
    src: '/images/btp-formation-chantier-plans.png',
    alt: "Laure Olivié accompagne un participant au clavier, écran « Travail de l'IA »",
    width: 1024,
    height: 682,
  },
  btpFormationChantierEquipe2026: {
    src: '/images/btp-formation-chantier-equipe.png',
    alt: "Réunion de chantier avec professionnels et plans sur le terrain",
    width: 1024,
    height: 682,
  },
  btpFormationEcranIABTP2026: {
    src: '/images/btp-formation-ecran-ia-btp.png',
    alt: "Atelier IA BTP en salle : présentation sur écran avec schémas et plans techniques",
    width: 1024,
    height: 682,
  },

  /**
   * Visuel formation IA — assistants et prompts métier BTP (écran type « assistants personnalisés »).
   */
  formationSensibilisationAssistantsIaBtp2026: {
    src: '/images/formation-sensibilisation-assistants-ia-btp.png',
    alt: "Présentation « Création d'Assistants IA BTP » en salle devant un groupe",
    width: 1024,
    height: 682,
  },

  /** Catalogue formations — sessions réelles « Formation IA pour le BTP », salle et participants */
  formationIaBtpSalleInteractive2026: {
    src: '/images/formation-ia-btp-salle-interactive.jpg',
    alt: "Laure Olivié devant l'écran « Formation IA pour le BTP », participants aux ordinateurs",
    width: 1024,
    height: 682,
  },
  formationIaBtpSalleModerne2026: {
    src: '/images/formation-ia-btp-salle-moderne.jpg',
    alt: 'Session en salle lumineuse : intervenante et groupe de professionnels du bâtiment',
    width: 1024,
    height: 682,
  },

  btpFormationVisioChantier2026: {
    src: '/images/btp-formation-visio-chantier.png',
    alt: 'Échange entre bureau et terrain sur des cas concrets d\'entreprise du bâtiment',
    width: 1024,
    height: 682,
  },

  /**
   * Carte catalogue « IA au service du bâtiment » (BTP-01) — présentation en salle, écran « L'IA au service du bâtiment ».
   */
  formationIABtpVisioBureau2026: {
    src: '/images/carte-catalogue-ia-batiment-btp-01.png',
    alt: "Carte catalogue Les bases de l’IA au service du bâtiment, Laure Olivié en présentation",
    width: 1024,
    height: 682,
  },

  /** Page pilier /formation-ia-btp — visuel carte catalogue BTP-01 (réf., badge débutant, titre). */
  formationIaBtpPillarCarteCatalogue2026: {
    src: '/images/formation-ia-btp-carte-catalogue-btp-01.png',
    alt: "Carte catalogue débutant Les bases de l’IA — salle avec professionnels aux ordinateurs",
    width: 776,
    height: 602,
  },

  /** Open Graph / partages — page pilier formation IA pour les pros du BTP (portrait formatrice). */
  formationIaBtpOgPortrait2026: {
    src: '/images/formation-ia-btp-laure-olivie.jpg',
    alt: "Portrait professionnel Laure Olivié, formatrice IA pour le BTP certifiée Qualiopi",
    width: 682,
    height: 1024,
  },

  /** Landing formation IA appels d'offres BTP — présentiel, écran « L'IA dans le BTP », public BTP (casque, gilet). */
  formationIaAppelsOffresBtpHero2026: {
    src: '/images/formation-ia-appels-offres-btp-hero.jpg',
    alt: "Laure Olivié anime une session en salle : écran IA dans le BTP, public en gilet",
    width: 1024,
    height: 682,
  },

  /** Encart veille AO — analyse DCE + assistant IA (mémoire technique), bureau face chantier. */
  formationIaAppelsOffresDceBureau2026: {
    src: '/images/formations/ia-appels-offres-btp.webp',
    alt: 'Bureau BTP : DCE à l’écran et assistant IA pour préparer la réponse AO',
    width: 1024,
    height: 576,
  },

  /** Veille /appels-offres — hub (bureau + plans + veille marchés, UI FR). */
  veilleAoHubHero2026: {
    src: '/images/appels-offres/veille-ao-hub-hero-v2.webp',
    alt: "Bureau BTP en Île-de-France : plans, casque et veille des appels d'offres sur ordinateur",
    width: 1280,
    height: 720,
  },
  /** Veille /appels-offres — photo métier hero (équipe autour des plans). */
  veilleAoEquipePlans2026: {
    src: '/images/appels-offres/veille-ao-equipe-plans.webp',
    alt: "Équipe BTP autour d'un ordinateur et de plans de construction — veille et préparation des appels d'offres",
    width: 1024,
    height: 576,
  },
  /** Veille /appels-offres/travaux — chantier béton / grue. */
  veilleAoTravaux2026: {
    src: '/images/appels-offres/veille-ao-travaux-v2.webp',
    alt: "Chantier de construction en Île-de-France avec grue — appels d'offres travaux BTP",
    width: 1280,
    height: 720,
  },
  /** Veille /appels-offres/architecture-ingenierie — plans / bureau d'études. */
  veilleAoArchiInge2026: {
    src: '/images/appels-offres/veille-ao-architecture-ingenierie-v2.webp',
    alt: "Bureau d'études : plans, règles et maquette 3D — AO architecture et ingénierie",
    width: 1280,
    height: 720,
  },

  /** Page /ressources — affiche hero tutos PDF, guides et fiches pratiques IA BTP gratuits */
  ressourcesIaBtpHero2026: {
    src: '/images/ressources-gratuites-ia-btp-hero.png',
    alt: 'Ressources IA BTP : appels d’offres, DCE et tutos pour PME bâtiment en Île-de-France',
    title: 'Ressources IA BTP — appels d’offres, marchés et tutos gratuits, Laure Olivié',
    width: 1024,
    height: 1024,
  },

  /** Tuto skill Mémoire Technique BTP — visuel promotionnel page /ressources/tuto-memoire-technique */
  tutoMemoireTechniqueHero2026: {
    src: '/images/tuto-memoire-technique-hero.png',
    alt: 'Tuto : créer un skill Claude qui rédige les mémoires techniques BTP',
    width: 1024,
    height: 1024,
  },

  tutoDuerpHero2026: {
    src: '/images/tuto-duerp-hero.png',
    alt: 'Tuto : créer un skill Claude « DUERP » pour le BTP',
    width: 1024,
    height: 1024,
  },

  tutoPpspsHero2026: {
    src: '/images/ressources/miniatures/miniature-tuto-ppsps.jpg',
    alt: 'Créer un skill PPSPS — tuto offert PDF gratuit, formation IA pour le BTP',
    width: 1024,
    height: 1024,
  },

  tutoPvLeveeReservesHero2026: {
    src: '/images/tuto-pv-levee-reserves-hero.png',
    alt: 'Tuto : créer un skill Claude « PV de levée de réserves » pour le BTP',
    width: 1024,
    height: 1024,
  },

  tutoConstatRetardHero2026: {
    src: '/images/tuto-constat-retard-hero.png',
    alt: 'Tuto : créer un skill Claude « constat de retard » pour le BTP',
    width: 1024,
    height: 1024,
  },

  tutoDispatchBtpHero2026: {
    src: '/images/tuto-dispatch-btp-hero.png',
    alt: 'Tuto : piloter son PC depuis le chantier avec Claude (Dispatch BTP)',
    width: 1024,
    height: 1024,
  },

  tutoAnalyseDceHero2026: {
    src: '/images/tuto-analyse-dce-hero.png',
    alt: 'Tuto : créer un skill Claude qui analyse un DCE de 220 pages en 3 minutes',
    width: 1024,
    height: 1024,
  },

  tutoTriDceClaudeChromeHero2026: {
    src: '/images/tuto-tri-dce-claude-chrome-hero.png',
    alt: 'Tuto : trier ses DCE avec Claude in Chrome et veille BOAMP automatique',
    width: 1024,
    height: 1024,
  },

  tutoCrChantierHero2026: {
    src: '/images/tuto-cr-chantier-hero.png',
    alt: 'Tuto : créer un skill Claude « compte rendu de chantier » pour le BTP',
    width: 1024,
    height: 1024,
  },

  tutoDoeHero2026: {
    src: '/images/tuto-doe-hero.png',
    alt: 'Tuto : créer un skill Claude « DOE » (dossier des ouvrages exécutés) pour le BTP',
    width: 1024,
    height: 1024,
  },

  /** Guide PDF conducteur de travaux — édition 2 (couverture PDF, lead magnet /ressources) */
  guideConducteurTravauxHero2026: {
    src: '/images/guide-conducteur-travaux-hero.png',
    alt: 'Couverture du Pack du conducteur de travaux, édition 2 de novembre 2026',
    title:
      'Pack conducteur de travaux — édition 2 — 6 skills Claude et tutoriel connecteurs — OFC / Laure Olivié',
    width: 1190,
    height: 1684,
  },

  /** Landing /ressources/guide-claude-btp — mockup ebook 3D (hero) */
  guideClaudeBtpMockupHero2026: {
    src: '/images/guides/guide-claude-btp-mockup-hero.webp',
    alt: 'Guide Claude pour le BTP — couverture 3D V9, conducteur de travaux augmenté par l’IA',
    title: 'Guide Claude BTP — maquette couverture 3D — Laure Olivié · Qualiopi',
    width: 864,
    height: 1152,
  },

  /** Landing guide Claude — miniature bandeau CTA */
  guideClaudeBtpMockupCompact2026: {
    src: '/images/guides/guide-claude-btp-mockup-compact.webp',
    alt: 'Miniature du guide Claude BTP V9',
    width: 159,
    height: 175,
  },

  /** Landing /ressources/guide-chatgpt-btp — mockup ebook 3D (hero + CTA) */
  guideChatgptBtpMockupHero2026: {
    src: '/images/guides/guide-chatgpt-btp-mockup-hero.webp',
    alt: 'Maquette 3D du guide ChatGPT BTP V9 — conducteur de travaux augmenté par l’IA (PDF gratuit)',
    title: 'Le guide ChatGPT BTP — maquette couverture 3D — Laure Olivié · Qualiopi',
    width: 864,
    height: 1152,
  },

  /** Couverture plate — maquette éditeur (référence visuelle) */
  guideChatgptBtpCouverture2026: {
    src: '/images/guides/guide-chatgpt-btp-couverture.webp',
    alt: 'Couverture du guide ChatGPT BTP V9 — conducteur de travaux augmenté',
    width: 355,
    height: 359,
  },

  /** Exemple concret — notes manuscrites « avant » */
  guideChatgptBtpAvantNotes2026: {
    src: '/images/guides/guide-chatgpt-btp-avant-notes.webp',
    alt: 'Notes manuscrites de chantier sur carnet spirale — avant structuration avec ChatGPT',
    width: 214,
    height: 96,
  },

  /** Exemple concret — compte rendu structuré « après » */
  guideChatgptBtpApresCr2026: {
    src: '/images/guides/guide-chatgpt-btp-apres-cr.webp',
    alt: 'Aperçu d’un compte rendu de chantier structuré — après aide ChatGPT, à valider',
    width: 202,
    height: 99,
  },

  /** Page catalogue /formations — hero affiche catalogue (IA BTP, présentiel IDF) */
  formationsCatalogueHero2026: {
    src: '/images/formations/hero-formations-ia-btp.webp',
    alt: 'Deux professionnels du BTP en gilet collaborant devant un ordinateur — plans et casque',
    title: 'Formations IA pour le BTP — compétences concrètes · Île-de-France',
    description:
      'Visuel catalogue laureolivie.fr : compétences IA pour le BTP (formations, devis, chantier), présentiel Île-de-France, Qualiopi.',
    width: 1024,
    height: 576,
  },

  /** Cartes catalogue /formations — visuels maquette (public/images/formations). */
  formationsCatalogueCarteBasesIa2026: {
    src: '/images/formations/carte-bases-ia-btp.webp',
    alt: 'Conducteur de travaux en casque devant un ordinateur sur chantier — initiation IA BTP',
    width: 768,
    height: 512,
  },
  formationsCatalogueCarteAppelsOffres2026: {
    src: '/images/formations/carte-appels-offres-btp.webp',
    alt: 'Dossier DCE et plans sur bureau — formation IA appels d’offres BTP',
    width: 768,
    height: 512,
  },
  formationsCatalogueCarteConduiteTravaux2026: {
    src: '/images/formations/carte-conduite-travaux-btp.webp',
    alt: 'Conducteur de travaux en gilet sur chantier avec ordinateur — suivi de chantier IA',
    width: 768,
    height: 512,
  },
  formationsCatalogueCarteMaitriseOeuvre2026: {
    src: '/images/formations/carte-maitrise-oeuvre-btp.webp',
    alt: 'Plans de construction et stylo sur table — formation IA maîtrise d’œuvre BTP',
    width: 768,
    height: 512,
  },
  /** Carte catalogue — assistance à maîtrise d’ouvrage (IA assistance à maîtrise d’ouvrage), visuel distinct IA maîtrise d’œuvre */
  formationsCatalogueCarteAssistanceMaitriseOuvrage2026: {
    src: '/images/formations/carte-assistance-maitrise-ouvrage-btp.webp',
    alt: 'Maître d’ouvrage et équipe avec tablette sur chantier — assistance MOA et IA',
    width: 1024,
    height: 576,
  },
  /** Carte catalogue — CCTP, DPGF, CR et plannings (IA maîtrise d’œuvre), visuel distinct IA assistance à maîtrise d’ouvrage */
  formationsCatalogueCarteMaitriseOeuvreCctpDpgf2026: {
    src: '/images/formations/carte-maitrise-oeuvre-cctp-dpgf-ia-btp.webp',
    alt: 'Professionnels du BTP en discussion sur chantier — CCTP, DPGF et pilotage IA',
    width: 768,
    height: 512,
  },
  /** Visuel unique Maîtriser Claude AI — catalogue, fiche, OG, maquette hero. */
  formationsCatalogueCarteClaudeAssistants2026: {
    src: '/images/formations/carte-claude-assistants-ia-btp.webp',
    alt: 'Casque et portable — usages IA BTP devis, appels d’offres et conduite de travaux, formation Claude',
    description:
      `Formation Maîtriser Claude pour le BTP : Projects, Skills, Cowork et connecteurs sur devis, DCE et chantier. Session ${DUREE_NIV04_CLAUDE}, présentiel Île-de-France, OFC Qualiopi.`,
    title: 'Maîtriser Claude AI pour le BTP',
    width: 768,
    height: 512,
  },
  formationsCatalogueCarteAssistantsIa2026: {
    src: '/images/formations/assistants-ia-btp.webp',
    alt: 'Interface d’assistant IA sur ordinateur portable — créer ses assistants BTP',
    width: 1024,
    height: 576,
  },
  formationsCatalogueCarteApplicationsMetier2026: {
    src: '/images/formations/carte-applications-metier-btp-ia.webp',
    alt: 'Ordinateur avec code et casque sur chantier — créer des applications métier BTP avec l’IA',
    width: 768,
    height: 512,
  },
  formationsCatalogueCarteAgentsIaAutonomes2026: {
    src: '/images/formations/carte-agents-ia-autonomes-btp.webp',
    alt: 'Écran d’agent IA et workflow sur portable — formation agents IA autonomes pour le BTP',
    width: 768,
    height: 512,
  },
  formationsCatalogueCarteAutomatisationIa2026: {
    src: '/images/formations/carte-automatisation-ia-btp.webp',
    alt: 'Configuration d’un assistant IA au bureau avec plans — automatiser ses tâches IA BTP',
    width: 768,
    height: 512,
  },
  formationsCatalogueMethodePedagogique2026: {
    src: '/images/formations/methode-pedagogique-presentiel-groupe.webp',
    alt: 'Session formation IA BTP en présentiel — groupe autour d’un ordinateur',
    width: 768,
    height: 512,
  },
  formationsCatalogueMenuiserieBanniere2026: {
    src: '/images/formations/banniere-menuiserie-btp.webp',
    alt: 'Artisan menuisier en atelier — formation IA menuiserie BTP',
    width: 1024,
    height: 768,
  },

  /** Hub `/financement-formation` — hero (dossier, plans, professionnels BTP). */
  financementFormationHero2026: {
    src: '/images/financement-formation-hero-dossier-opco.webp',
    alt: 'Deux professionnels du BTP examinent des plans au bureau, casques et chantier en fond — formation IA BTP',
    title: 'Financement formation IA BTP — dossier OPCO, devis et programme selon éligibilité',
    width: 1152,
    height: 864,
  },

  /** Page financement Constructys — hero (session présentiel, même famille visuelle que l’accueil) */
  financementConstructysHero2026: {
    src: '/images/financement-constructys-session-formation-ia-btp.webp',
    alt: 'Session formation IA pour le BTP en salle — présentiel, financement OPCO selon éligibilité',
    title: 'Financement Constructys 2026 — plafonds OPCO, devis et dossier eGestion',
    description:
      'Groupe en formation IA pour le BTP en présentiel — illustration du partenariat compétences et du dossier Constructys (OFC Qualiopi, Île-de-France).',
    width: 1024,
    height: 768,
  },
  constructysDevisFinancement: {
    src: '/images/financement-constructys-checklist-devis-opco.webp',
    alt: 'Checklist financement OPCO, devis formation IA BTP et plans sur bureau',
    width: 1024,
    height: 768,
  },
  constructysDceCasquePlans: {
    src: '/images/formation-ia-analyse-dce-btp.webp',
    alt: "Classeur DCE et plans pour préparer une synthèse Go/No Go d'appel d'offres",
    width: 1024,
    height: 1024,
  },
  constructysConducteurTravaux: {
    src: '/images/formation-ia-chantier-conducteur-travaux.webp',
    alt: 'Conducteur de travaux consulte une tablette numérique sur un chantier urbain',
    width: 1024,
    height: 1024,
  },
  constructysPlanningChantierIa: {
    src: '/images/formation-ia-btp-salle-laure-olivie.webp',
    alt: 'Laure Olivié anime une formation IA BTP en présentiel devant un groupe de professionnels',
    width: 1024,
    height: 1024,
  },
  /** Financement Constructys — checklist OPCO + devis formation */
  financementConstructysChecklistDevis2026: {
    src: '/images/financement-constructys-checklist-devis-opco.webp',
    alt: 'Checklist OPCO et devis formation IA pour le BTP sur ordinateur portable',
    title: 'Étapes financement : éligibilité, documents, prise en charge et suivi Constructys',
    description:
      'Bureau BTP : checklist financement OPCO (éligibilité, documents, demande, suivi) et devis formation IA pour le BTP à télécharger — casque et plans sur le bureau.',
    width: 1024,
    height: 768,
  },
  /** Financement Constructys — session formation présentiel (illustration partenaires compétences) */
  financementConstructysSessionFormation2026: {
    src: '/images/financement-constructys-session-formation-ia-btp.webp',
    alt: 'Session formation IA pour le BTP en salle — Constructys, compétences BTP',
    title: 'Formation IA BTP en présentiel — anticipation, formation et accompagnement compétences',
    description:
      'Groupe en session formation IA pour le BTP : écran « L’IA au service du BTP », plans sur table et chantier en fond — illustration du partenariat compétences Constructys / OFC Qualiopi.',
    width: 1024,
    height: 768,
  },

  /** Page d'accueil — hero header (portrait Laure, dashboard IA BTP, manuel formation) */
  heroAccueilFormationIABtpEchange2026: {
    src: '/images/formation-ia-btp-laure-olivie-ile-de-france.webp',
    alt: 'Affiche formation IA pour le BTP : portrait Laure Olivié, devis et appels d\'offres',
    title: 'Formation IA pour le BTP — présentiel Île-de-France, financement OPCO selon éligibilité',
    width: 1024,
    height: 1024,
  },

  /** Accueil — session formation présentiel « Mes formations IA pour le BTP » */
  accueilFormationIaBtpSallePresentiel2026: {
    src: '/images/formation-ia-btp-salle-laure-olivie.webp',
    alt: "Laure Olivié présente en salle devant un public BTP, écran et casque sur la table",
    title: 'Programme Mes formations IA pour le BTP — Comprendre, appliquer, performer en présentiel',
    width: 1024,
    height: 1024,
  },

  /** Accueil — cas d'usage IA appliquée au chantier (planification, rapports, documents) */
  accueilIaAppliqueeChantierBtp2026: {
    src: '/images/formation-ia-chantier-conducteur-travaux.webp',
    alt: "Professionnel casqué consulte une tablette sur un chantier avec grue",
    width: 1024,
    height: 1024,
  },

  /** Accueil — cas d'usage devis et chiffrage IA (notes terrain vers devis structuré) */
  accueilIaDevisChiffrageBtp2026: {
    src: '/images/formation-ia-devis-chiffrage-btp.webp',
    alt: 'Notes de terrain, photos et plans transformés en devis bâtiment structuré',
    width: 1024,
    height: 1024,
  },

  /** Accueil — cas d'usage analyse DCE et appels d'offres (synthèse Go/No Go) */
  accueilAnalyseDceAppelsOffresBtp2026: {
    src: '/images/formation-ia-analyse-dce-btp.webp',
    alt: "Dossier DCE, plans et casque pour analyser un appel d'offres BTP",
    width: 1024,
    height: 1024,
  },

  /** Accueil — cas d'usage compte rendu chantier, DOE et PV (notes vocales vers document) */
  accueilCompteRenduDoePvChantier2026: {
    src: '/images/formation-ia-compte-rendu-chantier.webp',
    alt: "Note vocale sur téléphone transformée en compte rendu de chantier structuré",
    width: 1024,
    height: 1024,
  },

  /** Accueil — bloc « Référence & partenaires » (visuel formatrice OFC) */
  accueilReferencePartenairesLaureOFC2026: {
    src: '/images/formation-ia-dirigeant-pme-btp.webp',
    alt: "Laure Olivié échange autour d'un café avec un professionnel en gilet BTP",
    title: 'Formation entreprise sur mesure — réseau FFB, financement OPCO selon éligibilité',
    width: 1024,
    height: 682,
  },

  /**
   * Accueil 2026 — triptyque visuel (chantier / documents / bureau).
   * Placement : problèmes métier, différenciation méthode, résultats / catalogue.
   */
  accueilIaChantierLaptopPlansBtp2026: {
    src: '/images/accueil-ia-chantier-laptop-plans-btp.webp',
    alt: 'Conducteur casqué analyse plans et laptop sur chantier — formation IA BTP',
    title: 'IA sur chantier : plans, rapports et documents en formation présentielle Île-de-France',
    description:
      'Professionnel du BTP en EPI consulte plans et ordinateur portable sur un chantier actif — usage typique enseigné en formation IA pour le BTP (CR, suivi, synthèse documentaire).',
    width: 1024,
    height: 576,
  },
  accueilEquipeBtpPlansTabletteIa2026: {
    src: '/images/accueil-equipe-btp-plans-tablette-ia.webp',
    alt: 'Équipe BTP lit un plan et une tablette sur chantier — formation IA appliquée au bâtiment',
    title: 'Travail sur documents réels : plan papier et outil numérique en session OFC',
    description:
      'Deux professionnels du bâtiment comparent un plan papier et une tablette sur chantier — méthode de formation IA appliquée au bâtiment sur les vrais dossiers de l’entreprise.',
    width: 1024,
    height: 576,
  },
  accueilFormatriceIaBtpBureauChantier2026: {
    src: '/images/accueil-formatrice-ia-btp-bureau-chantier.webp',
    alt: 'Professionnelle BTP avec laptop, chantier en arrière-plan — formation IA pour les pros du BTP',
    title: 'Du bureau au chantier : parcours formation IA pour les pros du BTP, Qualiopi',
    description:
      'Cadre BTP avec ordinateur portable, chantier en fond — illustration du passage des outils IA du bureau à la pratique terrain en formation IA pour les pros du BTP (OFC, Qualiopi).',
    width: 1024,
    height: 576,
  },

  /** Page /nous-rejoindre — hero recrutement formateurs 2027. */
  recrutementFormateursIaBtpHero2027: {
    src: '/images/hero-formateurs-ia-btp.webp',
    alt: 'Professionnels du BTP et formatrice analysant un dossier sur ordinateur portable devant un chantier',
    width: 1024,
    height: 682,
  },
  recrutementParcoursMetiersCarte2027: {
    src: '/images/parcours-metiers-btp.webp',
    alt: 'Conducteur de travaux sur chantier consultant une tablette devant une structure en béton',
    width: 1024,
    height: 682,
  },
  recrutementFormationsIaBtpCarte2027: {
    src: '/images/formation-ia-btp-presentiel.webp',
    alt: 'Ordinateur portable affichant une interface IA sur un bureau de chantier avec plans et casque',
    width: 1024,
    height: 682,
  },
  recrutementCandidatureFormateur2027: {
    src: '/images/candidature-formateur-btp-ia.webp',
    alt: 'Équipe de professionnels du BTP collaborant autour d’un ordinateur et de plans techniques',
    width: 768,
    height: 512,
  },
  recrutementProfilsEquipe2027: {
    src: '/images/hero-formateurs-ia-btp.webp',
    alt: 'Binôme BTP et pédagogie IA devant un ordinateur, chantier visible à travers la fenêtre',
    width: 1024,
    height: 682,
  },
  /** Page /devenez-consultant — mission pédagogique (cas réels chantier). */
  recrutementFormateursMissionIaBtp2027: {
    src: '/images/accueil-equipe-btp-plans-tablette-ia.webp',
    alt: 'Équipe BTP avec plan et tablette sur chantier — formation IA sur documents réels',
    width: 1024,
    height: 576,
  },
  recrutementLandingProfilConduite: {
    src: '/images/formation-ia-chantier-conducteur-travaux.webp',
    alt: 'Conducteur de travaux sur chantier avec tablette — profil formateur conduite de travaux',
    width: 1024,
    height: 576,
  },
  recrutementLandingProfilEtudes: {
    src: '/images/formation-ia-conducteur-travaux-plans.webp',
    alt: 'Professionnel BTP avec plans et ordinateur — profil formateur études de prix',
    width: 1024,
    height: 576,
  },
  recrutementLandingProfilArtisans: {
    src: '/images/ouvrier-chantier-confiant.png',
    alt: 'Professionnel du bâtiment sur chantier — profil artisan ou dirigeant BTP',
    width: 800,
    height: 800,
  },
  recrutementLandingProfilGestion: {
    src: '/images/btp-formation-chantier-plans.png',
    alt: 'Équipe BTP autour de plans — profil gestion et fonctions support',
    width: 1024,
    height: 576,
  },
  recrutementCompetencesChantier: {
    src: '/images/btp-formation-chantier-equipe.png',
    alt: 'Équipe BTP sur chantier avec grue — compétences métier formateur IA',
    width: 1024,
    height: 576,
  },

  /**
   * Illustrations blog — shootings cohérents (chantier, salle, convention).
   * Référencées par lib/blog-article-illustrations.ts selon la catégorie SEO.
   */
  blogBtpChantierPlansEchange2026: {
    src: '/images/blog-btp-chantier-plans-echange.png',
    alt: "Laure Olivié sur chantier, plans à la main, en discussion avec des professionnels",
    width: 1024,
    height: 682,
  },
  blogBtpChantierEncadrement2026: {
    src: '/images/blog-btp-chantier-encadrement.png',
    alt: "Échange sur chantier entre la formatrice et des ouvriers du bâtiment",
    width: 1024,
    height: 762,
  },
  blogFormationIaDansLeBtpSalle2026: {
    src: '/images/blog-formation-ia-dans-btp-salle.png',
    alt: "Présentation « L'IA dans le BTP » à un public de professionnels du bâtiment en salle",
    width: 1024,
    height: 682,
  },
  blogFormationIaBtpHandshakeFlipchart2026: {
    src: '/images/blog-formation-ia-btp-handshake-convention.png',
    alt:
      'Poignée de main en bureau — flipchart « Formation IA pour le BTP » avec les thèmes Devis, Chantier et Organisation',
    width: 1024,
    height: 682,
  },
  blogIaAuServiceArtisansBatiment2026: {
    src: '/images/formation-ia-batiment-salle-public.png',
    alt: "Intervenante face à un public BTP en gilet de chantier — « L'IA au service du bâtiment »",
    width: 1024,
    height: 682,
  },

  /** Visuel support administratif chantier (IA BTP) */
  beworkHeroRelaisAdministratif: {
    src: '/images/bework-relais-administratif-chantier-support.webp',
    alt: 'Collaboratrice au casque — support administratif chantier BTP, plans et écran',
    title: 'Support administratif chantier BTP — formation IA OFC',
    width: 1024,
    height: 629,
  },

  /** Formation création avec l’IA — bureau / plans chantier */
  beworkHeroBureauChantier: {
    src: '/images/bework-hero-bureau-chantier-plans.png',
    alt: 'Création avec l’IA — collaboratrice au laptop, plans de chantier, formation sans coder',
    title: 'Créer des applications métier BTP avec l’IA',
    width: 1024,
    height: 768,
  },

  /** Visuel bureau / chantier — documents et outils métier BTP */
  beworkRelaisMarchesTravaux: {
    src: '/images/bework-relais-marches-travaux-bureau-chantier.png',
    alt: 'Bureau et chantier BTP — documents, situations et outils métier',
    width: 1024,
    height: 1024,
  },

  /** Cartes catalogue niveau 1 et niveau 2 — affiches promotionnelles par formation (juin 2026). */
  formationNiv01IaBatimentTravauxPublics2026: {
    src: '/images/formation-ia-batiment-travaux-publics.webp',
    alt: 'Affiche Les bases de l’IA pour les professionnels du BTP — niveau débutant, Laure Olivié',
    description:
      'Affiche promotionnelle niveau 1 « Les bases de l’IA pour les professionnels du BTP » : débutant, 4 h, devis et administratif BTP. Laure Olivié.',
    title: 'Niveau 1 · Les bases de l’IA pour les professionnels du BTP',
    width: 1024,
    height: 1024,
  },
  formationNiv02IaAppelsOffreBtp2026: {
    src: '/images/formation-appels-offres-btp-dce-memoire.webp',
    alt: 'Deux professionnels examinent un dossier DCE, affiche Appels d’offres BTP et mémoire technique',
    description:
      'Affiche formation IA appels d’offres BTP : DCE, analyse et mémoire technique — collaboration bureau et terrain. Session présentiel Île-de-France, OFC Qualiopi.',
    title: 'Appels d’offres BTP — DCE, analyse et mémoire technique',
    width: 1024,
    height: 768,
  },
  formationNiv03IaConduiteTravaux2026: {
    src: '/images/formation-conducteur-travaux-suivi-doe.webp',
    alt: 'Deux professionnels consultent une tablette, affiche Conducteur de travaux, suivi chantier et DOE',
    description:
      'Affiche formation IA conducteur de travaux : suivi chantier, compte rendu et DOE sur tablette et plans. Méthode terrain en présentiel Île-de-France, OFC Qualiopi.',
    title: 'Conducteur de travaux — suivi chantier, CR et DOE',
    width: 1024,
    height: 768,
  },
  /** @deprecated Préférer formationsCatalogueCarteClaudeAssistants2026 (même fichier). */
  formationNiv04MaitriserClaudeAiBtp2026: {
    src: '/images/formations/carte-claude-assistants-ia-btp.webp',
    alt: 'Casque et portable — usages IA BTP devis, appels d’offres et conduite de travaux, formation Claude',
    description:
      `Formation Maîtriser Claude pour le BTP : Projects, Skills, Cowork et connecteurs sur devis, DCE et chantier. Session ${DUREE_NIV04_CLAUDE}, présentiel Île-de-France, OFC Qualiopi.`,
    title: 'Maîtriser Claude AI pour le BTP',
    width: 768,
    height: 512,
  },
  formationNiv05IaMaitriseOeuvre2026: {
    src: '/images/formation-maitrise-oeuvre-cr-reception.webp',
    alt: 'Deux professionnels examinent un dossier de réception chantier, affiche maîtrise d’œuvre',
    description:
      'Affiche formation IA maîtrise d’œuvre : comptes rendus, ordres de service et réception chantier. Du projet à la réception — présentiel Île-de-France, OFC Qualiopi.',
    title: 'Maîtrise d’œuvre — CR, OS et réception chantier',
    width: 1024,
    height: 768,
  },
  formationNiv06CursorBtp2026: {
    src: '/images/formation-ia-architecture-claude-presentiel-groupe.jpg',
    alt: 'Formation application métier BTP — créer un prototype avec le développement assisté par l’IA',
    description:
      'Parcours applications métier BTP — remplacé par application métier BTP (14 h sur 2 jours). Laure Olivié, OFC Qualiopi.',
    title: 'Applications métier BTP avec l’IA — niveau 1',
    width: 1200,
    height: 800,
  },
  /** application métier BTP — Créer et héberger une application métier BTP avec l’IA (visuel hero / catalogue / OG) */
  formationNiv10DevWebIaHero2026: {
    src: '/images/formation-developpement-web-ia-sans-coder/01-hero-applications-metier-btp-ia.webp',
    alt: 'Équipe BTP devant une application métier conçue avec l’IA, sans coder',
    description:
      'Visuel de la formation Qualiopi « Créer et héberger une application métier BTP avec l’IA » (application métier BTP) : équipe devant un outil chantier conçu avec un assistant IA, sans programmer. Présentiel Île-de-France, OFC / Laure Olivié.',
    title: 'Créer et héberger une application métier BTP avec l’IA',
    width: 1024,
    height: 576,
  },
  formationNiv10DevWebIaPublic2026: {
    src: '/images/formation-developpement-web-ia-sans-coder/02-public-pour-qui.webp',
    alt: 'Public de la formation : dirigeants et équipes de PME du BTP',
    description:
      'Infographie « Pour qui ? » de la formation IA sans coder BTP : dirigeants de TPE/PME, conducteurs de travaux, chargés d’affaires, assistant(e)s travaux et indépendants du second œuvre. Organisme OFC, Laure Olivié.',
    title: 'Public de la formation applications métier BTP',
    width: 819,
    height: 1024,
  },
  formationNiv10DevWebIaOg2026: {
    src: '/images/formation-developpement-web-ia-sans-coder/01-hero-applications-metier-btp-ia.webp',
    alt: 'Visuel de partage — équipe BTP et outil ERP chantier conçu avec l’IA, sans coder',
    description:
      'Visuel Open Graph de la formation Qualiopi « Créer et héberger une application métier BTP avec l’IA » — OFC / Laure Olivié.',
    title: 'Créer et héberger une application métier BTP avec l’IA',
    width: 1024,
    height: 576,
  },
  formationNiv10DevWebIaMethode2026: {
    src: '/images/formation-developpement-web-ia-sans-coder/03-methode-etapes.webp',
    alt: 'Méthode : cadrer, structurer, construire avec l’IA, tester, faire évoluer',
    description:
      'Infographie pédagogique de la formation ERP BTP avec l’IA : cadrer le besoin, structurer les données, construire une première version avec l’IA, tester, puis préparer les évolutions. Formation 14 heures — 2 jours, présentiel Île-de-France, OFC Qualiopi / Laure Olivié.',
    title: 'Méthode pour créer un ERP BTP avec l’IA',
    width: 819,
    height: 1024,
  },
  formationNiv10DevWebIaPratique2026: {
    src: '/images/formation-developpement-web-ia-sans-coder/04-formation-pratique.webp',
    alt: 'Formation pratique 14 h sur 2 jours, 5 à 12 participants, 70 % pratique — outil métier BTP',
    description:
      'Visuel formation pratique outil métier BTP avec l’IA : 14 h sur 2 jours (7 h par journée), groupe de 5 à 12 participants, environ 70 % de pratique, financement OPCO possible selon éligibilité. Chaque stagiaire avance sur son projet. OFC Qualiopi / Laure Olivié.',
    title: 'Petit groupe, maximum de pratique',
    width: 819,
    height: 1024,
  },
  formationNiv10DevWebIaFormats2026: {
    src: '/images/formation-developpement-web-ia-sans-coder/05-formats-flexibles.webp',
    alt: 'Formats formation ERP BTP : présentiel en session collective et intra en Île-de-France',
    description:
      'Infographie des formats de la formation « Créer son ERP BTP avec l’IA » : présentiel en Île-de-France, sessions collectives à dates programmées, intra-entreprise sur devis. organisme de formation Laure Olivié.',
    title: 'Présentiel Île-de-France — session collective ou intra',
    width: 819,
    height: 1024,
  },
  formationNiv10DevWebIaOutils2026: {
    src: '/images/formation-developpement-web-ia-sans-coder/06-outils-projet.webp',
    alt: 'Bureau avec laptop — ChatGPT et Claude pour créer un ERP BTP',
    description:
      'Prérequis outils de la formation ERP BTP avec l’IA sans coder : ordinateur, abonnement ChatGPT ou Claude AI actif (non inclus), navigateur, connexion Internet. Chaque participant travaille sur son propre projet.',
    title: 'Outils pour créer sans programmer',
    width: 819,
    height: 1024,
  },
  formationNiv10DevWebIaResultats2026: {
    src: '/images/formation-developpement-web-ia-sans-coder/07-resultats-concrets.webp',
    alt: 'Livrables : première version testable, méthode et feuille de route',
    description:
      'Résultats de la formation ERP BTP avec l’IA : première version testable, supports et fiches méthodologiques, accès à l’espace apprenant, feuille de route pour faire évoluer l’outil. OFC Qualiopi / Laure Olivié.',
    title: 'Première version, méthode et suite',
    width: 819,
    height: 1024,
  },
  formationNiv10DevWebIaApres2026: {
    src: '/images/formation-developpement-web-ia-sans-coder/08-et-apres.webp',
    alt: 'Après la formation : module ERP, exports et évolution progressive',
    description:
      'Après la formation ERP BTP avec l’IA : premier module adapté à l’organisation, méthode pour ajouter des modules, exports préparés, feuille de route d’évolution. OFC / Laure Olivié.',
    title: 'Faire évoluer son ERP BTP',
    width: 819,
    height: 1024,
  },
  formationNiv10DevWebIaCta2026: {
    src: '/images/formation-developpement-web-ia-sans-coder/09-cta-apprendre-creer.webp',
    alt: 'Échanger sur un projet d’ERP BTP avec l’IA — formation OFC',
    description:
      'Appel à l’action de la formation Qualiopi « Créer son ERP BTP avec l’IA » : échanger sur le projet prioritaire (heures, devis, chantier, planning). organisme de formation Laure Olivié.',
    title: 'Échanger sur mon projet d’ERP BTP',
    width: 819,
    height: 1024,
  },
  formationNiv07ApplicationConnectee2026: {
    src: '/images/formation-ia-architecture-claude-presentiel-groupe.jpg',
    alt: 'Formation application métier BTP connectée avec l’IA — Niveau 2',
    description:
      'Parcours applications métier BTP niveau 2 — fiche historique, voir application métier BTP (14 h).',
    title: 'Applications métier BTP connectée — niveau 2',
    width: 1200,
    height: 800,
  },
  formationNiv08ApplicationAvancee2026: {
    src: '/images/formation-ia-architecture-claude-presentiel-groupe.jpg',
    alt: 'Formation application métier BTP avancée avec l’IA — Niveau 3',
    description:
      'Parcours applications métier BTP niveau 3 — fiche historique, voir application métier BTP (14 h).',
    title: 'Applications métier BTP avancée — niveau 3',
    width: 1200,
    height: 800,
  },
  formationNiv13AgentsIaAutonomesBtp2026: {
    src: '/images/formation-assistants-ia-personnalises-btp.webp',
    alt: 'Formation agents IA autonomes BTP : scénario Make, relances et échéances chantier',
    description:
      'Formation Construire ses agents IA pour le BTP — Make AI Agents, 14 h sur 2 jours, présentiel Île-de-France, Qualiopi.',
    title: 'Agents IA autonomes BTP — Make',
    width: 1024,
    height: 768,
  },
  formationNiv09AssistantsIaPersonnalisesBtp2026: {
    src: '/images/formation-assistants-ia-personnalises-btp.webp',
    alt: 'Formation assistants IA BTP : prompts, modèles et workflows devis et chantier',
    description:
      `Formation créer ses assistants IA BTP : ChatGPT et Claude, skills et méthode, premier assistant visé en session, présentiel ${SEO_GEO_REGION}, 7 h OFC Qualiopi.`,
    title: 'Assistants IA personnalisés BTP — prompts, modèles et workflows',
    width: 1024,
    height: 768,
  },

  /** Accueil maquette — hero équipe BTP autour d’un portable. */
  accueilHeroEquipeBtp: {
    src: '/images/accueil/01-hero-equipe-btp.webp',
    alt: 'Trois professionnels du BTP examinent des plans et un ordinateur portable, chantier en arrière-plan',
    width: 1280,
    height: 720,
  },

  /** Accueil maquette — session présentiel salle BTP. */
  accueilOrganismeSalleBtp: {
    src: '/images/accueil/04-session-formation-btp.webp',
    alt: 'Session formation IA BTP en présentiel — participants et formateur',
    width: 216,
    height: 150,
  },

  /** Accueil maquette — carte « Formations IA BTP » (portable et plans). */
  accueilCarteFormationsIa: {
    src: '/images/accueil/02-formation-ia-ordinateur-plans.webp',
    alt: 'Ordinateur portable, casque et plans — formation IA BTP',
    width: 1152,
    height: 864,
  },

  /** Accueil maquette — carte « Parcours métiers » (chantier et grue). */
  accueilCarteParcoursMetiers: {
    src: '/images/accueil/03-parcours-metiers-chantier.webp',
    alt: 'Chantier BTP avec grue — parcours métiers et IA',
    width: 1152,
    height: 864,
  },

  /** Accueil maquette — bandeau CTA final (chantier). */
  accueilCtaFinalChantier: {
    src: '/images/formation-ia-chantier-conducteur-travaux.webp',
    alt: 'Professionnel casqué consulte une tablette au pied d’une grue sur chantier',
    width: 1024,
    height: 1024,
  },

  /** Hub `/cas-clients` — hero (session présentiel BTP). */
  casClientsHubHero2026: {
    src: '/images/cas-clients/cas-client-hub-hero.webp',
    alt: 'Professionnels du BTP en atelier autour d’ordinateurs, casques et plans déroulés',
    width: 1152,
    height: 864,
  },

  /** Hub `/cas-clients` — carte maîtrise d’œuvre / CCTP. */
  casClientMoePlansBureau2026: {
    src: '/images/cas-clients/cas-client-moe-plans-bureau.webp',
    alt: 'Deux professionnels examinent des plans de bâtiment au bureau, casques et chantier en fond',
    width: 1152,
    height: 864,
  },

  /** Hub `/cas-clients` — carte MOEX logements. */
  casClientMoexLogements2026: {
    src: '/images/cas-clients/cas-client-moex-logements.webp',
    alt: 'Conducteur de travaux consulte une tablette sur un chantier de logements en béton',
    width: 1152,
    height: 864,
  },

  /** Hub `/cas-clients` — carte étanchéité toiture. */
  casClientEtancheiteToiture2026: {
    src: '/images/cas-clients/cas-client-etancheite-toiture.webp',
    alt: 'Deux professionnels consultent un plan sur toiture-terrasse, rouleaux d’étanchéité au premier plan',
    width: 1152,
    height: 864,
  },

  /** Hub `/cas-clients` — carte patrimoine / monuments historiques. */
  casClientPatrimoineMh2026: {
    src: '/images/cas-clients/cas-client-patrimoine-mh.webp',
    alt: 'Trois professionnels en EPI consultent une tablette devant une façade patrimoniale échafaudée',
    width: 1152,
    height: 864,
  },

  /** Hub `/cas-clients` — carte maçonnerie / gros œuvre. */
  casClientMaconnerieEssonne2026: {
    src: '/images/cas-clients/cas-client-maconnerie-essonne.webp',
    alt: 'Trois professionnels du gros œuvre consultent une tablette près d’un mur de briques',
    width: 1152,
    height: 864,
  },

  /** Hub `/cas-clients` — carte administratif de chantier. */
  casClientAdminChantier2026: {
    src: '/images/cas-clients/cas-client-admin-chantier.webp',
    alt: 'Collaboratrice au bureau écrit dans un agenda, dossiers et casque jaune sur le bureau',
    width: 1152,
    height: 864,
  },

  /** Hub `/cas-clients` — carte menuiserie / charpente. */
  casClientMenuiserieCharpente2026: {
    src: '/images/cas-clients/cas-client-menuiserie-charpente.webp',
    alt: 'Deux menuisiers comparent un plan papier et une tablette sur un établi d’atelier bois',
    width: 1152,
    height: 864,
  },

  /** Pages géo — hero Île-de-France (session présentiel, documents BTP). */
  geoLandingHeroIdf2026: {
    src: '/images/cas-clients/cas-client-hub-hero.webp',
    alt: 'Équipe du bâtiment autour d’une table, ordinateurs affichant des maquettes, casques et plans',
    width: 1152,
    height: 864,
  },
  /** Pages géo — hero Nantes (chantier / travaux publics, sans implantation locale). */
  geoLandingHeroNantes2026: {
    src: '/images/appels-offres/veille-ao-travaux-v2.webp',
    alt: 'Chantier de gros œuvre avec grue à tour et structure en béton',
    width: 1280,
    height: 720,
  },
  /** Pages géo — hero Rennes (PME du bâtiment, documents et IA). */
  geoLandingHeroRennes2026: {
    src: '/images/accueil/02-formation-ia-ordinateur-plans.webp',
    alt: 'Ordinateur portable ouvert sur un document, casque jaune, plans et tablette près d’une baie de chantier',
    width: 1152,
    height: 864,
  },
  /** Pages géo — hero Bordeaux (conduite de travaux / chantier). */
  geoLandingHeroBordeaux2026: {
    src: '/images/cas-clients/cas-client-moex-logements.webp',
    alt: 'Professionnel casqué consultant une tablette devant un immeuble de logements en construction',
    width: 1152,
    height: 864,
  },
  /** Pages géo — hero Lyon (bureau d’études / maîtrise d’œuvre). */
  geoLandingHeroLyon2026: {
    src: '/images/cas-clients/cas-client-moe-plans-bureau.webp',
    alt: 'Deux professionnels examinent des plans et un dossier dans un bureau donnant sur un chantier',
    width: 1152,
    height: 864,
  },

};

export type PhotoKey = keyof typeof PHOTOS;

/** Galerie cohérente (parcours visuel formation présentiel + formatrice) */
export const GALERIE_LINKEDIN_FORMATION: PhotoKey[] = [
  'interventionClaude',
  'formatriceLowerThird',
  'coursRecrutementVideo1',
  'linkedinPlayerRecrutement',
  'linkedinSommaireCours',
  'linkedinLeconFideliser',
  'coursRecrutementVideo2',
];
