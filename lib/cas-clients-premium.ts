/**
 * Contenus premium des fiches `/cas-clients/[slug]` — maquette DA 12/2026.
 * Sources : programmes sur mesure (exports Teachizy / PDF internes) + `docs/cas-clients-laureolivie.md`.
 * Aucun nom d’entreprise cliente. Ne jamais inventer de durée ni de résultat.
 */
import type { CasClientPremium } from '@/lib/cas-clients';
import { LINKS } from '@/lib/internal-links';

const PROGRAMME_ANCHOR = '#programme-sur-mesure' as const;

export const CAS_CLIENT_PREMIUM_BY_SLUG: Readonly<Record<string, CasClientPremium>> = {
  'ia-moex-logements-collectifs': {
    layout: 'editorial',
    eyebrow: 'CAS CLIENT • MOEX',
    lead:
      'Une formation intra de 4 h pour préparer l’analyse de DCE, les comptes rendus de chantier et le suivi des réserves VEFA, sur les dossiers réels de l’équipe.',
    breadcrumbLabel: 'MOEX',
    heroPhotoKey: 'casClientMoexLogements2026',
    chiffresCles: [
      { value: '4 h', label: 'Formation en présentiel' },
      { value: '4', label: 'Modules métier' },
      { value: '15', label: 'Modèles d’actes MOEX' },
    ],
    enjeuxTitle: 'Les enjeux métier',
    enjeux: [
      'Surcharge liée à l’analyse de DCE volumineux (CCTP, CCAP, plans).',
      'Risques de pénalités sur la diffusion tardive des comptes rendus.',
      'Gestion complexe et litigieuse des réserves acquéreurs en livraison VEFA.',
    ],
    reponseTitle: 'La solution déployée',
    skillDefinition:
      'Un skill est une procédure enregistrée dans l’IA, avec des documents d’entrée, des consignes et un résultat attendu.',
    reponse: [
      'Formation intra-entreprise de 4 h sur Claude (Chat, Cowork, Projets).',
      'Un projet Claude par opération, avec documents de référence.',
      'Skills dédiés : analyse de DCE, CR, OS et traitement des réserves.',
    ],
    animation: {
      src: '/images/cas-clients/cas-moex-logements.mp4',
      poster: '/images/cas-clients/cas-moex-logements-poster.webp',
      alt: 'Schéma animé du suivi MOEX, de la visite de chantier au tableau des actions',
      width: 1080,
      height: 740,
      ariaLabel:
        'Schéma animé : autour du MOEX, huit étapes de suivi : DCE, dictée terrain, comptes rendus, ordres de service, réserves VEFA, échéances, tableau de suivi et validation par le MOEX.',
      title: 'De la visite de chantier au suivi des actions',
      items: [
        'DCE : analyser les pièces et repérer les obligations.',
        'Comptes rendus : transformer une dictée terrain en projet de compte rendu.',
        'Ordres de service : préparer un projet à partir du contexte du chantier.',
        'Réserves VEFA : classer par logement et par échéance.',
      ],
      note: 'Le MOEX vérifie les informations dans les pièces du marché et sur le terrain.',
    },
    programmeSurMesureHref: PROGRAMME_ANCHOR,
    formationCatalogue: {
      href: LINKS.formationIaMaitriseOeuvre,
      label: "Formation catalogue — IA et maîtrise d'œuvre",
    },
    programme: {
      title: 'Programme de formation sur mesure',
      meta: '4 heures • En intra-entreprise • En présentiel',
      distinctionCatalogue:
        'Programme sur mesure réalisé chez le client (4 modules MOEX). La formation catalogue « IA et maîtrise d’œuvre » propose un format standard (7 h) et une option intra 4 h — contenus proches, dossiers et rythme adaptés à chaque cabinet.',
      modules: [
        {
          title: 'Analyse de DCE et contrôle de cohérence',
          duree: '60 min',
          icon: 'dce',
          exercices: [
            'Cartographie d’un DCE logements collectifs (CCTP, CCAP, bordereaux).',
            'Détection des incohérences entre pièces (CCTP / plans / DPGF).',
            'Atelier : fiche de synthèse (30 points) à partir d’un DCE réel.',
          ],
          livrables: [
            'Fiche-type d’analyse DCE (30 points).',
            '10 prompts prêts à l’emploi pour interroger un dossier.',
          ],
          ressource: { href: LINKS.iaAnalyseDce, label: 'Fiche d’analyse DCE' },
        },
        {
          title: 'Comptes rendus de chantier en 10 minutes',
          duree: '60 min',
          icon: 'micro',
          exercices: [
            'Structuration d’une trame MOEX par corps d’état.',
            'Dictée vocale → transcription → mise en forme automatique.',
            'Atelier : CR de la semaine à partir de notes brutes.',
          ],
          livrables: [
            'Gabarit de CR de chantier MOEX.',
            'Prompt de transcription vocale.',
          ],
          ressource: { href: LINKS.iaCompteRenduChantier, label: 'CR de chantier avec l’IA' },
        },
        {
          title: 'Courriers, ordres de service et actes',
          duree: '60 min',
          icon: 'acte',
          exercices: [
            'Bibliothèque d’OS (démarrage, arrêt, reprise) et courriers types.',
            'Production d’un OS complet à partir d’un contexte chantier.',
            'Contrôle minimal des références CCAG et délais de notification.',
          ],
          livrables: [
            'Pack de 15 modèles d’actes (OS, courriers, avenants).',
            'Prompt générique de rédaction juridique.',
          ],
        },
        {
          title: 'Réserves, réception et suivi acquéreurs',
          duree: '60 min',
          icon: 'reserves',
          exercices: [
            'Fiche de réserve structurée (photo + dictée).',
            'Préparation d’un pré-PV de réception.',
            'Réponses TMA / GPA et plan d’action individuel.',
          ],
          livrables: [
            'Modèle de suivi des réserves et tableau GPA.',
            '8 prompts de réponses acquéreurs.',
            'Plan d’action individuel.',
          ],
        },
      ],
    },
    livrableCards: [
      {
        title: 'Projet Claude par opération',
        description:
          'Instructions et documents de référence pour chaque opération de logements collectifs.',
        icon: 'laptop',
      },
      {
        title: 'Skills métier',
        description: 'Analyse de DCE, traitement des réserves et rédaction des OS.',
        icon: 'layers',
      },
      {
        title: 'Trame CR MOEX',
        description: 'Gabarit compatible dictée vocale sur le terrain, prêt à diffuser après relecture.',
        icon: 'document',
      },
    ],
    resultatsTitle: 'Résultats observés',
    resultatsVerifies: [
      'Analyse synthétique et repérage des 16 points critiques d’un DCE en 15 minutes.',
      'Génération et envoi des comptes rendus de chantier en 10 minutes grâce à la dictée vocale sur le terrain.',
      'Traitement et traçabilité des réserves acquéreurs VEFA accélérés de 50 %.',
    ],
    resultatsCartes: [
      {
        value: '15 min',
        text: 'Analyse synthétique et repérage des 16 points critiques d’un DCE en 15 minutes.',
      },
      {
        value: '10 min',
        text: 'Génération et envoi des comptes rendus de chantier en 10 minutes grâce à la dictée vocale sur le terrain.',
      },
      {
        value: '50 %',
        text: 'Traitement et traçabilité des réserves acquéreurs VEFA accélérés de 50 %.',
      },
    ],
    ctaTitle: 'Construisons votre formation IA sur mesure',
    ctaDescription:
      'MOEX, OPC ou cabinet de maîtrise d’œuvre : une demi-journée en présentiel sur vos dossiers, en Île-de-France.',
    relatedCasSlugs: [
      'ia-maitrise-oeuvre-tce-agencement',
      'ia-administratif-chantier-essonne',
      'ia-appels-offres-monument-historique',
    ],
  },

  'ia-maitrise-oeuvre-tce-agencement': {
    eyebrow: 'CAS CLIENT • MAÎTRISE D’ŒUVRE',
    lead:
      'Cabinet de maîtrise d’œuvre TCE à Paris : environnement Claude Pro et compétences sur mesure pour CCTP, DPGF, CR et DOE.',
    breadcrumbLabel: 'Maîtrise d’œuvre TCE',
    heroPhotoKey: 'casClientMoePlansBureau2026',
    heroCaption: 'Illustration',
    chiffresCles: [
      { value: '5', label: 'Compétences Claude' },
      { value: 'CCTP', label: 'DPGF · CR · DOE' },
      { value: 'Paris', label: 'Intra présentiel (75)' },
    ],
    enjeuxTitle: 'Les enjeux métier',
    enjeux: [
      '8 à 10 heures perdues par dossier pour rédiger manuellement les CCTP et saisir les CR.',
      'Risques de non-conformité aux normes NF/DTU.',
      'Retards dans la transmission des DOE lors des OPR.',
    ],
    reponseTitle: 'La solution déployée',
    reponse: [
      'Environnement Claude Pro configuré pour le cabinet.',
      'Cinq compétences sur mesure : CCTP, DPGF, CR, planning Gantt, suivi DOE/OPR.',
      'Règle d’usage : l’IA prépare, le maître d’œuvre vérifie avant diffusion.',
    ],
    programmeSurMesureHref: PROGRAMME_ANCHOR,
    formationCatalogue: {
      href: LINKS.formationIaMaitriseOeuvre,
      label: "Formation catalogue — IA et maîtrise d'œuvre",
    },
    programme: {
      title: 'Programme de formation sur mesure',
      meta: 'Intra-entreprise • Présentiel • Compétences Claude Pro',
      distinctionCatalogue:
        'Intervention sur mesure centrée sur les pièces du cabinet (CCTP, DPGF, CR, DOE). Au catalogue, la fiche « IA et maîtrise d’œuvre » couvre un programme standard session collective / intra.',
      modules: [
        {
          title: 'Projet Claude par client / opération',
          duree: 'Atelier',
          exercices: [
            'Configuration des instructions, contrat cadre et CCTP types.',
            'Dépôt des gabarits du cabinet dans le projet.',
          ],
          livrables: ['Projet Claude opérationnel par client.'],
        },
        {
          title: 'CCTP et descriptifs',
          duree: 'Atelier',
          exercices: [
            'Premier jet de CCTP par lot à partir des documents de référence.',
            'Contrôle de cohérence CCTP / DPGF / plans.',
          ],
          livrables: ['Compétence CCTP + liste « Points à vérifier par le MOE ».'],
          ressource: { href: LINKS.iaRedactionCctp, label: 'Rédaction de CCTP avec l’IA' },
        },
        {
          title: 'CR de chantier et planning',
          duree: 'Atelier',
          exercices: [
            'CR depuis dictée et photos.',
            'Planning de chantier court avec chemin critique.',
          ],
          livrables: ['Compétences CR et planning Gantt.'],
          ressource: { href: LINKS.iaCompteRenduChantier, label: 'CR de chantier avec l’IA' },
        },
        {
          title: 'DOE / OPR et e-mails récurrents',
          duree: 'Atelier',
          exercices: [
            'Suivi de complétude DOE avant OPR.',
            'Bibliothèque de réponses (entreprises, MOA).',
          ],
          livrables: ['Compétence suivi DOE/OPR + trames e-mails.'],
        },
      ],
    },
    livrableCards: [
      {
        title: 'Environnement Claude Pro',
        description: 'Espace de travail configuré pour le cabinet, prêt à l’emploi.',
        icon: 'laptop',
      },
      {
        title: '5 compétences métier',
        description: 'CCTP, DPGF, CR de chantier, planning Gantt, suivi DOE/OPR.',
        icon: 'competences',
      },
      {
        title: 'Règles de contrôle',
        description: 'Citer les sources, ne jamais inventer norme, quantité ou prix.',
        icon: 'reperes',
      },
    ],
    resultatsTitle: 'Résultat mesuré',
    resultatsVerifies: [
      'Rédaction des CCTP par lot divisée par 3 (passage de 8 h à 2 h 30 par dossier).',
      'Diffusion des comptes rendus de chantier sous 24 h (moins de 15 minutes de mise en forme post-visite).',
      'Complétude du DOE portée à 100 % dès la réception des ouvrages.',
    ],
    ctaTitle: 'Construisons votre formation IA sur mesure',
    ctaDescription:
      'Cabinets de maîtrise d’œuvre et bureaux d’études : une session en présentiel sur vos pièces, en Île-de-France.',
    relatedCasSlugs: [
      'ia-moex-logements-collectifs',
      'ia-appels-offres-monument-historique',
      'ia-fonctions-support-etancheite',
    ],
  },

  'ia-fonctions-support-etancheite': {
    eyebrow: 'CAS CLIENT • ÉTANCHÉITÉ',
    lead:
      'Structurer les usages de l’IA et simplifier la gestion administrative d’une entreprise spécialisée dans l’étanchéité des toitures-terrasses.',
    breadcrumbLabel: 'Étanchéité',
    heroPhotoKey: 'casClientEtancheiteToiture2026',
    heroCaption: 'Illustration',
    chiffresCles: [
      { value: '7 h', label: 'Formation en présentiel' },
      { value: '4 modules', label: 'Ateliers métier' },
      { value: '6', label: 'Participants fonctions support' },
    ],
    enjeuxTitle: 'Les enjeux métier',
    enjeux: [
      'Gestion administrative chronophage.',
      'Relances clients et courriers aux sous-traitants.',
      'Suivi des visas de la maîtrise d’œuvre.',
      'Encadrement des usages de l’IA (confidentialité, fiabilité).',
    ],
    reponseTitle: 'La solution déployée',
    reponse: [
      'Journée intra de 7 h sur ChatGPT Plus et Claude Pro.',
      'Littératie IA (AI Act), méthode de prompt et charte de confidentialité.',
      'Un assistant IA par poste, testé sur une tâche réelle.',
    ],
    programmeSurMesureHref: PROGRAMME_ANCHOR,
    formationCatalogue: {
      href: LINKS.formationAssistantsIaPersonnalisesBtp,
      label: 'Formation catalogue — Assistants IA personnalisés BTP',
    },
    programme: {
      title: 'Programme de formation sur mesure',
      meta: '7 heures • En intra-entreprise • En présentiel',
      distinctionCatalogue:
        'Programme sur mesure pour les fonctions support d’une entreprise d’étanchéité. Au catalogue, « Assistants IA personnalisés » et « Les bases de l’IA » couvrent des formats standards session collective / intra.',
      modules: [
        {
          title: 'Littératie IA et cadre AI Act',
          duree: '1 h 15',
          exercices: [
            'Forces, limites et hallucinations des assistants.',
            'Données à protéger (RGPD). Règlement européen sur l’IA (art. 4) : agir pour que le personnel sache se servir de l’IA.',
          ],
          livrables: ['Repères d’usage responsable formalisés.'],
        },
        {
          title: 'Fonctionnalités clés de ChatGPT et de Claude',
          duree: '1 h 45',
          exercices: [
            'Projects, Skills, création de fichiers Word/Excel/PDF.',
            'Même tâche testée sur les deux outils (courrier, synthèse de CR).',
          ],
          livrables: ['Panorama pratique des fonctionnalités clés.'],
        },
        {
          title: 'Bien prompter — de la demande floue au résultat fiable',
          duree: '1 h 45',
          exercices: [
            'Méthode rôle / contexte / consignes / format / vérification.',
            'Réécriture de demandes réelles (courrier, relance, CR).',
          ],
          livrables: ['3 à 5 prompts validés par participante.'],
        },
        {
          title: 'Créer son assistant IA métier',
          duree: '2 h 15',
          exercices: [
            'Configuration selon le poste (travaux, compta, DAF).',
            'Dépôt des modèles et test sur une tâche réelle.',
          ],
          livrables: ['Un assistant métier configuré et testé.'],
        },
      ],
    },
    livrableCards: [
      {
        title: 'Charte de confidentialité',
        description: 'Règles pour encadrer les usages et limiter les risques liés aux données.',
        icon: 'charte',
      },
      {
        title: 'Assistants par poste',
        description: 'Instructions et cas pratiques adaptés aux tâches administratives.',
        icon: 'competences',
      },
      {
        title: 'Repères d’usage responsable',
        description: 'Vérifier les productions de l’IA et identifier les informations à ne pas transmettre.',
        icon: 'reperes',
      },
    ],
    resultatsTitle: 'Résultat mesuré',
    resultatsVerifies: [],
    usageResponsable: {
      title: 'Usage responsable de l’IA',
      intro:
        'La session rappelle des règles opérationnelles. Elles ne constituent pas une attestation de conformité au RGPD ni au règlement (UE) 2024/1689 (AI Act).',
      points: [
        'Règles de confidentialité formalisées dans une charte interne.',
        'Minimisation des données personnelles transmises aux outils.',
        'Anonymisation lorsque cela est pertinent.',
        'Vérification humaine systématique avant envoi ou archivage.',
      ],
      disclaimer:
        'La formation et la charte interne aident à cadrer les usages ; elles ne remplacent pas un conseil juridique, un DPO ou un audit de conformité.',
    },
    ctaTitle: 'Construisons votre formation IA sur mesure',
    ctaDescription:
      'Formez vos fonctions support aux usages concrets de l’IA, en présentiel en Île-de-France.',
    relatedCasSlugs: [
      'ia-administratif-chantier-essonne',
      'ia-niveau-1-entreprise-val-d-oise',
      'ia-entreprise-maconnerie-essonne',
    ],
  },

  'ia-appels-offres-monument-historique': {
    eyebrow: 'CAS CLIENT • PATRIMOINE',
    lead:
      'Sécuriser le chiffrage et accélérer les mémoires techniques sur des marchés de restauration du patrimoine et monuments historiques.',
    breadcrumbLabel: 'Patrimoine MH',
    heroPhotoKey: 'casClientPatrimoineMh2026',
    heroCaption: 'Illustration',
    chiffresCles: [
      { value: '4 h', label: 'Formation en présentiel' },
      { value: '4 modules', label: 'Ateliers métier' },
      { value: '9', label: 'Critères Go/No Go' },
    ],
    enjeuxTitle: 'Les enjeux métier',
    enjeux: [
      'Pertes de marge dues à l’oubli de sujétions techniques au chiffrage des DPGF.',
      'Temps excessif consacré aux mémoires techniques sur consultations complexes.',
      'Besoin de décider Go/No Go avant d’engager des dizaines d’heures d’études.',
    ],
    reponseTitle: 'La solution déployée',
    reponse: [
      'Formation intra de 4 h : analyse DCE, grille Go/No Go, mémoire technique.',
      'Détection des clauses contractuelles à risque (CCAP/CCTP).',
      'Travail en sous-groupes sur DCE d’exercice puis consultation réelle.',
    ],
    programmeSurMesureHref: PROGRAMME_ANCHOR,
    formationCatalogue: {
      href: LINKS.formationAO,
      label: "Formation catalogue — IA et appels d'offres BTP",
    },
    programme: {
      title: 'Programme de formation sur mesure',
      meta: '4 heures • En intra-entreprise • En présentiel',
      distinctionCatalogue:
        'Programme sur mesure orienté patrimoine / monuments historiques. Au catalogue, « IA et appels d’offres BTP » propose le format standard analyse DCE · Go/No Go · mémoire technique.',
      modules: [
        {
          title: 'Analyser un DCE patrimoine',
          duree: '≈ 50–60 min',
          exercices: [
            'Skill d’analyse et travail en sous-groupes sur un DCE d’exercice.',
            'Auto-évaluation de la production (IA en rôle d’évaluateur).',
          ],
          livrables: ['Fiche d’analyse DCE (informations critiques).'],
          ressource: { href: LINKS.iaAnalyseDce, label: 'Analyse de DCE avec l’IA' },
        },
        {
          title: 'Go/No Go et rentabilité',
          duree: 'Atelier',
          exercices: [
            'Grille collective à 9 critères pondérés sur 100 points.',
            'Top 5 des clauses CCAP qui pèsent sur la marge.',
          ],
          livrables: ['Grille Go/No Go à 9 critères.'],
        },
        {
          title: 'Mémoire technique',
          duree: 'Atelier',
          exercices: [
            'Trois variantes de plan.',
            'Rédaction de la section méthodologie avec relecture humaine.',
          ],
          livrables: ['Section méthodologie rédigée et trame de mémoire.'],
        },
        {
          title: 'Ancrage et consultation réelle',
          duree: 'Atelier',
          exercices: [
            'Bibliothèque de prompts et règles de confidentialité.',
            'Application à une consultation en cours.',
          ],
          livrables: ['Bibliothèque de prompts · plan d’action à 30 jours.'],
        },
      ],
    },
    livrableCards: [
      {
        title: 'Grille Go/No Go',
        description: 'Décider avant de chiffrer, sur 9 critères pondérés.',
        icon: 'reperes',
      },
      {
        title: 'Clauses à risque',
        description: 'Méthode de détection des clauses CCAP/CCTP pénalisantes.',
        icon: 'layers',
      },
      {
        title: 'Trame mémoire technique',
        description: 'Structure accélérée, avec relecture humaine pour la conformité DTU.',
        icon: 'document',
      },
    ],
    resultatsTitle: 'Résultat mesuré',
    resultatsVerifies: [
      'Décision Go/No Go prise en 30 minutes, évitant des dizaines d’heures de chiffrage à fonds perdus.',
      'Identification systématique avant remise des offres des 5 clauses les plus pénalisantes (intempéries, pénalités, révision de prix).',
      'Temps de rédaction du mémoire technique réduit de 90 %, avec relecture humaine pour la conformité technique aux DTU.',
    ],
    ctaTitle: 'Construisons votre formation IA sur mesure',
    ctaDescription:
      'Études de prix, chargés d’affaires et dirigeants : une demi-journée sur vos consultations, en présentiel.',
    relatedCasSlugs: [
      'ia-maitrise-oeuvre-tce-agencement',
      'ia-moex-logements-collectifs',
      'ia-entreprise-maconnerie-essonne',
    ],
  },

  'ia-entreprise-maconnerie-essonne': {
    eyebrow: 'CAS CLIENT • GROS ŒUVRE',
    lead:
      'Harmoniser les écrits et accélérer les études de prix grâce à des projets Claude métiers et un guide de rédaction interne.',
    breadcrumbLabel: 'Maçonnerie (91)',
    heroPhotoKey: 'casClientMaconnerieEssonne2026',
    heroCaption: 'Illustration',
    chiffresCles: [
      { value: '2', label: 'Sessions intra' },
      { value: '4', label: 'Projets Claude métiers' },
      { value: '91', label: 'Essonne — présentiel' },
    ],
    enjeuxTitle: 'Les enjeux métier',
    enjeux: [
      'Disparités de style et de rigueur juridique dans les écrits clients et MOA.',
      'Temps d’étude de prix trop long sur les pièces écrites et les variantes.',
      'Besoin d’outils communs à toute l’équipe (pas d’usage « au coup par coup »).',
    ],
    reponseTitle: 'La solution déployée',
    reponse: [
      'Parcours sur mesure en 2 sessions (fondamentaux puis assistants).',
      'Projets Claude métiers : Devis, Chantier, Administratif, Direction.',
      'Guide de rédaction interne avec consignes et formules types.',
    ],
    programmeSurMesureHref: PROGRAMME_ANCHOR,
    formationCatalogue: {
      href: LINKS.formationMaitriserClaudeAiBtp,
      label: 'Formation catalogue — Maîtriser Claude AI pour le BTP',
    },
    programme: {
      title: 'Programme de formation sur mesure',
      meta: '2 sessions • En intra-entreprise • En présentiel',
      distinctionCatalogue:
        'Parcours sur mesure pour une entreprise de gros œuvre / maçonnerie. Au catalogue : « Les bases de l’IA » puis « Maîtriser Claude AI pour le BTP ».',
      modules: [
        {
          title: 'Fondamentaux IA pour le BTP',
          duree: '4 h (session 1)',
          exercices: [
            'Création et configuration des comptes, méthode CRAFT.',
            'Cas bureau et chantier : emails, synthèse CCTP, réponses aux réclamations.',
            'Traitement d’un cas réel de l’entreprise.',
          ],
          livrables: ['Fiche mémo « Mes 10 prompts BTP essentiels ».'],
        },
        {
          title: 'Assistants et projets Claude métiers',
          duree: '4 h (session 2)',
          exercices: [
            'Projects alimentés avec modèles de devis, procédures et charte.',
            'Un assistant / projet par poste (devis, CR, emails, administratif).',
          ],
          livrables: [
            'Projets Claude : Devis, Chantier, Administratif, Direction.',
            'Guide de rédaction interne.',
          ],
        },
      ],
    },
    livrableCards: [
      {
        title: 'Projets Claude métiers',
        description: 'Devis, chantier, administratif et direction — contexte partagé.',
        icon: 'laptop',
      },
      {
        title: 'Guide de rédaction',
        description: 'Consignes et formules types pour harmoniser les écrits.',
        icon: 'document',
      },
      {
        title: 'Trames chantier',
        description: 'PPSPS, DOE et fiches qualité prêts à pré-remplir.',
        icon: 'layers',
      },
    ],
    resultatsTitle: 'Résultat mesuré',
    resultatsVerifies: [
      'Harmonisation complète du ton des courriers et réponses aux réclamations clients.',
      'Temps d’analyse des dossiers de consultation (CCTP/CCAP) réduit de 40 % par les chargés d’affaires.',
      'Pré-remplissage accéléré des documents administratifs de chantier (PPSPS, DOE, fiches qualité).',
    ],
    ctaTitle: 'Construisons votre formation IA sur mesure',
    ctaDescription:
      'Dirigeants, conducteurs de travaux et fonctions support : un parcours intra en présentiel en Île-de-France.',
    relatedCasSlugs: [
      'ia-administratif-chantier-essonne',
      'ia-niveau-1-entreprise-val-d-oise',
      'ia-entreprises-batiment-ffb',
    ],
  },

  'ia-administratif-chantier-essonne': {
    eyebrow: 'CAS CLIENT • ADMINISTRATIF',
    lead:
      'Sept collaborateurs aux profils très différents passent à la pratique : devis, CR, PV de réception et assistant IA d’entreprise.',
    breadcrumbLabel: 'Administratif chantier',
    heroPhotoKey: 'casClientAdminChantier2026',
    heroCaption: 'Illustration',
    chiffresCles: [
      { value: '8 h', label: '2 × 4 h en présentiel' },
      { value: '7', label: 'Collaborateurs formés' },
      { value: '2', label: 'Sessions avec intersession' },
    ],
    enjeuxTitle: 'Les enjeux métier',
    enjeux: [
      'Besoin d’un socle commun d’usage de l’IA, puis d’usages par métier.',
      'Documents administratifs chronophages : devis, CR, PV, courriers.',
      'Profils hétérogènes : direction, chantier, études, géomètre.',
    ],
    reponseTitle: 'La solution déployée',
    reponse: [
      'Formation intra en 2 × 4 h avec travail intersession.',
      'Fondamentaux, méthode de prompt et ateliers sur documents réels.',
      'Session 2 : prompts par profil et assistant IA de l’entreprise.',
    ],
    programmeSurMesureHref: PROGRAMME_ANCHOR,
    formationCatalogue: {
      href: LINKS.formationConduiteTravauxSuiviChantier,
      label: 'Formation catalogue — IA et conduite de travaux',
    },
    programme: {
      title: 'Programme de formation sur mesure',
      meta: '8 heures (2 × 4 h) • En intra-entreprise • En présentiel',
      distinctionCatalogue:
        'Programme sur mesure multi-profils avec intersession. Au catalogue, « IA et conduite de travaux » et le module administratif de chantier couvrent des formats standards.',
      modules: [
        {
          title: 'Fondamentaux de l’IA générative',
          duree: '45 min',
          exercices: [
            'Panorama des outils et méthode du prompt efficace.',
            'Premier prompt métier fonctionnel.',
          ],
          livrables: ['Compte configuré + premier prompt métier.'],
        },
        {
          title: 'Administratif de chantier automatisé',
          duree: '2 h',
          exercices: [
            'Devis, relances, planning, CR, PV de réception, DGD.',
            'Atelier sur documents apportés par les participants.',
          ],
          livrables: ['3 documents réels réécrits par participant.'],
          ressource: { href: LINKS.iaCompteRenduChantier, label: 'CR de chantier avec l’IA' },
        },
        {
          title: 'Exercice pratique et bilan session 1',
          duree: '1 h 15',
          exercices: [
            'Binômes sur un document métier.',
            'Devoirs intersession : tester 2 prompts sur le poste.',
          ],
          livrables: ['Top 5 des prompts de l’entreprise.'],
        },
        {
          title: 'Prompts avancés et assistant IA',
          duree: 'Session 2',
          exercices: [
            'Prompts par profil (CDT, études, direction).',
            'Création d’un assistant IA avec les modèles de l’entreprise.',
          ],
          livrables: [
            'Guide de 10 prompts par profil.',
            'Assistant IA configuré · plan d’action à 30 jours.',
          ],
        },
      ],
    },
    livrableCards: [
      {
        title: 'Documents réels retravaillés',
        description: 'CR, courrier client et PV de réception par participant.',
        icon: 'document',
      },
      {
        title: 'Guide de prompts',
        description: 'Top 5 entreprise et 10 prompts par profil métier.',
        icon: 'layers',
      },
      {
        title: 'Assistant IA entreprise',
        description: 'Configuré avec les modèles internes, prêt à réutiliser en poste.',
        icon: 'laptop',
      },
    ],
    resultatsTitle: 'Résultat mesuré',
    resultatsVerifies: [],
    ctaTitle: 'Construisons votre formation IA sur mesure',
    ctaDescription:
      'Deux demi-journées avec intersession pour ancrer les usages sur le terrain.',
    relatedCasSlugs: [
      'ia-entreprise-maconnerie-essonne',
      'ia-moex-logements-collectifs',
      'ia-fonctions-support-etancheite',
    ],
  },

  'ia-niveau-1-entreprise-val-d-oise': {
    eyebrow: 'CAS CLIENT • BASES DE L’IA',
    lead:
      'Une licence ChatGPT entreprise déjà en place : poser la méthode commune pour tous les services, en 4 h de présentiel.',
    breadcrumbLabel: 'Bases IA (95)',
    heroPhotoKey: 'casClientsHubHero2026',
    heroCaption: 'Illustration',
    chiffresCles: [
      { value: '4 h', label: 'Formation en présentiel' },
      { value: '≈ 10', label: 'Profils multi-services' },
      { value: '95', label: 'Val-d’Oise — intra' },
    ],
    enjeuxTitle: 'Les enjeux métier',
    enjeux: [
      'L’outil était déployé ; la méthode commune manquait.',
      'Chaque service doit savoir quoi demander, comment vérifier, quoi ne pas confier.',
      'Éviter les usages isolés sans règles de confidentialité.',
    ],
    reponseTitle: 'La solution déployée',
    reponse: [
      'Session Niveau 1 « Les bases de l’IA » en 4 h.',
      'Fonctionnement, limites, confidentialité, méthode CRAFT.',
      'Cas d’usage par service et plan d’action individuel.',
    ],
    programmeSurMesureHref: PROGRAMME_ANCHOR,
    formationCatalogue: {
      href: LINKS.formationIaBtpNiveau1BatimentTp,
      label: "Formation catalogue — Les bases de l'IA",
    },
    programme: {
      title: 'Programme de formation sur mesure',
      meta: '4 heures • En intra-entreprise • En présentiel',
      distinctionCatalogue:
        'Session intra calée sur le Niveau 1 catalogue « Les bases de l’IA », adaptée aux services déjà équipés d’une licence ChatGPT entreprise.',
      modules: [
        {
          title: 'Fondamentaux de l’IA pour le BTP',
          duree: '1 h',
          exercices: [
            'Panorama des outils et méthode de prompt.',
            'RGPD : données à ne jamais coller dans un outil grand public.',
          ],
          livrables: ['Fiche-mémo méthode de prompt personnalisée.'],
        },
        {
          title: 'Devis et chiffrage assistés',
          duree: '1 h',
          exercices: [
            'Description technique depuis une ligne de bordereau.',
            'Checklist des postes et scénarios de marge.',
          ],
          livrables: ['Kit de prompts devis / grilles tarifaires.'],
          ressource: { href: LINKS.iaDevis, label: "Devis bâtiment avec l'IA" },
        },
        {
          title: 'Documents réglementaires et chantier',
          duree: '1 h',
          exercices: [
            'DOE, PV de réception, CR depuis notes.',
            'Cas d’usage par service (emails, synthèses).',
          ],
          livrables: ['Trames DOE / PV / CR.'],
        },
        {
          title: 'Ancrage et plan d’action',
          duree: '1 h',
          exercices: [
            'Premiers prompts métier par service.',
            'Plan d’action individuel et attestation.',
          ],
          livrables: ['Plan d’action individuel · attestation de fin de formation.'],
        },
      ],
    },
    livrableCards: [
      {
        title: 'Prompts par service',
        description: 'Premiers prompts métier réutilisables dès le lendemain.',
        icon: 'document',
      },
      {
        title: 'Repères de vérification',
        description: 'Confidentialité et contrôle humain partagés par toute l’équipe.',
        icon: 'reperes',
      },
      {
        title: 'Plan d’action',
        description: 'Actions concrètes à 30 jours + attestation individuelle.',
        icon: 'layers',
      },
    ],
    resultatsTitle: 'Résultat mesuré',
    resultatsVerifies: [],
    ctaTitle: 'Construisons votre formation IA sur mesure',
    ctaDescription:
      'Embarquez tous vos services sur un socle commun, en présentiel en Île-de-France.',
    relatedCasSlugs: [
      'ia-entreprises-batiment-ffb',
      'ia-fonctions-support-etancheite',
      'ia-entreprise-maconnerie-essonne',
    ],
  },

  'ia-menuiserie-charpente-cpb-ffb': {
    eyebrow: 'CAS CLIENT • CPB · FFB',
    lead:
      'La Chambre des Professionnels du Bois forme ses adhérents à l’IA : devis DTU, DOE, PV et communication.',
    breadcrumbLabel: 'Menuiserie / charpente',
    heroPhotoKey: 'casClientMenuiserieCharpente2026',
    heroCaption: 'Illustration',
    chiffresCles: [
      { value: '4 h', label: 'Par session collective' },
      { value: '4 modules', label: 'Ateliers métier' },
      { value: '2', label: 'Sessions organisées' },
    ],
    enjeuxTitle: 'Les enjeux métier',
    enjeux: [
      'Donner aux adhérents un premier niveau opérationnel d’IA.',
      'Accélérer devis (références DTU), documents de chantier et communication.',
      'format session collective adapté aux TPE qui ne peuvent pas organiser une intra.',
    ],
    reponseTitle: 'La solution déployée',
    reponse: [
      'Deux sessions collectives de 4 h avec la CPB · FFB à Paris.',
      'Fondamentaux, devis/chiffrage, documents de chantier, communication.',
      'Ateliers sur documents métier avec relecture humaine des DTU.',
    ],
    programmeSurMesureHref: PROGRAMME_ANCHOR,
    formationCatalogue: {
      href: LINKS.formationIaBtpNiveau1BatimentTp,
      label: "Formation catalogue — Les bases de l'IA",
    },
    programme: {
      title: 'Programme de formation sur mesure',
      meta: '4 heures • En sessions collectives • En présentiel',
      distinctionCatalogue:
        'Session collective conçue avec la CPB · FFB pour les métiers du bois. Au catalogue, le Niveau 1 « Les bases de l’IA » en est l’équivalent standard.',
      modules: [
        {
          title: 'Fondamentaux pour les métiers du bois',
          duree: '1 h',
          exercices: [
            'Panorama des outils, structure d’un prompt, RGPD.',
            'Traduction de consignes pour compagnons non francophones.',
          ],
          livrables: ['Fiche-mémo de méthode personnalisée.'],
        },
        {
          title: 'Devis et chiffrage assistés',
          duree: '1 h',
          exercices: [
            'Description technique depuis une ligne de bordereau.',
            'Références DTU à vérifier avant portage sur devis.',
            'Lecture d’un CCTP avant chiffrage.',
          ],
          livrables: ['Kit de prompts devis / chiffrage.'],
        },
        {
          title: 'Documents de chantier',
          duree: '1 h',
          exercices: [
            'DOE, PV de réception, levée de réserves.',
            'CR depuis une note vocale, offres d’emploi.',
          ],
          livrables: ['Trames DOE, PV et CR.'],
        },
        {
          title: 'Communication digitale',
          duree: '1 h',
          exercices: [
            'Publications avant/après chantier.',
            'Calendrier éditorial d’un mois.',
          ],
          livrables: ['Calendrier éditorial type + kit communication.'],
        },
      ],
    },
    livrableCards: [
      {
        title: 'Kits de prompts',
        description: 'Devis, gestion de chantier et communication pour les métiers du bois.',
        icon: 'layers',
      },
      {
        title: 'Trames chantier',
        description: 'DOE, PV de réception et CR adaptés aux entreprises du bois.',
        icon: 'document',
      },
      {
        title: 'Calendrier éditorial',
        description: 'Visibilité avant/après chantier, rythme réaliste pour une TPE.',
        icon: 'reperes',
      },
    ],
    resultatsTitle: 'Résultat mesuré',
    resultatsVerifies: [],
    ctaTitle: 'Construisons votre formation IA sur mesure',
    ctaDescription:
      'Chambres syndicales et entreprises du bois : sessions collectives ou intra en présentiel.',
    relatedCasSlugs: [
      'ia-entreprises-batiment-ffb',
      'ia-niveau-1-entreprise-val-d-oise',
      'ia-entreprise-maconnerie-essonne',
    ],
  },

  'ia-entreprises-batiment-ffb': {
    eyebrow: 'CAS CLIENT • FFB',
    lead:
      'Sessions collectives avec la FFB pour démarrer avec l’IA : devis, DOE, planning et visibilité — sur les documents apportés par les participants.',
    breadcrumbLabel: 'Entreprises FFB',
    heroPhotoKey: 'casClientsHubHero2026',
    heroCaption: 'Illustration',
    chiffresCles: [
      { value: '4 h', label: 'Formation en présentiel' },
      { value: '4 modules', label: 'Ateliers métier' },
      { value: 'Session', label: 'Sessions FFB Île-de-France' },
    ],
    enjeuxTitle: 'Les enjeux métier',
    enjeux: [
      'TPE/PME sans taille pour une intra, mêmes besoins d’efficacité.',
      'Gagner du temps sur devis, DOE, planning et visibilité.',
      'Pas de surpromesse de gains chiffrés : livrables concrets en séance.',
    ],
    reponseTitle: 'La solution déployée',
    reponse: [
      'Session collective de 4 h : fondamentaux, devis, chantier, visibilité.',
      'Travail sur les documents apportés par les participants.',
      'Vérification humaine systématique des productions.',
    ],
    programmeSurMesureHref: PROGRAMME_ANCHOR,
    formationCatalogue: {
      href: LINKS.formationIaBtpNiveau1BatimentTp,
      label: "Formation catalogue — Les bases de l'IA",
    },
    programme: {
      title: 'Programme de formation sur mesure',
      meta: '4 heures • En sessions collectives • En présentiel',
      distinctionCatalogue:
        'Session collective organisée avec la FFB. Au catalogue, le Niveau 1 « Les bases de l’IA » est l’équivalent standard ouvert hors partenariat.',
      modules: [
        {
          title: 'Les fondamentaux de l’IA dans le BTP',
          duree: '60 min',
          exercices: [
            'Panorama des outils, méthode de prompt, RGPD.',
            'Cas pratiques administratif, chiffrage, commercial.',
          ],
          livrables: ['Kit de prompts « BTP » + liste d’outils recommandés.'],
        },
        {
          title: 'Devis et chiffrage assistés',
          duree: '60 min',
          exercices: [
            'Devis par postes, grille tarifaire (déboursé + frais + marge).',
            'Détection des postes sous-évalués.',
          ],
          livrables: ['Kit devis & chiffrage + trame de grille tarifaire.'],
          ressource: { href: LINKS.iaDevis, label: "Devis bâtiment avec l'IA" },
        },
        {
          title: 'Gestion administrative du chantier',
          duree: '60 min',
          exercices: [
            'Rapport de fin de chantier, sommaire de DOE.',
            'Planning et replanification après un aléa.',
          ],
          livrables: ['Kit gestion de chantier (CR, DOE, planning).'],
        },
        {
          title: 'Visibilité et plan d’action',
          duree: '60 min',
          exercices: [
            'Idées de contenus et calendrier éditorial.',
            'Plan d’action individuel à 30 jours.',
          ],
          livrables: ['Kit réseaux sociaux · plan d’action individuel.'],
        },
      ],
    },
    livrableCards: [
      {
        title: 'Kits de prompts BTP',
        description: 'Devis, chantier et réseaux sociaux remis en fin de session.',
        icon: 'layers',
      },
      {
        title: 'Grille tarifaire',
        description: 'Trame déboursé + frais + marge pour structurer le chiffrage.',
        icon: 'document',
      },
      {
        title: 'Plan d’action 30 jours',
        description: 'Ancrer les premiers usages dès le retour en entreprise.',
        icon: 'reperes',
      },
    ],
    resultatsTitle: 'Résultat mesuré',
    resultatsVerifies: [],
    ctaTitle: 'Construisons votre formation IA sur mesure',
    ctaDescription:
      'Une personne ou toute une équipe : sessions collectives FFB ou intra sur mesure, en présentiel.',
    relatedCasSlugs: [
      'ia-menuiserie-charpente-cpb-ffb',
      'ia-niveau-1-entreprise-val-d-oise',
      'ia-entreprise-maconnerie-essonne',
    ],
  },
};

export function getCasClientPremium(slug: string): CasClientPremium | undefined {
  return CAS_CLIENT_PREMIUM_BY_SLUG[slug];
}
