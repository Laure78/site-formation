/**
 * Source unique de vérité pour les URLs internes laureolivie.fr (maillage SEO).
 * Préférer ces constantes aux chaînes en dur dans les composants.
 *
 * @see docs/seo/netlinking-audit-2026-04-10.md
 */

/** Programme PDF IA appels d’offres — fichier unique (alias catalogue + fiche détaillée AO). */
export const PDF_PROGRAMME_NIV02_AO_BTP =
  '/programmes/Programme_NIV-02_IA_Appels_offres_BTP_7h.pdf' as const;

export const LINKS = {
  // Tier 1 — Pages principales
  home: '/',
  formations: '/formations',
  /** Simulateur de coût de formation IA BTP — estimation indicative. */
  simulateurCoutFormation: '/simulateur-cout-formation-ia-btp',
  /** Simulateur ROI formation IA BTP — valorisation indicative d’un temps potentiellement libéré. */
  simulateurRoiFormationIaBtp: '/simulateur-roi-formation-ia-btp',
  /** Calendrier public — sessions collectives confirmées (présentiel IDF). */
  datesEtLieux: '/dates-et-lieux',
  /** Pilier SEO — formation IA BTP (ex-hub `/formation-ia` → 301) */
  formationIaHub: '/formation-ia-btp',
  /** Hub — 2 formations LinkedIn Learning (à la demande) */
  formationsLinkedInLearning: '/formations-linkedin-learning',
  blog: '/blog',
  /** Données propriétaires — adoption IA BTP en Île-de-France (GEO). */
  barometreIaBtpIdf: '/barometre-ia-btp-ile-de-france',
  /** Article pilier GEO — guide formation IA appliquée au bâtiment 2026 */
  blogIaPourLeBtp: '/blog/ia-pour-le-btp',
  blogFormationIaBtpGuide2026: '/blog/formation-ia-btp-guide-complet-2026',
  /** Article MDX — guide pratique formation IA pour le BTP 2026 (calendrier éditorial) */
  blogFormationIaBtpGuide2026Mdx: '/blog/formation-ia-btp-guide-complet-2026',
  /** Article SEO/GEO — tutoriel skill IA conducteur de travaux */
  blogGuideSkillIaConducteurTravaux: '/blog/guide-skill-ia-conducteur-travaux-btp',
  /** Article — cours gratuits Anthropic Academy (Claude AI) pour CDT & PME BTP */
  blogCoursGratuitsClaudeAiPmeBtp: '/blog/cours-gratuits-claude-ai-conducteur-travaux-pme-btp',
  /** Article — 8 usages IA terrain pour conducteur de travaux BTP */
  blogIaConducteurTravauxUsages: '/blog/comment-ia-gagne-5h-conducteurs-travaux',
  /** Article — financer une formation IA pour les pros du BTP via Constructys */
  blogFinancerFormationIaBtpConstructys: '/blog/financer-formation-ia-constructys' /* 301 alias */,
  /** Article — subrogation Constructys, trésorerie & eGestion J-15 (2026) */
  blogSubrogationConstructysFinancementIaBtp:
    '/blog/subrogation-constructys-financement-formation-ia-btp-2026',
  /** Article — plafonds et reste à charge Constructys 2027 */
  blogConstructys2027PlafondsResteACharge:
    '/blog/constructys-2027-plafonds-reste-a-charge',
  /** Article — FSE+ 2026-2027 et financement formation IA BTP (Constructys) */
  blogFse2027FormationIaBtp: '/blog/fse-2026-2027-formation-ia-btp',
  /** Article — méthode IA pour gagner 5 h/semaine (conducteurs de travaux BTP) */
  blogCommentIaGagne5hConducteursTravaux: '/blog/comment-ia-gagne-5h-conducteurs-travaux',
  /** Article — comment choisir une formation IA à Paris (BTP, présentiel) */
  blogFormationIaParisChoisir: '/blog/formation-ia-paris-choisir',
  /** Article — sécurité données ChatGPT en entreprise BTP (RGPD, Enterprise) */
  blogSecuriteDonneesChatgptBtp: '/blog/securite-donnees-chatgpt-btp',
  /** Guide ressource — charte IA BTP (modèle PDF + méthode) */
  charteIaBtp: '/ressources/charte-ia-btp',
  /** Alias historique — même URL que charteIaBtp (ex-blog) */
  blogCharteIaBtp: '/ressources/charte-ia-btp',
  /** Modèle PDF — charte d’utilisation de l’IA (entreprise BTP) */
  modeleCharteIaEntrepriseBtpDoc: '/ressources/pdf/charte-ia-pme-batiment.pdf',
  aPropos: '/a-propos',
  /** Hub présentation des formateurs OFC */
  formateurs: '/formateurs',
  /** Fiche formateur — Laure Olivié */
  formateurLaureOlivie: '/formateurs/laure-olivie',
  formateurManuelGomez: '/formateurs/manuel-g',
  formateurChristopheDelgery: '/formateurs/christophe-d',
  formateurLouisNdam: '/formateurs/louis-n',
  formateurMarcDelcourt: '/formateurs/marc-d',
  /** Page preuve sociale — avis Google des clients BTP formés */
  avisClients: '/avis-clients',
  partenaires: '/partenaires',
  contact: '/contact',
  /** Carrière — hub recrutement (offres, formulaires, annonce équipe). */
  nousRejoindre: '/nous-rejoindre',
  /** Formulaire formateur indépendant — ancre sur le hub. */
  nousRejoindreCandidatureFormateur: '/nous-rejoindre#candidature-formateur',
  /** Candidature spontanée — ancre sur le hub. */
  nousRejoindreCandidatureSpontanee: '/nous-rejoindre#candidature-spontanee',
  /** Bloc « rejoindre l’équipe » — ancre sur le hub. */
  nousRejoindreEquipe: '/nous-rejoindre#rejoindre-equipe',
  /** @deprecated Préférer `nousRejoindre`. */
  emplois: '/nous-rejoindre',
  /** Confirmation envoi candidature (noindex). */
  nousRejoindreMerci: '/nous-rejoindre/merci',
  /** @deprecated 301 → `nousRejoindreCandidatureFormateur`. */
  devenezConsultant: '/nous-rejoindre#candidature-formateur',
  /** @deprecated 301 → `nousRejoindreMerci`. */
  devenezConsultantMerci: '/nous-rejoindre/merci',
  /** @deprecated 301 → `nousRejoindreCandidatureSpontanee`. */
  candidaturesSpontanees: '/nous-rejoindre#candidature-spontanee',
  /** @deprecated 301 → `nousRejoindre`. */
  rejoindreEquipe: '/nous-rejoindre#rejoindre-equipe',
  /** Hub financement — Constructys, OPCO Atlas (selon éligibilité). */
  financement: '/financement-formation',
  /** Guide détaillé Constructys — barèmes, eGestion, estimations. */
  financementConstructys: '/financement-constructys-formation-ia-btp',
  /** Canonique RDV — URL courte ; `/prendre-rendez-vous` → 301. */
  prendreRdv: '/prendre-rdv',
  /** @deprecated Alias — utiliser `prendreRdv`. */
  accueilRdv: '/prendre-rdv',
  /** @deprecated Ancienne URL longue — 301 vers `prendreRdv`. */
  prendreRdvLegacy: '/prendre-rendez-vous',
  /**
   * Landing — formation IA intra-entreprise (équipe d’une même entreprise).
   * Distincte du catalogue `/formations` et de `/prendre-rdv`.
   */
  formationIaIntraEntrepriseBtp: '/formation-ia-intra-entreprise-btp',
  /**
   * Page pilier SEO « formation IA BTP » / « formation IA bâtiment ».
   * Distincte du catalogue `/formations` (liste des programmes).
   */
  formationIaBtp: '/formation-ia-btp',
  /** Pilier sémantique — formation IA construction (présentiel Île-de-France), distinct de `formationIaBtp` */
  formationIaConstruction: '/formation-ia-construction',
  /** Cluster SEO — formation ChatGPT BTP (outil) */
  formationChatgptBtp: '/formation-chatgpt-btp',
  /** Cluster SEO — formation IA conducteur de travaux (métier) — canon `-btp` */
  formationIaConducteurDeTravaux: '/formation-ia-conducteur-de-travaux',
  /** Cluster SEO — formation IA appels d'offres BTP (processus AO/DCE) */
  /** @deprecated Préférer {@link LINKS.formationAO} — 301 depuis `/formation-ia-appels-offres-btp`. */
  formationIaAppelsOffresBtp: '/formations/ia-appels-offre-btp',
  /** @deprecated Doublon — 301 → `formationMaitriserClaudeAiBtp` */
  formationClaudeBtp: '/formations/maitriser-claude-ai-btp',
  /** @deprecated Doublon Paris — 308 → `formationIaParis` */
  formationIaEntrepriseBatimentParis: '/formation-ia-paris',
  /** Pilier SEO — formation IA BTP / formation IA bâtiment (page maîtresse) */
  formationIaBtpPillar: '/formation-ia-btp',
  /** Guide Claude AI — Anthropic, interfaces, prompts BTP */
  claudeAiBtp: '/claude-ai-btp',
  /**
   * @deprecated Anciennes landings SEO — préférer `claudeAiBtp` (guide) ou `formationMaitriserClaudeAiBtp` (fiche).
   */
  formationClaudeAiBtp: '/formations/maitriser-claude-ai-btp',
  /** @deprecated Doublon bâtiment — 308 → `formationMaitriserClaudeAiBtp` */
  formationClaudeAiBatiment: '/formations/maitriser-claude-ai-btp',
  /** @deprecated Doublon TP — 308 → `formationMaitriserClaudeAiBtp` */
  formationClaudeAiTravauxPublics: '/formations/maitriser-claude-ai-btp',

  // Tier 2 — Formations (catalogue officiel)
  /** Page d’orientation — choisir selon son métier */
  parcoursMetiers: '/parcours-metiers',
  /** @deprecated Préférer `parcoursMetiers` — ancre catalogue conservée pour liens legacy */
  formationsTrouverParcours: '/formations#trouver-mon-parcours',
  /** Hub catalogue 2027 — ancre formations IA disponibles */
  formationsIaDisponibles: '/formations#catalogue-formations',
  /** Questionnaire d’orientation — 4 questions, recommandation catalogue */
  formationsOrientation: '/formations#quelle-formation-choisir',
  /** Hub catalogue 2027 — catalogue modules par domaine */
  formationsCatalogueModules: '/formations#catalogue-modules',
  /** Parcours métiers 2027 */
  parcoursDirigeantPmeBtp: '/formations/parcours/dirigeant-pme-btp',
  parcoursChargeAffairesBtp: '/formations/parcours/charge-affaires-btp',
  parcoursConducteurDeTravaux: '/formations/parcours/conducteur-de-travaux',
  /** @deprecated Parcours retiré — 301 vers `/parcours-metiers`. */
  parcoursChefDeChantier: '/parcours-metiers',
  /** @deprecated Parcours retiré — 301 vers `parcoursMetiers`. Ne pas lier en dur. */
  parcoursChefDequipe: '/formations/parcours/chef-dequipe',
  /** Parcours assistante travaux (slug public `assistant-travaux`) */
  parcoursAssistantDeGestionBtp: '/formations/parcours/assistant-travaux',
  parcoursReferentIaBtp: '/formations/parcours/referent-ia-btp',
  parcoursMaitreOeuvre: '/formations/parcours/maitre-oeuvre',
  parcoursAmoBtp: '/formations/parcours/amo-btp',
  /** Niveau 1 — bâtiment & travaux publics (programme PDF) */
  formationIaBtpNiveau1BatimentTp: '/formations/ia-batiment-travaux-publics',
  /** Niveau 2 — appels d'offre BTP (programme PDF) — alias historique « AO » */
  formationAO: '/formations/ia-appels-offre-btp',
  /** IA conduite de travaux — conduite de travaux & suivi chantier (catalogue) */
  formationConduiteTravauxSuiviChantier: '/formations/ia-conduite-travaux-suivi-chantier',
  pdfProgrammeConduiteTravauxNiv03:
    '/programmes/Programme_NIV-03_IA_Conduite_de_travaux_7h.pdf',
  /**
   * @deprecated Hub `/parcours/applications-metier-btp` — 301 → application métier BTP.
   * Préférer `formationDeveloppementWebIaSansCoder`.
   */
  parcoursApplicationsMetierBtp: '/formations/developpement-web-ia-sans-coder',
  /**
   * @deprecated application métier retiré du catalogue — 301 → application métier BTP.
   * Préférer `formationDeveloppementWebIaSansCoder`.
   */
  formationApplicationMetierBtpNiveau1: '/formations/developpement-web-ia-sans-coder',
  /** @deprecated application métier — 301 → application métier BTP */
  formationApplicationMetierBtpNiveau2: '/formations/developpement-web-ia-sans-coder',
  /** @deprecated application métier — 301 → application métier BTP */
  formationApplicationMetierBtpNiveau3: '/formations/developpement-web-ia-sans-coder',
  /**
   * @deprecated Ancienne fiche Cursor — 301 → application métier BTP.
   * Ne pas utiliser dans les nouveaux liens internes.
   */
  formationCursorBtp: '/formations/developpement-web-ia-sans-coder',
  /** Landing thématique — études de prix et chiffrage (fiche catalogue : IA appels d’offres) */
  formationIaEtudesPrixChiffrageBtp: '/formations/ia-etudes-prix-chiffrage-btp',
  /** Maîtriser Claude AI — Maîtriser Claude AI pour le BTP (catalogue) */
  formationMaitriserClaudeAiBtp: '/formations/maitriser-claude-ai-btp',
  pdfProgrammeMaitriserClaudeBtpNiv04:
    '/programmes/Programme_NIV-04_Maitriser_Claude_AI_BTP_7h.pdf',
  /** IA maîtrise d’œuvre — L'IA au service des maîtres d'œuvre (catalogue) */
  formationIaMaitriseOeuvre: '/formations/ia-maitrise-oeuvre',
  pdfProgrammeIaMaitriseOeuvre:
    '/programmes/Programme_NIV-05_IA_Maitrise_oeuvre_7h.pdf',
  /** IA maîtrise d’œuvre — IA et maîtrise d'œuvre : CCTP, DPGF, CR et plannings (catalogue, 7 h) */
  formationIaMaitriseOeuvreCctpDpgf: '/formations/ia-maitrise-oeuvre-cctp-dpgf',
  pdfProgrammeIaMaitriseOeuvreCctpDpgf:
    '/formations/ia-maitrise-oeuvre-cctp-dpgf/programme_OFC_NIV-12_IA_MOE_CCTP_DPGF_20261104.pdf',
  /** IA assistance à maîtrise d’ouvrage — L'IA au service de l'assistance à maîtrise d'ouvrage (catalogue) */
  formationIaAssistanceMaitriseOuvrage: '/formations/ia-assistance-maitrise-ouvrage',
  pdfProgrammeIaAssistanceMaitriseOuvrage:
    '/programmes/Programme_NIV-11_IA_Assistance_maitrise_ouvrage_7h.pdf',
  /** agents IA — Agents IA autonomes (Make) pour le BTP — approfondi 14 h */
  formationAgentsIaAutonomesBtp: '/formations/agents-ia-autonomes-btp',
  pdfProgrammeAgentsIaBtpNiv13:
    '/programmes/Programme_NIV-13_Agents_IA_BTP_14h.pdf',
  /** automatisation IA — Automatiser ses tâches avec l’IA dans le BTP — Make · 14 h */
  formationAutomatiserTachesIaBtp: '/formations/automatiser-ses-taches-ia-btp',
  pdfProgrammeAutomatiserTachesIaBtp:
    '/programmes/Programme_NIV-14_Automatiser_taches_IA_BTP_14h.pdf',
  /** assistants IA personnalisés — Créer des assistants IA personnalisés pour le BTP (catalogue) */
  formationAssistantsIaPersonnalisesBtp: '/formations/assistants-ia-personnalises-btp',
  pdfProgrammeAssistantsIaPersonnalisesBtp:
    '/programmes/Programme_NIV-09_Assistants_IA_entreprise_batiment_7h.pdf',
  /** @deprecated Alias — préférer formationAssistantsIaPersonnalisesBtp */
  formationAssistantsIaPersonnalisesBtpLegacy: '/formations/assistants-ia-personnalises-btp',
  /** application métier BTP — Créer des applications métier BTP avec l’IA */
  formationDeveloppementWebIaSansCoder: '/formations/developpement-web-ia-sans-coder',
  /** Programme 7 h — variante / sessions confirmées / archives. */
  pdfProgrammeDeveloppementWebIaSansCoder:
    '/formations/developpement-web-ia-sans-coder/programme_OFC_NIV-10_Applications_metier_BTP_IA_20261017.pdf',
  /** Programme 14 h — référence catalogue application métier BTP (2 × 7 h). */
  pdfProgrammeDeveloppementWebIaSansCoder14h:
    '/programmes/Programme_NIV-10_Outil_metier_BTP_sans_coder_14h.pdf',
  pdfProgrammeIaBtpNiveau1BatimentTp:
    '/programmes/Programme_NIV-01_Bases_IA_BTP_4h.pdf',
  pdfProgrammeIaBtpNiveau2AppelsOffre: PDF_PROGRAMME_NIV02_AO_BTP,
  /** Alias explicite — même fichier que `pdfProgrammeIaBtpNiveau2AppelsOffre` */
  pdfProgrammeFormationAoBtpDetail2026: PDF_PROGRAMME_NIV02_AO_BTP,
  /** Canonique geo Paris — formation IA à Paris (présentiel BTP) */
  formationParis: '/formation-ia-paris',
  /** Pilier SEO — Formation IA à Paris (présentiel BTP) */
  formationIaParis: '/formation-ia-paris',
  /** Hub zones IDF — 8 départements (pilier Île-de-France) */
  formationIaBtpIdfZones: '/formation-ia-btp-ile-de-france',
  /** @deprecated Alias Paris — 308 → `formationIaParis` */
  formationIaBtpParis: '/formation-ia-paris',
  /** Essonne (91) — canon département (villes Morangis/Longjumeau → 301) */
  formationIaBtpEssonne91: '/formation-ia-btp-essonne-91',
  /** @deprecated Doorway — 301 → `formationIaBtpEssonne91` */
  formationMorangis: '/formation-ia-btp-essonne-91',
  /** @deprecated Doorway — 301 → `formationIaBtpEssonne91` */
  formationLongjumeau: '/formation-ia-btp-essonne-91',
  formationIleDeFrance: '/formation-ia-btp-ile-de-france',
  /** Métropoles — intra-entreprise sur demande (pas d’inter publié hors IDF). */
  formationIaBtpBordeaux: '/formation-ia-btp-bordeaux',
  formationIaBtpLyon: '/formation-ia-btp-lyon',
  formationIaBtpNantes: '/formation-ia-btp-nantes',
  formationIaBtpRennes: '/formation-ia-btp-rennes',
  /** Landing SEO / E-E-A-T — formateur IA BTP (Laure Olivié) */
  formateurIaBtp: '/formateur-ia-btp',
  formationYvelines: '/formation-ia-btp-yvelines-78',
  /** Page SEO locale Saint-Quentin-en-Yvelines (CA SQY, 78) */
  /** Canonique Yvelines (78) — ancienne URL SQY en 301. */
  formationSaintQuentinYvelines: '/formation-ia-btp-yvelines-78',
  /** Landing SEO local Yvelines (78) — pilier (l'ancien `/formation-ia-btp-yvelines` redirige en 308) */
  formationIABTPYvelines: '/formation-ia-btp-yvelines-78',
  /** Alias historique — même URL que `formationIaParis` */
  formationIaBtpParis75: '/formation-ia-paris',
  /** Pages pilier SEO par département Île-de-France (+77) */
  formationIaBtpYvelines78: '/formation-ia-btp-yvelines-78',
  formationIaBtpSeineEtMarne77: '/formation-ia-btp-seine-et-marne-77',
  formationIaBtpHautsDeSeine92: '/formation-ia-btp-hauts-de-seine-92',
  formationIaBtpSeineSaintDenis93: '/formation-ia-btp-seine-saint-denis-93',
  formationIaBtpValDeMarne94: '/formation-ia-btp-val-de-marne-94',
  formationIaBtpValDoise95: '/formation-ia-btp-val-doise-95',

  // Tier 2 — Cas d'usage (ex-/formation-ia-artisans-btp → 301 dirigeant PME)
  /** @deprecated Alias — préférer `chatgptPmeBatiment`. */
  chatgptArtisans: '/formations/ia-batiment-travaux-publics',
  chatgptPmeBatiment: '/formations/ia-batiment-travaux-publics',
  /** Landing SEO — formation IA travaux publics */
  formationIaTravauxPublics: '/formation-ia-travaux-publics',
  iaDevis: '/ia-devis-batiment',
  /** Méthode transactionnelle — analyser un DCE (CCTP, CCAP, RC) avec l'IA */
  iaAnalyseDce: '/ia-analyse-dce-btp',
  /** Veille appels d'offres travaux + archi/ingé (BOAMP, TED, DECP) */
  appelsOffres: '/appels-offres',
  appelsOffresTravaux: '/appels-offres/travaux',
  appelsOffresArchiInge: '/appels-offres/architecture-ingenierie',
  appelsOffresSources: '/appels-offres/sources',
  appelsOffresArchives: '/appels-offres/archives',
  appelsOffresBarometreIdf: '/appels-offres/barometre-ile-de-france',

  /** Méthode — rédiger un CCTP (maîtrise d’œuvre) avec l’IA */
  iaRedactionCctp: '/ia-redaction-cctp',
  /** Méthode — comparatif des offres et RAO (maîtrise d’œuvre) */
  iaAnalyseOffresMoe: '/ia-analyse-offres-moe',
  /** Méthode — DPGF, quantitatifs et croisement CCTP / métré */
  iaDpgfQuantitatifs: '/ia-dpgf-quantitatifs',
  /** Méthode transactionnelle — rédiger un mémoire technique BTP avec l'IA */
  iaMemoireTechnique: '/blog/ia-memoire-technique-appel-offres-guide-2026',
  /** Méthode transactionnelle — comptes rendus de chantier avec l'IA */
  iaCompteRenduChantier: '/ia-compte-rendu-chantier',
  /** Canonique SEO — formation IA conducteur de travaux */
  iaConducteurTravaux: '/formation-ia-conducteur-de-travaux',
  /** Alias canonique — même URL que `formationConducteurTravaux` */
  iaCDT: '/formation-ia-conducteur-de-travaux',
  /** Landing SEO — métreur & économiste de la construction (DPGF, DQE, métrés) */
  formationIaMetreurEconomisteConstruction: '/formation-ia-metreur-economiste-construction',
  /** Landing SEO — bureau d'études BTP (DCE, exigences, clarifications) */
  formationIaBureauEtudesBtp: '/formation-ia-bureau-etudes-btp',
  /** Fiche SEO — formation IA conducteur de travaux BTP */
  formationConducteurTravaux: '/formation-ia-conducteur-de-travaux',
  /** Fiche SEO — formation IA chargé d'affaires BTP */
  formationChargeAffairesBtp: '/formation-ia-charge-affaires-btp',
  formationElectricienBtp: '/formation-ia-electricien-btp',
  formationPlombierBtp: '/formation-ia-plombier-btp',
  /**
   * Landing SEO — génie climatique / CVC / chauffagiste entreprise
   * (intention distincte de `formationPlombierBtp` : sanitaire / DTU 60)
   */
  formationIaGenieClimatiqueBtp: '/formation-ia-genie-climatique-btp',
  /**
   * Landing SEO — métallerie & serrurerie bâtiment
   * (distincte du hub thin `/formation-ia/metallerie-serrurerie` et de clôturiste / ferrailleur)
   */
  formationIaMetallerieSerrurerieBtp: '/formation-ia-metallerie-serrurerie-btp',
  /** @deprecated Doublon bois — 308 → `formationIaCharpentierBtp` */
  formationIaCharpentierMenuisierBtp: '/formation-ia-charpentier-btp',
  /** Landing métier — charpentier (DTU 31) */
  formationIaCharpentierBtp: '/formation-ia-charpentier-btp',
  /** Landing métier — menuiserie int./ext. & agencement (URL historique conservée) */
  formationIaMenuisierBtp: '/formation-ia-menuisier-btp',
  /** Alias sémantique — même URL que `formationIaMenuisierBtp` */
  formationIaMenuiserieAgencementBtp: '/formation-ia-menuisier-btp',
  /** Landing métier — couvreur zingueur */
  formationIaCouvreurBtp: '/formation-ia-couvreur-btp',
  /** Landing métier — maçon / maçonnerie gros œuvre (DTU 20.1) */
  formationIaMaconBtp: '/formation-ia-macon-btp',
  /** Landing SEO — gros œuvre (devis, DCE, suivi chantier) */
  formationIaGrosOeuvreBtp: '/formation-ia-gros-oeuvre-btp',
  /** Décideurs — ROI, pilotage IA PME/ETI bâtiment */
  /** @deprecated 301 → `formationIaDirigeantPmeBtp` */
  formationIaDirigeantBtp: '/formation-ia-dirigeant-pme-btp',
  /** Chef TPE opérationnel — devis, admin quotidien */
  formationIaDirigeantPmeBtp: '/formation-ia-dirigeant-pme-btp',
  /** RH / responsable formation — plan de formation IA BTP (distinct du guide RH et de l’intra). */
  formationIaRhResponsableFormationBtp: '/formation-ia-rh-responsable-formation-btp',
  /** Landing SEO — assistante administrative & gestion BTP (courriers, facturation, DGD, RAF) */
  formationIaAssistanteBtp: '/formation-ia-assistante-administrative-btp',
  /** Landing SEO — assistante / assistant travaux BTP (marché, PPSPS, CR, DOE) */
  formationIaAssistanteTravaux: '/formation-ia-assistante-travaux',
  /** Alias → page admin & gestion (301 depuis /formation-ia-assistante-gestion-btp) */
  formationIaAssistanteGestionBtp: '/formation-ia-assistante-administrative-btp',
  /** Alias → page admin & gestion (301 depuis /formation-ia-responsable-administratif-btp) */
  formationIaResponsableAdministratifBtp: '/formation-ia-assistante-administrative-btp',
  /** Page pilier SEO — étancheurs (partenaire CSFE) */
  formationIaEtancheur: '/formation-ia-etancheur',
  /** Cluster commande publique — pilier marché public de travaux */
  formationIaMarchePublicTravaux: '/formation-ia-marche-public-travaux',
  /** Cluster commande publique — lot étanchéité (CSFE) */
  formationIaMarchePublicEtancheite: '/formation-ia-marche-public-etancheite',
  // Variants suffixées maintenues comme cibles canoniques après dédup mai 2026
  /** Landing SEO — entreprise de carrelage / carreleur (URL conservée) */
  formationIaCarreleurBtp: '/formation-ia-carreleur-btp',
  formationIaPlatriste: '/formation-ia-plaquiste-btp',
  /** Alias sémantique plâtrerie — même URL que plaquiste */
  formationIaPlatrerieBtp: '/formation-ia-plaquiste-btp',
  /** @deprecated Doublon hub plâtrerie — 308 → `formationIaPlatriste` */
  formationIaHubPlatrerieCloisons: '/formation-ia-plaquiste-btp',
  /** Landing SEO — entreprise d’isolation (ITI / ITE / combles — aide documentaire) */
  formationIaIsolationBtp: '/formation-ia-isolation-btp',
  formationIaPeintreBatiment: '/formation-ia-peintre-btp',
  /** @deprecated Doorway — 301 → pilier `/formation-ia-btp` */
  formationIaSolierRevetements: '/formation-ia-btp',
  /** @deprecated Doorway — 301 → `formationIaTravauxPublics` */
  formationIaConducteurEnginsTp: '/formation-ia-travaux-publics',
  formationIaPaysagiste: '/formation-ia-paysagiste-btp',
  /** Landing SEO — chef de chantier travaux publics */
  formationIaChefChantierTp: '/formation-ia-chef-chantier-tp',
  /** Landing SEO — QSE & prévention BTP (aide documentaire, pas formation sécurité certifiée) */
  formationIaQsePreventionBtp: '/formation-ia-qse-prevention-btp',
  /** Landing SEO — achats & approvisionnement chantier (fournisseurs, pas chiffrage vente) */
  formationIaAchatsApprovisionnementBtp: '/formation-ia-achats-approvisionnement-btp',
  formationIaCanalisateur: '/formation-ia-canalisateur-tp',
  formationIaFerrailleurBtp: '/formation-ia-ferrailleur-btp',
  formationIaVitrierBtp: '/formation-ia-vitrier-btp',
  formationIaPiscinisteBtp: '/formation-ia-pisciniste-btp',
  formationIaCloturisteBtp: '/formation-ia-cloturiste-btp',
  formationIaGeometreTp: '/formation-ia-geometre-tp',
  formationIaMaconPaysagisteBtp: '/formation-ia-macon-paysagiste-btp',
  /** Canonique SEO — formation IA conducteur de travaux */
  formationIaConducteurTravauxLanding: '/formation-ia-conducteur-de-travaux',
  /** Landing catalogue PME (hors les sessions catalogue Les bases de l’IA à application métier) */
  /** @deprecated 301 → `formationIaDirigeantPmeBtp` */
  formationPmeBtp: '/formation-ia-dirigeant-pme-btp',

  /** Page présentation BeWork (formation créer avec l’IA) — site officiel : bework.fr */
  bework: '/bework',
  /** Programme PDF BeWork — parcours 7 h */
  pdfProgrammeBework7h: '/bework/programme-bework-parcours-7h.pdf',
  /** Programme PDF BeWork — parcours 14 h */
  pdfProgrammeBework14h: '/bework/programme-bework-parcours-14h.pdf',
  /** Point d'entrée indexable vers l'espace apprenant OFC (stagiaires) */
  formationPlateforme: '/formations/plateforme',
  /** Espace apprenant LMS (après connexion) */
  espaceApprenant: '/espace-apprenant',
  /** Bibliothèque de supports LMS (privé, hors SEO) */
  espaceApprenantSupports: '/espace-apprenant/supports',
  /** Extranet formateurs indépendants (privé, hors SEO) */
  /** Entrée extranet — redirige vers Mes interventions. */
  espaceFormateurs: '/espace-formateurs',
  espaceFormateursConnexion: '/espace-formateurs/connexion',
  /** @deprecated → documents (redirect 308) */
  espaceFormateursProfil: '/espace-formateurs/profil',
  espaceFormateursDocuments: '/espace-formateurs/documents',
  espaceFormateursCharte: '/espace-formateurs/charte',
  /** @deprecated → supports (redirect 308) */
  espaceFormateursProgrammes: '/espace-formateurs/programmes',
  espaceFormateursSupports: '/espace-formateurs/supports',
  espaceFormateursKits: '/espace-formateurs/kits',
  espaceFormateursInterventions: '/espace-formateurs/interventions',
  /** @deprecated → interventions (redirect 308) */
  espaceFormateursAgenda: '/espace-formateurs/agenda',
  /** @deprecated → conformité (redirect 308) */
  espaceFormateursQualite: '/espace-formateurs/qualite',
  espaceFormateursConformite: '/espace-formateurs/conformite',
  /** Connexion espace apprenant LMS (indexable SEO/GEO) */
  authConnexion: '/auth/connexion',
  /** Hub : client / formateur extranet / admin (noindex) */
  authPortail: '/auth/portail',
  /** Espace productivité personnel apprenant (privé) */
  monEspace: '/mon-espace',
  monEspaceAgenda: '/mon-espace/agenda',
  monEspaceTaches: '/mon-espace/taches',
  monEspaceNotes: '/mon-espace/notes',
  monEspaceRessources: '/mon-espace/ressources',
  monEspaceFavoris: '/mon-espace/favoris',
  /** Entrée connexion administrateur / formateur (noindex) */
  accesAdmin: '/acces-admin',
  /** Espace productivité personnel admin / formateur (privé, hors SEO) */
  /** Candidatures emploi / consultant (admin, accès restreint) */
  adminCandidatures: '/admin/candidatures',
  /** Pipeline entretiens formateurs (admin, hors extranet formateurs) */
  adminRecrutement: '/admin/recrutement/candidats',
  /** @deprecated Ancienne URL planning créneaux — redirigée vers candidats */
  adminRecrutementPlanning: '/admin/recrutement/candidats',
  adminRecrutementCandidats: '/admin/recrutement/candidats',
  /** Extranet formateurs — pilotage admin */
  adminFormateurs: '/admin/formateurs',
  adminFormateursCharte: '/admin/formateurs/charte',
  adminFormateursProgrammes: '/admin/formateurs/programmes',
  adminFormateursSupports: '/admin/formateurs/supports',
  adminKitsFormateurs: '/admin/kits-formateurs',
  adminPecOpco: '/admin/pec-opco',
  adminFormateursPlanning: '/admin/formateurs/planning',
  adminFormateursQualite: '/admin/formateurs/qualite',
  adminMonEspace: '/admin/mon-espace',
  adminMonEspaceAgenda: '/admin/mon-espace/agenda',
  adminMonEspaceNotes: '/admin/mon-espace/notes',
  adminMonEspaceTaches: '/admin/mon-espace/taches',
  adminMonEspaceFavoris: '/admin/mon-espace/favoris',
  adminMonEspaceRessources: '/admin/mon-espace/ressources',
  adminMonEspaceSuivi: '/admin/mon-espace/suivi-administratif',
  adminMonEspaceListes: '/admin/mon-espace/listes',
  /** Mini-CRM prospection B2B (admin only) */
  adminProspection: '/admin/prospection',
  adminProspectionProspects: '/admin/prospection/prospects',
  adminProspectionEntreprises: '/admin/prospection/entreprises',
  adminProspectionCampagnes: '/admin/prospection/campagnes',
  adminProspectionEmails: '/admin/prospection/emails',
  adminProspectionRelances: '/admin/prospection/relances',
  adminProspectionModeles: '/admin/prospection/modeles',
  adminProspectionAnnuaires: '/admin/prospection/annuaires',
  /** Cockpit opérationnel — sessions de formation */
  adminSessions: '/admin/sessions',
  adminSessionsNouvelle: '/admin/sessions/nouvelle',
  adminSessionsDashboard: '/admin/sessions/tableau-de-bord',
  adminSessionsEntreprises: '/admin/sessions/entreprises',
  /** Cockpit satisfaction & avis Google (sessions opérationnelles) */
  adminSatisfaction: '/admin/satisfaction',
  diagnostic: '/diagnostic-ia-btp',
  outilsIaBtp: '/outils-ia-btp',
  /** Page de présentation des outils IA — hors SEO, lien partageable non indexé */
  mesOutilsIa: '/mes-outils-ia-btp',
  mesOutilsIaDiagnostic: '/mes-outils-ia-btp/diagnostic',
  adminMesOutilsIa: '/admin/mes-outils-ia',
  /** Sélecteur interactif — cas d'usage IA par métier BTP */
  casUsageIaMetierBtp: '/outils/cas-usage-ia-btp',
  /** Prototype noindex — test rapprochement devis / DTU (charte rapport BeWork) */
  verificationDtuBeworkTest: '/outils/verification-dtu-bework',
  /** Démo interne noindex — reconstitution visuelle type home fédérale BTP (Cursor) */
  demoCursorFfbHome: '/outils/demo-cursor-vitrine-ffb',
  /** Ancien chemin démo (redirigé) */
  demoCursorFfbHomeLegacy: '/demo/cursor-ffb-home',
  checklist: '/checklist-ia-btp',
  /** Landing — 5 skills Claude gratuits BTP (ZIP téléchargeables) */
  skillsClaudeBtp: '/skills-claude-btp',
  /** Pack ZIP — 5 skills Claude BTP + LISEZ-MOI */
  skillsClaudeBtpPackComplet: '/skills/skills-claude-btp-pack-complet.zip',
  /** Landing — tutoriel + 6 skills ChatGPT BTP */
  skillsChatgptBtp: '/skills-chatgpt-btp',
  /** Pack ZIP — 6 skills ChatGPT BTP complémentaires */
  skillsChatgptBtpPackComplet: '/skills/chatgpt/skills-chatgpt-btp-pack-complet.zip',
  /** Tutoriel PDF — créer un Skill ChatGPT pour le BTP */
  pdfTutorielSkillsChatgptBtp: '/ressources/pdf/tutoriel-skills-chatgpt-btp-laure-olivie.pdf',
  /** Carrousel PDF — créer un skill ChatGPT et Claude (v5) */
  pdfCarrouselCreerSkillChatgptClaudeBtp:
    '/ressources/pdf/carrousel-creer-skill-chatgpt-claude-btp.pdf',
  /** Tutoriel SEO — créer un skill ChatGPT et Claude pour le BTP */
  ressourcesCreerSkillChatgptClaudeBtp: '/ressources/creer-skill-chatgpt-claude-btp',
  /** Lead magnet — 3 skills Claude AI BTP (fichier texte) */
  downloadClaudeSkillsBtp: '/downloads/3-skills-claude-ai-btp.txt',
  /** @deprecated Préférer `financement` (hub) ou `financementConstructys` (détail Constructys). */
  financement100: '/financement-constructys-formation-ia-btp',
  /** @deprecated Hub 301 → `casClients`. Ne pas lier en navigation ; fiches filles inchangées. */
  etudesCasHub: '/etudes-de-cas',
  /** Retours d’interventions et ateliers IA BTP (écoles, entreprises, fédérations). */
  retoursFormations: '/retours-formations',
  retoursFormationsEstpEdubim2026: '/retours-formations/estp-edubim-2026',
  etudesCasFfbCsfe: '/etudes-de-cas/ffb-csfe',
  etudesCasCrVocalChantier: '/etudes-de-cas/compte-rendu-vocal-chantier-btp',
  etudesCas: '/etudes-de-cas/ffb-csfe',
  /** Hub cas clients formation IA BTP (9 fiches anonymisées). */
  casClients: '/cas-clients',
  casClientMaconnerieEssonne: '/cas-clients/ia-entreprise-maconnerie-essonne',
  casClientMaitriseOeuvreTce: '/cas-clients/ia-maitrise-oeuvre-tce-agencement',
  casClientMoexLogements: '/cas-clients/ia-moex-logements-collectifs',
  casClientAdministratifEssonne: '/cas-clients/ia-administratif-chantier-essonne',
  casClientEtancheite: '/cas-clients/ia-fonctions-support-etancheite',
  casClientAoMonumentHistorique: '/cas-clients/ia-appels-offres-monument-historique',
  casClientNiveau1ValDOise: '/cas-clients/ia-niveau-1-entreprise-val-d-oise',
  casClientMenuiserieCpbFfb: '/cas-clients/ia-menuiserie-charpente-cpb-ffb',
  casClientEntreprisesBatimentFfb: '/cas-clients/ia-entreprises-batiment-ffb',
  casUsage: '/ressources/ia-btp/10-cas-usage-concrets',
  /** Lead magnet — Guide PDF Skill IA conducteur de travaux */
  skillIaConducteurTravaux: '/ressources/guide-conducteur-de-travaux',
  /** Guide conducteur de travaux — maître (l'ancien `/ressources/guide-conducteur-travaux-ia-btp` redirige en 308) */
  guideConducteurTravauxIaBtp: '/ressources/guide-conducteur-de-travaux',
  /** PDF gratuit — Guide conducteur de travaux OFC édition 2 (62 p., Pack_CDT_OFC_V2) */
  pdfPackConducteurTravauxOfc: '/ressources/pdf/pack-conducteur-de-travaux-ofc.pdf',
  /** 20 prompts IA copiables — conducteur de travaux */
  promptsIaConducteurTravaux: '/prompts-ia-conducteur-travaux',
  /** Lead magnet — Guide Maître d'Œuvre × IA (12 missions MOE) */
  guideMaitriseOeuvreIa: '/ressources/guide-maitrise-oeuvre-ia',
  /** PDF gratuit — Guide MOE × IA OFC */
  pdfGuideMoeIa: '/ressources/pdf/guide-moe-ia.pdf',
  /** Lead magnet — Guide des Assistants Travaux OFC (12 missions marché) */
  guideAssistantsTravauxOfc: '/ressources/guide-assistants-travaux-ofc',
  /** PDF gratuit — Guide Assistants Travaux OFC (~21 p.) */
  pdfGuideAssistantsTravauxOfc: '/ressources/pdf/guide-assistants-travaux-ofc.pdf',
  /** Bibliothèque Excel — prompts IA BTP par métier (dirigeant, CDT, assistante, BE…) */
  bibliothequePromptsBtpParMetier: '/ressources/bibliotheque-prompts-btp-par-metier',
  /** Fichier Excel gratuit — bibliothèque prompts BTP par métier */
  xlsxBibliothequePromptsBtpParMetier:
    '/ressources/xlsx/bibliotheque-prompts-btp-par-metier.xlsx',
  /** Lead magnet — Guide pratique Claude BTP OFC (Projets, Skills, MCP, Cowork) */
  guideClaudeBtpOfc: '/ressources/guide-claude-btp-ofc',
  /** PDF gratuit — Guide Claude BTP OFC (édition 2026) */
  pdfGuideClaudeBtpOfc: '/ressources/pdf/guide-claude-btp-ofc.pdf',
  /** Guide gratuit conducteur de travaux — Claude (V9, page SEO) */
  guideClaudeBtpConducteur: '/ressources/guide-claude-btp',
  /** PDF — Le guide Claude BTP conducteur de travaux (V9) */
  pdfGuideClaudeBtpConducteur: '/guides/guide-claude-btp-conducteur-de-travaux.pdf',
  /** Guide gratuit conducteur de travaux — ChatGPT (V9, page SEO) */
  guideChatgptBtpConducteur: '/ressources/guide-chatgpt-btp',
  /** PDF — Le guide ChatGPT BTP conducteur de travaux (V9) */
  pdfGuideChatgptBtpConducteur: '/guides/guide-chatgpt-btp-conducteur-de-travaux.pdf',
  /** Guide IA BTP — 9 cas / 31 prompts (décembre 2026) */
  guideIaBtp: '/ressources/guide-ia-btp',
  /** PDF — Guide L'intelligence artificielle dans le BTP */
  pdfGuideIaBtp: '/guides/guide-ia-btp-laure-olivie.pdf',
  /** Lead magnet — Guide du dirigeant BTP OFC (6 leviers + 24 prompts) */
  guideDirigeantBtpOfc: '/ressources/guide-dirigeant-btp-ofc',
  /** PDF gratuit — Guide du dirigeant BTP OFC (~20 p.) */
  pdfGuideDirigeantBtpOfc: '/ressources/pdf/guide-dirigeant-btp-ofc.pdf',
  /** Lead magnet — Guide du chef de chantier OFC (6 skills Claude mobile) */
  guideChefDeChantierOfc: '/ressources/guide-chef-de-chantier-ofc',
  /** PDF gratuit — Guide du chef de chantier OFC (~13 p.) */
  pdfGuideChefDeChantierOfc: '/ressources/pdf/guide-chef-de-chantier-ofc.pdf',
  /** Lead magnet — Guide RH du BTP × IA OFC (18 cas d’usage) */
  guideRhBtpIaOfc: '/ressources/guide-rh-btp-ia-ofc',
  /** PDF gratuit — Guide RH BTP × IA OFC (~36 p.) */
  pdfGuideRhBtpIaOfc: '/ressources/pdf/guide-rh-btp-ia-ofc.pdf',
  /** Lead magnet — Guide du chargé d’affaires BTP × IA OFC (12 cas d’usage) */
  guideChargeAffairesOfc: '/ressources/guide-charge-affaires-ofc',
  /** PDF gratuit — Guide chargé d’affaires OFC (~30 p.) */
  pdfGuideChargeAffairesOfc: '/ressources/pdf/guide-charge-affaires-ofc.pdf',
  /** Lead magnet — Répondre AO BTP méthode 5 étapes (éd. 2026) */
  guideRepondreAoBtpOfc2026: '/ressources/guide-repondre-ao-btp-ofc-2026',
  /** PDF gratuit — Guide répondre AO BTP OFC 2026 (24 p., v4) */
  pdfGuideRepondreAoBtpOfc2026: '/ressources/pdf/guide-repondre-ao-btp-ofc-2026.pdf',
  /** Tuto — skill Analyse CCAP (OFC) */
  tutoSkillAnalyseCcapOfc: '/ressources/tuto-skill-analyse-ccap-ofc',
  pdfTutoSkillAnalyseCcap: '/ressources/pdf/tuto-skill-analyse-ccap-ofc.pdf',
  pdfTutoSkillAnalyseCcapOfc: '/ressources/pdf/tuto-skill-analyse-ccap-ofc.pdf',
  /** Tuto — skill Analyse CCTP (OFC) */
  tutoSkillAnalyseCctpOfc: '/ressources/tuto-skill-analyse-cctp-ofc',
  pdfTutoSkillAnalyseCctpOfc: '/ressources/pdf/tuto-skill-analyse-cctp-ofc.pdf',
  /** Landing SEO du tutoriel Skill IA (canonical vers la ressource) */
  /** @deprecated 301 → article blog Skill IA */
  guideSkillIaConducteurTravaux: '/blog/guide-skill-ia-conducteur-travaux-btp',
  /** Hub Ressources — index général (tutos, guides…) */
  ressources: '/ressources',
  /** Ancre hub — section « Tous les guides et outils ». */
  ressourcesGuidesMetiers: '/ressources#guides-metiers',
  /** Index ressources IA BTP (guides & articles) */
  ressourcesIaBtp: '/ressources/ia-btp',
  /** Bibliothèque skills Claude BTP — téléchargements .skill et .md */
  bibliothequeSkills: '/ressources/bibliotheque-skills',
  /** Index listing — tous les tutos PDF Claude & IA BTP */
  ressourcesTutos: '/ressources/tutos',
  /** Tutos Ressources OFC — pages individuelles */
  tutoMemoireTechnique: '/ressources/tuto-memoire-technique',
  tutoAnalyseDce: '/ressources/tuto-analyse-dce',
  tutoTriDceClaudeChrome: '/ressources/tuto-tri-dce-claude-chrome',
  tutoCrChantier: '/ressources/tuto-cr-chantier',
  skillCrChantierBatiment:
    '/ressources/skills/cr-chantier-batiment/cr-chantier-batiment.skill',
  tutoPpsps: '/ressources/tuto-ppsps',
  tutoDuerp: '/ressources/tuto-duerp',
  tutoConstatRetard: '/ressources/tuto-constat-retard',
  tutoDispatchBtp: '/ressources/tuto-dispatch-btp',
  tutoDoeDossierOuvragesExecutes: '/ressources/tuto-doe-dossier-ouvrages-executes',
  /** Tuto — skill pièces DIUO pour le SPS (liasse lot) */
  tutoSkillDiuoOfc: '/ressources/tuto-skill-diuo-ofc',
  /** Fichier téléchargeable — tuto skill DIUO OFC (.docx) */
  pdfTutoSkillDiuoOfc: '/ressources/pdf/tuto-skill-diuo-ofc.docx',
  /** Tuto — skill livret d'intégration (accueil sécurité / RH BTP) */
  tutoSkillLivretIntegrationOfc: '/ressources/tuto-skill-livret-integration-ofc',
  /** PDF — tuto skill livret d'intégration OFC */
  pdfTutoSkillLivretIntegrationOfc: '/ressources/pdf/tuto-skill-livret-integration-ofc.pdf',
  /** Tuto — skill mémoire de réclamation (BeWork) */
  tutoSkillMemoireReclamationBework: '/ressources/tuto-skill-memoire-reclamation-bework',
  /** PDF — tuto skill mémoire de réclamation BeWork */
  pdfTutoSkillMemoireReclamationBework:
    '/ressources/pdf/tuto-skill-memoire-reclamation-bework.pdf',
  /** Tuto — skill recouvrement & retenue de garantie (OFC) */
  tutoSkillRecouvrementRgOfc: '/ressources/tuto-skill-recouvrement-rg-ofc',
  /** Word — tuto skill recouvrement & RG OFC */
  pdfTutoSkillRecouvrementRgOfc: '/ressources/pdf/tuto-skill-recouvrement-rg-ofc.docx',
  /** Tuto — skill planning chantier (OFC) */
  tutoSkillPlanningOfc: '/ressources/tuto-skill-planning-ofc',
  /** PDF — tuto skill planning chantier OFC */
  pdfTutoSkillPlanningOfc: '/ressources/pdf/tuto-skill-planning-ofc.pdf',
  /** Tuto — skill DC4 déclaration de sous-traitance (OFC) */
  tutoSkillDc4Ofc: '/ressources/tuto-skill-dc4-ofc',
  /** PDF — tuto skill DC4 OFC */
  pdfTutoSkillDc4Ofc: '/ressources/pdf/tuto-skill-dc4-ofc.pdf',
  /** Tuto — skill SOGED (gestion des déchets de chantier) */
  tutoSkillSogedOfc: '/ressources/tuto-skill-soged-ofc',
  /** PDF — tuto skill SOGED OFC */
  pdfTutoSkillSogedOfc: '/ressources/pdf/tuto-skill-soged-ofc.pdf',
  /** Tuto — skill préparation RDV client (OFC) */
  tutoSkillRdvClientOfc: '/ressources/tuto-skill-rdv-client-ofc',
  /** PDF — tuto skill RDV client OFC */
  pdfTutoSkillRdvClientOfc: '/ressources/pdf/tuto-skill-rdv-client-ofc.pdf',
  /** Tuto — skill ordre de service (OFC) */
  tutoSkillOsOfc: '/ressources/tuto-skill-os-ofc',
  /** PDF — tuto skill ordre de service OFC */
  pdfTutoSkillOsOfc: '/ressources/pdf/tuto-skill-os-ofc.pdf',
  /** Tuto — skill métré Excel (quantités traçables, DPGF) */
  tutoSkillMetreExcelOfc: '/ressources/tuto-skill-metre-excel-ofc',
  /** PDF — tuto skill métré Excel OFC */
  pdfTutoSkillMetreExcelOfc: '/ressources/pdf/tuto-skill-metre-excel-ofc.pdf',
  /** Tuto — skill chiffrage de devis BTP (BPU, coefficients, TVA) */
  tutoSkillChiffrageDevisOfc: '/ressources/tuto-skill-chiffrage-devis-ofc',
  /** PDF — tuto skill chiffrage de devis OFC */
  pdfTutoSkillChiffrageDevisOfc: '/ressources/pdf/tuto-skill-chiffrage-devis-ofc.pdf',
  /** Tuto web — skill Claude pour préparer un PIC (sans PDF) */
  tutoSkillPic: '/ressources/tuto-skill-pic',
  tutoPvLeveeReserves: '/ressources/tuto-pv-levee-reserves',

  /** AO BTP — landing SEO cluster (fiche catalogue : `formationAO`) */
  repondreAoLanding: '/formations/ia-appels-offre-btp',
  /**
   * Alias historique analyse CCTP/DCE → fiche catalogue IA appels d’offres.
   * L’ancienne URL `/formations/formation-ia-cctp-analyse-dce-btp` redirige en 308.
   */
  formationIaAnalyseCctp: '/formations/ia-appels-offre-btp',
  /** Article — méthode analyse CCTP en 20 min (cluster AO/DCE) */
  blogAnalyserCctpMethode20Min: '/blog/analyser-cctp-ia-methode-complete-20-minutes',
  /** Article — analyser un CCAP avec l'IA (cluster AO/DCE) */
  blogAnalyserCcapIaBtp: '/blog/analyser-ccap-ia-btp',
  /** Alias — même article que blogAnalyserCcapIaBtp */
  blogIaAnalyseCcap: '/blog/analyser-ccap-ia-btp',
  /** Article — mémoire de réclamation BTP avec l'IA */
  blogMemoireReclamationBtpIa: '/blog/memoire-reclamation-btp-ia',
  /** Article pilier — répondre aux AO BTP avec l'IA (guide 5 étapes) */
  blogIaMemoireTechniqueAppelOffresGuide2026: '/blog/ia-memoire-technique-appel-offres-guide-2026',
  /** Article FAQ — mémoire technique depuis le devis */
  blogIaMemoireTechniqueDevis: '/blog/ia-memoire-technique-devis',
  /** Article FAQ — financer formation IA Constructys / Atlas (étapes) */
  blogFinancerFormationIaConstructys: '/blog/financer-formation-ia-constructys',
  blogIaCctpPlansExecution: '/blog/ia-cctp-plans-execution',
  blogIaComparerDevisOffres: '/blog/ia-comparer-devis-offres',
  blogIaCourriersMailsChantier: '/blog/ia-courriers-mails-chantier',
  blogIaDtuReglementation: '/blog/ia-dtu-reglementation',
  blogIaExcelBtp: '/blog/ia-excel-btp',
  blogIaRelancesDevisFacturesBtp: '/blog/ia-relances-devis-factures-btp',
  blogIaRechercheBoiteMail: '/blog/ia-recherche-boite-mail',
  blogFormationIaInterIntraBtp: '/blog/formation-ia-inter-intra-btp',
  blogIaBtpParOuCommencer: '/blog/ia-btp-par-ou-commencer',
  blogIaBatimentDirigeantsEquipes: '/blog/ia-batiment-dirigeants-equipes',
  blogIaTableauDeBordEcheancesBtp: '/blog/ia-tableau-de-bord-echeances-btp',
  blogIaRapportInterventionDoe: '/blog/ia-rapport-intervention-doe',
  blogIaDonneesChantierRgpd: '/blog/ia-donnees-chantier-rgpd',
  blogIaFiabiliteBtpVerifierChatgptClaude: '/blog/ia-fiabilite-btp-verifier-chatgpt-claude',
  /** @deprecated Préférer blogAnalyserCctpMethode20Min */
  blogIaAnalyseCctpMethode: '/blog/analyser-cctp-ia-methode-complete-20-minutes',
  /** @deprecated Doublon blog CCTP — 308 → `blogAnalyserCctpMethode20Min` */
  blogFormationIaCctpAnalyseDceBtp: '/blog/analyser-cctp-ia-methode-complete-20-minutes',
  /** Article — NotebookLM + Claude sur DCE (cluster AO/DCE) */
  blogAnalyseDceNotebooklm: '/blog/analyse-dce-notebooklm-claude-btp',
  /** Article — chiffrage CCTP/BPU (cluster AO/DCE) */
  /** @deprecated Article absorbé — 301 → fiche AO catalogue */
  blogChiffrageCctpBpu: '/formations/ia-appels-offre-btp',
  /** Article MDX — ChatGPT peintre bâtiment (devis, métré, relances) */
  blogChatgptPeintreBatiment: '/blog/chatgpt-peintre-batiment',
  /** Article — IA devis bâtiment et chiffrage automatisé */
  blogIaDevisBatimentChiffrageAutomatise: '/blog/ia-devis-batiment-chiffrage-automatise',
  /** Article MDX — DOE et PV de réception avec l’IA */
  blogDoePvReceptionIaBtp: '/blog/doe-pv-reception-ia-btp',
  /** Article — devis ChatGPT BTP en ~20 minutes (méthode terrain) */
  /** @deprecated 301 → article ChatGPT devis (même intention) */
  blogDevisBtpChatgpt20Minutes: '/blog/chatgpt-devis-btp-methode-2026',
  /** Article — méthode ChatGPT devis BTP pas à pas 2026 */
  blogChatgptDevisBtpMethode2026: '/blog/chatgpt-devis-btp-methode-2026',
  /** Article MDX — 7 leviers ChatGPT productivité BTP */
  blogChatgptBtp7LeviersProductivite2026: '/blog/chatgpt-btp-7-leviers-productivite-2026',
  /** Article MDX — 7 tâches administratives IA PME BTP */
  blog7TachesAdministrativesIaPmeBtp: '/blog/7-taches-administratives-ia-pme-btp',
  /** Article — comparatif ChatGPT / Claude / Gemini BTP */
  blogComparatifChatgptClaudeGeminiBtp: '/blog/comparatif-chatgpt-claude-gemini-btp',
  /** Article — 7 cas d'usage IA BTP (carrousel) */
  blog7CasUsageIaBtp: '/blog/7-cas-usage-ia-btp-chiffrage-chantier-appels-offres',
  /** Article — 5 assistants IA BTP */
  blog5AssistantsIaBtp: '/blog/5-assistants-ia-btp-chatgpt-productivite',
  /** Article — panorama Chat, Cowork, Code, Projects (généré) */
  blogClaudeAiBtp5InterfacesChatCoworkCode: '/blog/claude-ai-btp-5-interfaces-chat-cowork-code',
  /** Article — guide Claude Code / Projects / Skills / MCP */
  blogGuideClaudeIaBtpCodeProjectsSkillsMcp: '/blog/guide-claude-ia-btp-code-projects-skills-mcp',
  /** Article — exemple de mémoire technique BTP */
  blogMemoireTechniqueBtpExemple: '/blog/memoire-technique-btp-exemple',
  /** Article — compte rendu de chantier IA */
  blogCompteRenduChantierIa: '/blog/compte-rendu-chantier-ia-automatiser-gagner-temps',
  /** Article — 5 cas d'usage ChatGPT BTP (approfondissement CR / terrain) */
  blog5CasUsageChatgptBtp: '/blog/5-cas-usage-chatgpt-pme-batiment',
  /** @deprecated 301 → `blog5CasUsageChatgptBtp` */
  blog5CasUsageChatgptArtisansBtp: '/blog/5-cas-usage-chatgpt-artisans-btp',
  /** Article MDX — application relevé d'heures BTP avec l’IA (sans coder) */
  blogApplicationReleveHeuresBtp: '/blog/application-releve-heures-btp',
  /** Article MDX — planning chantier sur mesure avec l’IA */
  blogPlanningChantierSurMesureIa: '/blog/planning-chantier-sur-mesure-ia',
  /** Article MDX — PPSPS et IA (trame, précautions, validation) */
  blogPpspsIa: '/blog/ppsps-ia',
  /** Tuto — dépouillement des offres avec l'IA (MOE / consultation) */
  blogTutoDepouillementOffresIa: '/blog/tuto-depouillement-offres-ia',
  blogTutoAvenantOrdreDeServiceIa: '/blog/tuto-avenant-ordre-de-service-ia',
  /** Article — rapport journalier chantier avec photos et IA (CDT) */
  blogRapportJournalierChantierPhotosIa: '/blog/rapport-journalier-chantier-photos-ia',
  /** Article — travaux modificatifs acquéreurs et IA (MOE) */
  blogIaTravauxModificatifsAcquereurs: '/blog/ia-travaux-modificatifs-acquereurs',
  blogTutoControleSituationTravauxIa: '/blog/tuto-controle-situation-travaux-ia',
  /** Article — usages IA en maîtrise d'œuvre BTP */
  blogIaMaitriseOeuvreUsages: '/blog/ia-maitrise-oeuvre-usages',
  /** Article — méthode un skill par cas d'usage (formation IA MOE) */
  blogFormerMaitriseOeuvreIaSkills: '/blog/former-maitrise-oeuvre-ia-skills',
  /** Article dédié — Claude × maîtrise d'œuvre (12 usages, page custom) */
  blogClaudeIaMaitriseOeuvre: '/blog/claude-ia-maitrise-oeuvre',
  blogIaVisaDocumentsExecution: '/blog/ia-visa-documents-execution',
  blogIaConfidentialiteDonneesMaitriseOeuvre: '/blog/ia-confidentialite-donnees-maitrise-oeuvre',
  blogIaOprLeveeReserves: '/blog/ia-opr-levee-reserves',
  blogChatgptOuClaudeMaitriseOeuvre: '/blog/chatgpt-ou-claude-maitrise-oeuvre',
  /** Article — usages IA pour l'assistance à maîtrise d'ouvrage (AMO) */
  blogIaAmoAssistantMaitriseOuvrage: '/blog/ia-amo-assistant-maitrise-ouvrage',
  /** Tuto — skill Claude pour la maîtrise d'œuvre */
  blogTutoSkillClaudeMaitriseOeuvre: '/blog/tuto-skill-claude-maitrise-oeuvre',
  /**
   * @deprecated Alias → formationAO (IA appels d’offres). Ancienne fiche CCTP supprimée (301/308).
   * Conservé pour éviter de casser les imports ; préférer `formationAO`.
   */
  formationIaCctpAnalyseDceBtp: '/formations/ia-appels-offre-btp',

  // Pages légales & conformité
  cgv: '/cgv',
  mentionsLegales: '/mentions-legales',
  politiqueConfidentialite: '/politique-confidentialite',
  conditionsUtilisationPlugin: '/conditions-utilisation-plugin',
  reglementInterieur: '/reglement-interieur',
  /** Règlement intérieur OFC (PDF) */
  reglementInterieurPdf: '/documents/reglement-interieur-ofc.pdf',
  annuaireHandicap: '/annuaire-handicap',
  /** Annuaire contacts RHF Agefiph (PDF — janvier 2026) */
  annuaireHandicapPdf: '/documents/annuaire-handicap-agefiph-rhf-2026-01.pdf',
  /** Accessibilité & handicap — référente, processus d'accueil PSH */
  accessibiliteHandicap: '/accessibilite-handicap',
  /** Indicateur 2 Qualiopi — résultats des actions de formation */
  indicateursResultats: '/indicateurs-resultats',
  /** Réclamations et amélioration continue */
  reclamations: '/reclamations',
  /** Page certification Qualiopi (certificat PDF, vérification) */
  qualiopi: '/qualiopi',
  /** Certificat Qualiopi OFC (PDF) */
  certificatQualiopi: '/documents/certificat-qualiopi-ofc.pdf',
  /** Procédure réclamations OFC (PDF) — version 8 */
  procedureReclamationsPdf: '/documents/procedure-reclamations-ofc-v3.pdf',
  /** Livret d'accueil du stagiaire (page publique) */
  livretAccueilStagiaire: '/livret-accueil-stagiaire',
  /** Livret d'accueil du stagiaire (PDF) */
  livretAccueilStagiairePdf: '/documents/livret-accueil-stagiaire-ofc.pdf',
  /** Hub informations réglementaires Qualiopi (indicateur 1) */
  informationsReglementaires: '/informations-reglementaires',
} as const;

export function adminRecrutementCandidat(id: string): string {
  return `/admin/recrutement/candidats/${encodeURIComponent(id)}`;
}

export function adminRecrutementEvaluation(id: string, stage: 1 | 2): string {
  return `/admin/recrutement/candidats/${encodeURIComponent(id)}/evaluation/etape-${stage}`;
}

export type InternalLinkPath = (typeof LINKS)[keyof typeof LINKS];
