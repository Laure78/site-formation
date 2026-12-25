import type { TutoData } from './types';
import { DOE_MODELE_DISCLAIMER } from '@/lib/doe-ressource-landing-content';
import { PHOTOS } from '@/lib/photos';

export const TUTO_DOE_DOSSIER_OUVRAGES_EXECUTES: TutoData = {
  slug: 'tuto-doe-dossier-ouvrages-executes',
  category: 'chantier-livrables',
  pdfFile: 'tuto-doe-dossier-ouvrages-executes.pdf',

  eyebrow: 'OUTIL GRATUIT · CONDUITE DE TRAVAUX',
  title: 'Modèle DOE bâtiment + prompt IA',
  shortTitle: 'Modèle DOE bâtiment',
  subtitle:
    'Modèle Word, checklist, exemple par lot et tutoriel skill Claude pour structurer le dossier des ouvrages exécutés — avec relecture humaine avant remise.',

  metaTitle: 'Modèle DOE bâtiment + prompt IA BTP',
  metaDescription:
    'DOE bâtiment : modèle Word, checklist et prompt IA pour le dossier des ouvrages exécutés. Tutoriel skill Claude — marchés publics et privés.',
  keywords: [
    'DOE BTP',
    'dossier ouvrages exécutés',
    'modèle DOE gratuit',
    'skill Claude DOE',
    'tuto DOE',
    'modèle DOE BTP',
    'réception chantier DOE',
    'DOE numérique BTP',
    'conducteur de travaux',
    'maître d\'œuvre',
    'IA BTP',
    'ChatGPT BTP',
    'Claude BTP',
    'formation IA appliquée au bâtiment',
    'Laure Olivié',
    'organisme de formation Laure Olivié',
    'Constructys',
  ],
  ogImageAlt:
    'Modèle DOE gratuit et méthode IA — dossier des ouvrages exécutés BTP, par Laure Olivié',

  publishedAt: '2026-05-09',
  updatedAt: '2026-11-29',

  cardSummary:
    "Modèle de DOE gratuit : sommaire type, pièces à fournir, exemples par lot et méthode IA pour assembler le dossier avant la réception.",

  heroImage: PHOTOS.tutoDoeHero2026,

  totalTimeMinutes: 30,

  heroDownloadLabel: 'Télécharger le modèle DOE',
  finalCtaLabel: 'Prendre RDV',

  heroLearnPoints: [
    'Le contenu type d’un DOE selon le marché (public / privé)',
    '5 étapes pour personnaliser un skill Claude DOE',
    'Un prompt IA pour classer les pièces et signaler les manques',
    'Une routine de collecte des documents pendant le chantier',
  ],

  sommaireTable: {
    title: 'Exemple de sommaire DOE (modèle gratuit)',
    intro:
      `Trame indicative — ${DOE_MODELE_DISCLAIMER} Sur marché public CCAG Travaux 2021, croisez les art. 40.1 et 40.2 avec votre CCAP/CCTP ; l’art. 19.3 encadre la réception.`,
    headers: ['Pièce', 'Contenu', 'Qui la fournit'],
    downloadLabel: 'Télécharger le modèle DOE',
    rows: [
      {
        piece: 'Spécifications de pose et fiches de mise en œuvre',
        contenu:
          'Modes opératoires, tolérances et conditions de mise en œuvre des systèmes installés, alignées sur le marché validé.',
        qui: 'Entreprise titulaire / fabricants',
      },
      {
        piece: 'Plans d’exécution conformes',
        contenu:
          'Plans à jour de l’ouvrage réalisé (récolement, annotations d’exécution, variantes validées, indices de révision).',
        qui: 'Entreprise titulaire / bureau d’études selon le lot',
      },
      {
        piece: 'Notes de calcul',
        contenu:
          'Justificatifs de dimensionnement et hypothèses retenues pour les ouvrages concernés.',
        qui: 'Bureau d’études ou entreprise selon le marché',
      },
      {
        piece: 'Fiches techniques et PV d’essais',
        contenu:
          'Fiches produits, procès-verbaux d’essais, de mise en service ou de contrôle liés au lot.',
        qui: 'Entreprise, fabricants, organismes de contrôle',
      },
      {
        piece: 'Notices d’entretien et prescriptions de maintenance',
        contenu:
          'Notices d’utilisation, périodicités d’entretien, produits autorisés et consignes pour l’exploitant.',
        qui: 'Fabricants / entreprise (assemblage du dossier)',
      },
      {
        piece: 'Justificatifs d’évacuation des déchets',
        contenu:
          'Bordereaux, registres ou attestations de traçabilité lorsque le marché ou la réglementation applicable l’exige.',
        qui: 'Entreprise titulaire / sous-traitants concernés',
      },
      {
        piece: 'Éléments utiles au DIUO',
        contenu:
          'Repérage des ouvrages et équipements liés à la sécurité des interventions ultérieures — à coordonner avec le SPS (dossier distinct du DOE).',
        qui: 'Entreprise / coordonnateur SPS selon organisation chantier',
      },
      {
        piece: 'Garanties et certificats',
        contenu:
          'Garanties fabricants, attestations et certificats exigés par le marché (gaz, électrique, etc.).',
        qui: 'Fabricants, installateurs, organismes compétents',
      },
      {
        piece: 'PV de réception des travaux (hors DOE)',
        contenu:
          'Formalise la réception des travaux ; ce n’est en général pas une pièce à intégrer au DOE avant la réception elle-même. À distinguer des PV d’essais ou de mise en service.',
        qui: 'Maître d’œuvre / maître d’ouvrage, cosigné avec l’entreprise',
      },
    ],
  },

  lotsExamples: {
    title: 'Exemples de DOE par lot',
    lots: [
      {
        title: 'Étanchéité et bardage',
        body:
          'Plans de récolement toiture-terrasse et façades, fiches systèmes, spécifications de pose, PV d’essais si prévus au marché, notices de maintenance, garanties et bordereau de révisions. Exemple PDF téléchargeable sur cette page — structure indicative uniquement.',
      },
      {
        title: 'Menuiserie',
        body:
          'Pour un lot menuiserie, le dossier regroupe souvent les plans de pose conformes, les fiches techniques des menuiseries et vitrages, les notices d’entretien, les garanties fabricant et les éventuels PV de mise en œuvre ou de contrôle d’étanchéité. Classe les pièces par bâtiment / niveau / ouverture pour faciliter la relecture du maître d’œuvre.',
      },
      {
        title: 'Électricité',
        body:
          'Sur un lot électrique, on retrouve typiquement les schémas unifilaires à jour, les fiches des tableaux et appareillages, les PV de contrôles et de mise sous tension, les notices d’exploitation et les attestations exigées au marché. Vérifie que les dénominations des circuits collent aux plans remis à la réception.',
      },
      {
        title: 'VRD / aménagement',
        body:
          'En VRD et aménagements extérieurs, le DOE s’appuie souvent sur les plans de récolement des réseaux, les notes et profils utiles, les fiches matériaux (enrobés, canalisations, regards), les PV d’essais ou de compactage quand ils sont demandés, et les notices d’entretien des équipements (éclairage, arrosage, etc.).',
      },
    ],
  },

  skillBundle: {
    sectionId: 'skill-doe-livraison',
    title: 'Skill Claude de base — constitution DOE',
    description:
      'Archive moex-doe-livraison : tableau de suivi des pièces, courrier de relance type et arborescence GED proposée. À personnaliser avant usage sur vos chantiers.',
    skillUrl: '/ressources/skills/moex-doe-livraison/moex-doe-livraison.skill',
    firstStepAnchor: 'etape-1',
    disclaimer: `${DOE_MODELE_DISCLAIMER} Ne pas déposer de pièces confidentielles sans cadre interne. Relire chaque livrable avant remise.`,
    installSteps: [
      'Télécharge l’archive .skill (ZIP importable dans Claude).',
      'Décompresse si besoin, adapte SKILL.md (lots, nomenclature, exigences MOE) puis recompresse en ZIP conforme Anthropic.',
      'Sur claude.ai : Paramètres → Personnaliser → Skills — importe le ZIP et active le skill.',
      'Dans Capabilities, active « Code execution and file creation » si tu veux produire un document Word — vérifie les prérequis de ton offre Claude.',
      'Teste sur un chantier anonymisé, relis sommaire et liste des manques avant envoi.',
    ],
  },

  introTitle: 'Pourquoi un skill DOE ?',
  introBlocks: [
    {
      kind: 'paragraph',
      text:
        'Le DOE concentre des pièces de sources différentes (plans, notices, PV, garanties). Le skill ne remplace pas votre expertise : il aide à structurer, classer et repérer les manques.',
    },
    {
      kind: 'paragraph',
      text:
        'Sur un marché public, le CCAG Travaux 2021 (art. 40.1 et 40.2) et vos pièces contractuelles fixent le contenu attendu. Sur un marché privé, ce sont le CCTP, le CCAP et les consignes du maître d’œuvre qui priment.',
    },
    { kind: 'h3', text: 'Ce qu’un skill peut faire sur le DOE' },
    {
      kind: 'list',
      items: [
        'Proposer un sommaire aligné sur vos exigences habituelles',
        'Classer les pièces par lot et signaler les indices de révision manquants',
        'Préparer une page de garde et une liste d’annexes à relire',
        'Rappeler les pièces liées à la maintenance, aux déchets ou au repérage DIUO si vous les avez indiquées',
        'Laisser la validation et la signature à un humain',
      ],
    },
    {
      kind: 'callout',
      title: 'Ce que le DOE peut contenir',
      body:
        'Sommaire structuré, plans conformes à l’exécution, spécifications de pose, fiches produits, PV d’essais exigés, notices de maintenance, garanties, justificatifs déchets le cas échéant, éléments utiles au DIUO. Le PV de réception des travaux n’est pas une pièce à intégrer au DOE avant la réception.',
    },
  ],

  steps: [
    {
      number: 1,
      eyebrow: 'ÉTAPE 1',
      title: 'Active la fonction skills dans Claude',
      intro:
        'Les skills personnalisés et la création de fichiers Word via Claude supposent en pratique un compte avec les capacités avancées activées. Les offres gratuites et payantes évoluent : vérifie les conditions actuelles sur claude.ai avant de commencer.',
      blocks: [
        {
          kind: 'paragraph',
          text:
            "Active ensuite l'option qui permet à Claude d'assembler ton dossier en Word :",
        },
        { kind: 'h3', text: 'Le chemin précis' },
        {
          kind: 'list',
          items: [
            'Va sur claude.ai et connecte-toi',
            'Clique sur tes initiales en bas à gauche',
            'Sélectionne « Settings »',
            "Va dans l'onglet « Capabilities »",
            'Active le toggle « Code execution and file creation »',
          ],
        },
        {
          kind: 'callout',
          title: 'Capacité « exécution de code »',
          body:
            'Pour assembler des pièces et produire un document Word, l’option d’exécution de code / création de fichiers doit être disponible sur votre compte. Sans cette capacité, limitez-vous au classement texte et au sommaire dans la conversation.',
        },
      ],
    },
    {
      number: 2,
      eyebrow: 'ÉTAPE 2',
      title: 'Rassemble ta matière première',
      intro:
        "Le DOE est un dossier de fin de chantier. Plus tu as anticipé la collecte des pièces pendant l'exécution, plus l'assemblage sera rapide. Voici ce que tu dois préparer pour calibrer ton skill :",
      blocks: [
        { kind: 'h3', text: '1. Ta structure type de DOE' },
        {
          kind: 'paragraph',
          text:
            "Si tu as un sommaire standard, parfait. Sinon voici les 8 chapitres classiques d'un DOE BTP :",
        },
        {
          kind: 'list',
          items: [
            'Présentation du chantier et des intervenants',
            'Plans conformes à l\'exécution',
            'Fiches techniques des produits et matériaux',
            "PV de réception, d'essais et de mise en service",
            "Notices d'utilisation et de maintenance",
            'Attestations réglementaires obligatoires',
            'Garanties constructeurs et fabricants',
            'Coordonnées des intervenants pour le SAV',
          ],
        },
        { kind: 'h3', text: '2. Tes 1 ou 2 derniers DOE' },
        {
          kind: 'paragraph',
          text:
            "En PDF. Claude apprendra ton niveau de détail attendu, ton ton, et la façon dont tu nommes les chapitres. Si tu n'en as jamais fait, demande à un confrère ou utilise un modèle FFB / OPPBTP.",
        },
        { kind: 'h3', text: '3. Tes données entreprise' },
        {
          kind: 'paragraph',
          text:
            'Raison sociale, SIRET, coordonnées, qualifications, nom du conducteur de travaux signataire. Tout ce qui figure dans la page de garde du DOE.',
        },
        { kind: 'h3', text: '4. Tes pièces récurrentes' },
        {
          kind: 'paragraph',
          text:
            "Modèles de PV, modèles d'attestations, charte graphique, page de garde type. Plus tu as de modèles réutilisables, moins tu repars de zéro à chaque chantier.",
        },
        { kind: 'h3', text: "5. Les exigences spécifiques de tes maîtres d'œuvre" },
        {
          kind: 'paragraph',
          text:
            'Certains MOE imposent un format précis (DOE numérique, BIM, classement par lot puis par produit, doublé en version papier). Liste les exigences que tu rencontres le plus souvent — Claude pourra adapter le skill selon le client.',
        },
      ],
    },
    {
      number: 3,
      eyebrow: 'ÉTAPE 3',
      title: 'Lance la conversation avec Claude',
      intro:
        "Ouvre une nouvelle conversation. Upload tes 1 ou 2 anciens DOE, ta structure type, tes pièces récurrentes et les exigences MOE habituelles.",
      blocks: [
        { kind: 'paragraph', text: 'Puis colle ce prompt :' },
        {
          kind: 'prompt',
          title: 'Prompt à copier-coller dans Claude',
          text: `Je suis conducteur de travaux dans une entreprise BTP en [TON MÉTIER].
Je dois remettre un DOE à la fin de chaque chantier — c'est la condition pour déclencher le solde du marché.

Je veux créer un skill Claude qui assemble automatiquement mes DOE à partir des pièces collectées pendant le chantier.

J'ai uploadé : mes 2 derniers DOE, ma structure type, mes données entreprise, mes pièces récurrentes (PV, attestations, page de garde) et les exigences MOE habituelles.

Le skill doit :
1. Générer le sommaire structuré en 8 chapitres conformes à ma trame
2. Classer les pièces par lot puis par produit (ou selon l'exigence MOE)
3. Identifier les pièces manquantes et me les signaler avant production
4. Renommer les fichiers selon une nomenclature propre (LOT_PRODUIT_TYPE)
5. Produire un document Word de garde avec ma charte et la liste des annexes
6. Permettre une variante DOE numérique zippé selon les exigences du client

Avant de créer le skill, pose-moi toutes les questions nécessaires sur mes types de chantiers, mes interlocuteurs MOE et mes exigences réglementaires métier (Consuel, Qualibat, accessibilité).`,
        },
        {
          kind: 'callout',
          title: 'Le point clé',
          body:
            'Demande à Claude de signaler les pièces manquantes et les indices de révision absents avant toute mise en forme finale.',
        },
      ],
    },
    {
      number: 4,
      eyebrow: 'ÉTAPE 4',
      title: 'Affine et active ton skill',
      intro:
        "Claude génère un fichier SKILL.md. Avant de le sauvegarder, prends 5 minutes pour le relire. Sur un DOE, la rigueur structurelle compte plus que le style.",
      blocks: [
        { kind: 'h3', text: 'Ce que tu dois vérifier' },
        {
          kind: 'list',
          items: [
            'Les 8 chapitres de ta trame sont bien présents et dans l\'ordre',
            'Le système de nomenclature des fichiers est cohérent',
            'La détection des pièces manquantes est bien intégrée',
            'Le format de sortie est conforme : Word + dossier zippé numérique',
            'Les attestations réglementaires propres à ton métier sont listées',
            'Le ton de la page de garde est neutre et professionnel',
          ],
        },
        { kind: 'h3', text: 'Ajustement type à demander' },
        {
          kind: 'prompt',
          title: "Exemple d'ajustement",
          text: `Pour les DOE remis aux maîtres d'œuvre publics, ajoute systématiquement le bordereau récapitulatif en première page avec : nom du chantier, n° de marché, date de réception, nom du MOE, liste des lots traités.

Et pour les chantiers ERP, ajoute une section dédiée aux attestations accessibilité PMR et SSI.`,
        },
        { kind: 'h3', text: 'Active le skill' },
        {
          kind: 'paragraph',
          text:
            'Quand tu es satisfait, dis à Claude « Sauvegarde ce skill ». Tu le retrouves dans Settings → Customize → Skills. Vérifie que le toggle est activé.',
        },
      ],
    },
    {
      number: 5,
      eyebrow: 'ÉTAPE 5',
      title: 'Mets en place ta routine de fin de chantier',
      intro:
        'Anticiper la collecte des pièces dès l’exécution limite les oublis au moment de la remise du DOE.',
      blocks: [
        { kind: 'h3', text: 'La bonne méthode dès J+0' },
        {
          kind: 'list',
          items: [
            'Crée un dossier « DOE-[NOM CHANTIER] » sur ton drive ou serveur',
            'Sous-dossiers par chapitre : 01-Plans, 02-Fiches techniques, 03-PV, etc.',
            "Chaque fois qu'une pièce arrive, classe-la immédiatement (5 secondes)",
            "Pendant la phase d'essais : récupère les PV au fur et à mesure",
            'Avant la réception : contrôle la checklist et les pièces encore manquantes',
          ],
        },
        { kind: 'h3', text: 'Le bon prompt à coller le moment venu' },
        {
          kind: 'prompt',
          title: 'Prompt — utilisation quotidienne',
          text: `Voici les pièces collectées pour le chantier [NOM CHANTIER] :
[J'ai uploadé tous les fichiers du dossier DOE-[NOM CHANTIER]]
Date de réception prévue : [DATE]
Maître d'œuvre : [NOM]
Type de marché : [PUBLIC / PRIVÉ]
Spécificités à respecter : [ERP, BIM, etc. si applicable]

Génère le DOE complet selon ma trame standard. Signale-moi d'abord les pièces manquantes avant production. Produis ensuite le sommaire et la page de garde Word, plus le dossier zippé numérique.`,
        },
        {
          kind: 'callout',
          title: "La règle d'or",
          body:
            "Le DOE n'est pas une formalité administrative — c'est un document qui engage ta responsabilité décennale. Toutes les pièces que tu remets serviront en cas de sinistre, de réclamation, ou de SAV. Relis attentivement avant de signer. Sur les chantiers à forte technicité, fais valider par ton dirigeant ou ton responsable QHSE.",
        },
      ],
    },
  ],

  faqTitle: 'FAQ DOE',
  faq: [
    {
      q: "Qu'est-ce qu'un DOE en BTP ?",
      a: "Le DOE, ou Dossier des Ouvrages Exécutés, est le dossier remis en fin de chantier pour décrire l'ouvrage réellement construit.",
      aDetail:
        "Il regroupe en pratique les plans conformes à l'exécution, les fiches techniques, les PV d'essais, les notices d'entretien, les garanties et les pièces de réception. Son contenu précis dépend du marché et des demandes du maître d'œuvre : le CCTP et le CCAP restent la référence.",
    },
    {
      q: 'Où trouver un modèle de DOE gratuit ?',
      a: 'Sur cette page : tu disposes d’un sommaire type gratuit, d’exemples par lot et du PDF tuto à télécharger.',
      aDetail:
        "Le modèle sert de trame de démarrage. Adapte-le ensuite à ton métier, à tes lots et aux exigences de chaque maître d'œuvre. Le tutoriel ci-dessous montre comment accélérer l'assemblage avec un skill Claude, sans remplacer ta validation métier.",
    },
    {
      q: 'Quelle différence entre DOE et DIUO ?',
      a: "Le DOE documente l'ouvrage exécuté pour l'exploitation et la maintenance. Le DIUO concerne la sécurité des interventions ultérieures sur l'ouvrage.",
      aDetail:
        "Le DIUO est porté par le coordonnateur SPS ; le DOE est constitué par l'entreprise (souvent avec ses sous-traitants) pour le maître d'ouvrage / maître d'œuvre. Les deux dossiers sont distincts, même s'ils sont souvent remis autour de la réception. Pour préparer ta liasse DIUO, vois aussi le tuto dédié pièces DIUO.",
    },
    {
      q: 'Peut-on préparer un DOE avec l’IA ?',
      a: "Oui pour structurer, classer et mettre en forme — non pour remplacer ton expertise ni ta responsabilité de validation.",
      aDetail:
        "L'IA t'aide à générer un sommaire, repérer les pièces manquantes et produire une page de garde propre à partir des documents que tu fournis. Tu restes signataire : tu relis, tu corriges et tu remets le dossier. C'est exactement l'approche du skill présenté dans les étapes ci-dessous.",
    },
  ],

  cta: {
    eyebrow: "ENVIE D'ALLER PLUS LOIN ?",
    title: 'On le construit ensemble',
    subtitle: 'Atelier en groupe — financement possible selon éligibilité (Constructys / OPCO)',
    programTitle: 'Programme « Niveau 2 — Conducteurs de travaux »',
    programItems: [
      'On construit ton skill DOE en direct sur tes vrais chantiers',
      "Calibrage sur tes exigences MOE habituelles",
      'Un skill opérationnel à la fin de la session',
      'Session catalogue 7 h en groupe, présentiel Paris 12e, intra Île-de-France et métropoles',
    ],
  },
};
