/**
 * Cas clients — hub `/cas-clients` + 9 fiches anonymisées.
 * Structure d’analyse : Profil & Contexte · Problématique · Solution IA déployée · Résultat mesuré ou Livrable obtenu.
 * Aucun nom d’entreprise cliente. Gains chiffrés → `showGainsDisclaimer` + `<DisclaimerGains />`.
 * Citation publiable uniquement si `preuves.accordEcrit === true`.
 */
import { formatContentUpdatedLabel } from '@/lib/content-updated-at';
import { getCasClientPremium } from '@/lib/cas-clients-premium';
import { LINKS } from '@/lib/internal-links';
import type { FormationCatalogueCode } from '@/lib/formation-catalogue-visibility';
import {
  SITE,
  SITE_AREA_SERVED_LABEL,
  SITE_PERSON_JOB_TITLE,
  siteSiegeParis12,
} from '@/lib/site-config';

export const CAS_CLIENTS_DATE_MODIFIED = '2026-12-25' as const;

/** Nature du retour publié : gain observé, ou production de séance. */
export type CasClientResultatKind = 'mesure' | 'livrable';

/**
 * Champs facultatifs de preuve. Un champ vide n’est pas affiché.
 * Une citation n’est publiable que si `accordEcrit` vaut `true`.
 */
export type CasClientPreuvesOptionnelles = {
  effectifForme?: string;
  duree?: string;
  avant?: string;
  apres?: string;
  methodeMesure?: string;
  citation?: string;
  fonctionAuteur?: string;
  accordEcrit?: boolean;
};

export type CasClientFaqItem = {
  question: string;
  answer: string;
};

export type CasClientLien = {
  href: string;
  label: string;
};

export type CasClientSection = {
  title: string;
  /** Paragraphes prose. */
  paragraphs?: readonly string[];
  /** Liste à puces (markdown **gras** conservé côté rendu). */
  bullets?: readonly string[];
  /** Liste numérotée. */
  numbered?: readonly string[];
  /** Note sous la liste (ex. évaluation quiz). */
  afterNote?: string;
};

export type CasClientHubRow = {
  metier: string;
  besoinPrincipal: string;
  format: string;
  slug: string;
  href: string;
};

/** Chiffre clé — bandeau (valeur + libellé). Ne jamais inventer de métrique. */
export type CasClientChiffreCle = {
  value: string;
  label: string;
};

export type CasClientLivrableCard = {
  title: string;
  description: string;
  icon: 'charte' | 'competences' | 'reperes' | 'document' | 'laptop' | 'layers';
};

/** Usage métier — distinction tâche / usage IA / bénéfice recherché (pas un résultat mesuré). */
export type CasClientUsageMetier = {
  tache: string;
  utilisationIa: string;
  benefice: string;
};

/** Module du programme sur mesure (durée confirmée + exercices + livrables). */
export type CasClientModuleIcon = 'dce' | 'micro' | 'acte' | 'reserves';

export type CasClientModule = {
  title: string;
  /** Durée confirmée (ex. « 60 min », « 2 h »). */
  duree: string;
  /** Exercices / ateliers pratiques menés en séance. */
  exercices: readonly string[];
  /** Livrables produits dans le module. */
  livrables: readonly string[];
  /** Lien optionnel vers une ressource (fiche, guide) — une seule URL distincte. */
  ressource?: CasClientLien;
  /** Icône de module — variante éditoriale uniquement. */
  icon?: CasClientModuleIcon;
};

export type CasClientAnimationContent = {
  src: string;
  poster: string;
  alt: string;
  width: number;
  height: number;
  ariaLabel: string;
  title: string;
  items: readonly string[];
  note: string;
};

export type CasClientResultatCarte = {
  value: string;
  text: string;
};

/**
 * Layout premium — maquette cas client (hero, infos clés, enjeux, programme, résultats, livrables).
 * Contenu centralisé dans `lib/cas-clients-premium.ts` puis fusionné sur chaque fiche.
 */
export type CasClientPremium = {
  /** Sur-titre hero, ex. « CAS CLIENT • MOEX ». */
  eyebrow: string;
  /** Accroche sous le H1. */
  lead: string;
  /** Libellé court fil d’Ariane (ex. « MOEX »). */
  breadcrumbLabel?: string;
  /** Clé dans `PHOTOS` pour le hero. */
  heroPhotoKey?:
    | 'casClientAdminChantier2026'
    | 'casClientEtancheiteToiture2026'
    | 'casClientMoePlansBureau2026'
    | 'casClientMoexLogements2026'
    | 'casClientPatrimoineMh2026'
    | 'casClientMaconnerieEssonne2026'
    | 'casClientMenuiserieCharpente2026'
    | 'casClientsHubHero2026';
  /** Légende sous l’image (ex. « Illustration » si visuel généré / anonymisé). */
  heroCaption?: string;
  chiffresCles?: readonly CasClientChiffreCle[];
  enjeuxTitle?: string;
  enjeux: readonly string[];
  reponseTitle?: string;
  reponse: readonly string[];
  /** Métadonnées du programme sur mesure réalisé chez le client. */
  programme?: {
    title?: string;
    /** Ex. « 4 heures • En intra-entreprise • En présentiel ». */
    meta: string;
    /** Note distinguant sur mesure vs catalogue. */
    distinctionCatalogue?: string;
    modules: readonly CasClientModule[];
  };
  /** Lien vers la formation catalogue équivalente (vérifié). */
  formationCatalogue?: CasClientLien;
  /**
   * Ancre ou chemin interne vers le programme sur mesure affiché sur la page
   * (jamais d’URL contenant un nom d’entreprise cliente).
   */
  programmeSurMesureHref?: string;
  livrableCards?: readonly CasClientLivrableCard[];
  usagesMetier?: readonly CasClientUsageMetier[];
  /**
   * Résultats mesurés effectivement documentés pour ce client uniquement.
   * Laisser vide / omettre si non justifiés. Une charte ou un kit de prompts n’est pas un gain mesuré.
   */
  resultatsVerifies?: readonly string[];
  resultatsTitle?: string;
  usageResponsable?: {
    title: string;
    intro?: string;
    points: readonly string[];
    /** Rappelle que formation / charte ≠ garantie de conformité. */
    disclaimer: string;
  };
  /** CTA final. */
  ctaTitle?: string;
  ctaDescription?: string;
  /** Slugs de cas complémentaires (sinon auto : 2–3 autres fiches). */
  relatedCasSlugs?: readonly string[];
  /**
   * Variante de mise en page. Absente = rendu actuel des fiches.
   * `editorial` n’est activée que sur la fiche qui la déclare.
   */
  layout?: 'editorial';
  /** Définition affichée à la première mention de « skill ». */
  skillDefinition?: string;
  animation?: CasClientAnimationContent;
  resultatsCartes?: readonly CasClientResultatCarte[];
};

export type CasClientFiche = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  enBref: string;
  sections: readonly CasClientSection[];
  livrables: readonly string[];
  faq: readonly CasClientFaqItem[];
  formationsLiees: readonly CasClientLien[];
  ctaSrc: string;
  dateModified: string;
  /** Affiche le disclaimer Qualiopi sous les résultats chiffrés. */
  showGainsDisclaimer?: boolean;
  /** Distingue un gain observé d’un livrable de séance. */
  resultatKind: CasClientResultatKind;
  /** Champs facultatifs — n’afficher que les valeurs renseignées. */
  preuves?: CasClientPreuvesOptionnelles;
  /** Colonnes tableau hub. */
  hub: Omit<CasClientHubRow, 'slug' | 'href'>;
  /**
   * Présentation premium — fournie par `lib/cas-clients-premium.ts` via
   * {@link getCasClientBySlug} (ne pas dupliquer ici sauf override ponctuel).
   */
  premium?: CasClientPremium;
};

/** Ligne Format — présentiel IDF, siège inter depuis site-config. */
export function casClientFormatLine(): string {
  return `formation en présentiel en ${SITE_AREA_SERVED_LABEL}, en session collective à ${siteSiegeParis12()} ou en intra dans vos locaux, avec ${SITE.marque} et l'équipe d'${SITE.raisonSociale} (certifié Qualiopi).`;
}

function hasPreuveValue(value: string | undefined): value is string {
  return Boolean(value?.trim());
}

/** Lignes de preuve renseignées — les champs vides sont omis. */
export function casClientPreuvesAffichees(
  preuves?: CasClientPreuvesOptionnelles,
): readonly { label: string; value: string }[] {
  if (!preuves) return [];
  const rows: { label: string; value?: string }[] = [
    { label: 'Effectif formé', value: preuves.effectifForme },
    { label: 'Durée', value: preuves.duree },
    { label: 'Avant', value: preuves.avant },
    { label: 'Après', value: preuves.apres },
    { label: 'Méthode de mesure', value: preuves.methodeMesure },
  ];
  return rows
    .filter((row): row is { label: string; value: string } => hasPreuveValue(row.value))
    .map((row) => ({ label: row.label, value: row.value.trim() }));
}

/**
 * Citation publiable uniquement avec accord écrit.
 * Sans accord, la citation et la fonction de l’auteur ne sont jamais renvoyées.
 */
export function casClientCitationPubliee(
  preuves?: CasClientPreuvesOptionnelles,
): { citation: string; fonctionAuteur?: string } | null {
  if (!preuves || preuves.accordEcrit !== true) return null;
  if (!hasPreuveValue(preuves.citation)) return null;
  return {
    citation: preuves.citation.trim(),
    fonctionAuteur: hasPreuveValue(preuves.fonctionAuteur)
      ? preuves.fonctionAuteur.trim()
      : undefined,
  };
}

export function casClientByline(dateModified: string = CAS_CLIENTS_DATE_MODIFIED): string {
  const job =
    SITE_PERSON_JOB_TITLE.charAt(0).toLowerCase() + SITE_PERSON_JOB_TITLE.slice(1);
  return `Par ${SITE.marque}, ${job} · ${formatContentUpdatedLabel(dateModified)}`;
}

export function casClientPath(slug: string): string {
  return `${LINKS.casClients}/${slug}`;
}

export const CAS_CLIENTS_HUB = {
  metaTitle: "Cas clients IA BTP et maîtrise d'œuvre | Laure Olivié",
  metaDescription:
    'Cas clients de formations IA BTP et maîtrise d’œuvre : devis, appels d’offres, comptes rendus et documents de chantier. Présentiel en Île-de-France.',
  /** Eyebrow au-dessus du H1 (maquette). */
  eyebrow: 'Cas clients',
  h1: 'Des besoins métier réels. Des applications IA concrètes.',
  /** Portion du H1 mise en avant (bleu OFC). */
  h1Accent: 'Des applications IA concrètes.',
  /** Nom CollectionPage JSON-LD (intention SEO, distinct du H1 marketing). */
  schemaName: 'Cas clients formation IA BTP — entreprises d’Île-de-France',
  lead:
    "Découvrez comment les entreprises du BTP et de la maîtrise d'œuvre intègrent l'intelligence artificielle dans leur quotidien professionnel grâce à des formations adaptées à leurs métiers.",
  enBref:
    "Laure Olivié et l'équipe d'OFC Création d'Entreprise, organisme de formation certifié Qualiopi, forment les PME du BTP à ChatGPT et Claude, en présentiel en Île-de-France. Chaque cas anonymisé détaille le profil, la problématique, la solution IA déployée et les résultats opérationnels observés.",
  pointsCommuns: [
    "Des documents réels : les ateliers s'appuient sur les devis, CR, DCE ou courriers des participants, complétés si besoin par des dossiers d'exercice.",
    "Une règle d'or : l'IA prépare, le professionnel vérifie et signe.",
    'Une méthode de prompt unique : CRAFT (Contexte – Rôle – Action – Format – Ton).',
    'Un livrable par module : prompts, gabarits ou assistant IA réutilisables dès le lendemain.',
  ] as const,
  filtersTitle: 'Identifiez les usages adaptés à votre métier',
  filtersTitleAccent: 'votre métier',
  pedagogyTitle: 'Une pédagogie ancrée dans vos métiers',
  pedagogyTitleAccent: 'vos métiers',
  finalCtaTitle: "Et si l'IA répondait aussi à vos besoins métier ?",
  finalCtaTitleAccent: 'vos besoins métier ?',
  finalCtaLead:
    'Construisons une formation adaptée aux activités, aux documents et aux problématiques de votre entreprise.',
  finalCtaFinancement:
    "Formations en présentiel. Prise en charge possible selon l'éligibilité de l'entreprise et l'accord du financeur.",
  ctaSrc: 'cas-clients-hub',
  dateModified: '2026-12-25',
} as const;

export const CAS_CLIENTS: readonly CasClientFiche[] = [
  {
    slug: 'ia-maitrise-oeuvre-tce-agencement',
    metaTitle: "Cas client : IA et maîtrise d'œuvre TCE | Laure Olivié",
    metaDescription:
      "Maîtrise d’œuvre TCE à Paris : Claude pour CCTP, DPGF, CR de chantier et DOE. Formation IA présentiel Qualiopi, financement OPCO Atlas selon éligibilité.",
    h1: "Maîtrise d'œuvre TCE et agencement tertiaire : accélérer CCTP, CR de chantier et DOE avec l'IA",
    enBref:
      "Un cabinet de maîtrise d'œuvre TCE spécialisé dans l'aménagement et l'agencement de surfaces commerciales et tertiaires à Paris (75) a déployé un environnement Claude Pro avec cinq compétences sur mesure, accompagné par Laure Olivié (OFC Création d'Entreprise, certifié Qualiopi). Objectif : réduire le temps passé sur les CCTP, les comptes rendus et le suivi DOE/OPR.",
    sections: [
      {
        title: 'Profil & Contexte',
        paragraphs: [
          "Cabinet de maîtrise d'œuvre TCE spécialisé dans l'aménagement et l'agencement de surfaces commerciales et tertiaires à Paris (75).",
        ],
      },
      {
        title: 'Problématique',
        bullets: [
          '8 à 10 heures perdues par dossier pour rédiger manuellement les CCTP et saisir les comptes rendus de chantier.',
          'Risques de non-conformité aux normes NF/DTU et retards dans la transmission des DOE lors des OPR.',
        ],
      },
      {
        title: 'Solution IA déployée',
        bullets: [
          'Déploiement d’un environnement Claude Pro avec 5 compétences sur mesure (CCTP, DPGF, CR de chantier, planning Gantt, suivi DOE/OPR).',
        ],
      },
      {
        title: 'Résultat mesuré',
        bullets: [
          '→ Rédaction des CCTP par lot divisée par 3 (passage de 8 h à 2 h 30 par dossier).',
          '→ Diffusion des comptes rendus de chantier sous 24 h (moins de 15 minutes de mise en forme post-visite).',
          '→ Complétude du DOE portée à 100 % dès la réception des ouvrages.',
        ],
      },
    ],
    livrables: [
      'Environnement Claude Pro configuré pour le cabinet.',
      '**5 compétences** sur mesure : CCTP, DPGF, CR de chantier, planning Gantt, suivi DOE/OPR.',
      "Règle d'usage : l'IA prépare, le maître d'œuvre vérifie normes, DTU et limites entre lots avant diffusion.",
    ],
    faq: [
      {
        question: "L'IA peut-elle rédiger un CCTP ?",
        answer:
          "Elle prépare un premier jet à partir de vos documents de référence, en citant ses sources ; le maître d'œuvre vérifie les normes, les DTU et les limites entre lots avant diffusion.",
      },
      {
        question: "L'IA fait-elle le métré depuis les plans ?",
        answer:
          "Nous ne le recommandons pas comme méthode fiable : l'IA structure le DPGF et la numérotation, les quantités se recoupent avec la DAO.",
      },
      {
        question: "Quel financement pour un bureau d'études ou un cabinet de MOE ?",
        answer: "Prise en charge selon éligibilité par l'OPCO Atlas, sans subrogation.",
      },
    ],
    formationsLiees: [
      { href: LINKS.formationIaMaitriseOeuvre, label: "IA et maîtrise d'œuvre" },
      { href: LINKS.iaAnalyseDce, label: "Analyse de DCE avec l'IA" },
      { href: LINKS.iaCompteRenduChantier, label: "CR de chantier avec l'IA" },
    ],
    ctaSrc: 'cas-moe-tce',
    dateModified: CAS_CLIENTS_DATE_MODIFIED,
    showGainsDisclaimer: true,
    resultatKind: 'mesure',
    preuves: {
      avant: '8 h par dossier CCTP',
      apres: '2 h 30 par dossier CCTP',
    },
    hub: {
      metier: "Maîtrise d'œuvre TCE & agencement (75)",
      besoinPrincipal: 'CCTP, DPGF, CR, DOE/OPR',
      format: 'Intra, Claude Pro + compétences',
    },
  },
  {
    slug: 'ia-moex-logements-collectifs',
    metaTitle: 'Cas client : IA pour MOEX logements | Laure Olivié',
    metaDescription:
      "MOEX logements collectifs (Hauts-de-Seine) : formation Claude 4 h pour DCE, CR vocaux, réserves VEFA et OS. Présentiel Qualiopi en Île-de-France.",
    h1: "Maîtrise d'œuvre d'exécution (MOEX) : DCE, CR de chantier et réserves VEFA accélérés avec l'IA",
    enBref:
      "Une société de maîtrise d'œuvre d'exécution pilotant des programmes neufs de logements collectifs dans les Hauts-de-Seine (92) a suivi une formation intra de 4 h sur Claude avec Laure Olivié (OFC Création d'Entreprise, certifié Qualiopi). Un projet par opération et des skills dédiés couvrent l'analyse de DCE, les CR, les OS et le traitement des réserves acquéreurs.",
    sections: [
      {
        title: 'Profil & Contexte',
        paragraphs: [
          "Société de maîtrise d'œuvre d'exécution pilotant des programmes neufs de logements collectifs dans les Hauts-de-Seine (92).",
        ],
      },
      {
        title: 'Problématique',
        bullets: [
          'Surcharge liée à l’analyse de DCE volumineux (CCTP, CCAP, plans) et risques de pénalités sur la diffusion tardive des CR.',
          'Gestion complexe et litigieuse des réserves acquéreurs en livraison VEFA.',
        ],
      },
      {
        title: 'Solution IA déployée',
        bullets: [
          'Formation intra-entreprise de 4 h sur Claude (Chat, Cowork, Projets) et création d’un projet par opération.',
          'Intégration de skills dédiés à l’analyse de DCE, au traitement des réserves et à la rédaction des ordres de service (OS).',
        ],
      },
      {
        title: 'Résultat mesuré',
        bullets: [
          '→ Analyse synthétique et repérage des 16 points critiques d’un DCE en 15 minutes.',
          '→ Génération et envoi des comptes rendus de chantier en 10 minutes grâce à la dictée vocale sur le terrain.',
          '→ Traitement et traçabilité des réserves acquéreurs VEFA accélérés de 50 %.',
        ],
      },
    ],
    livrables: [
      'Projet Claude par opération (instructions et documents de référence).',
      'Skills dédiés : analyse de DCE, traitement des réserves, rédaction des OS.',
      'Trame de CR MOEX compatible avec la dictée vocale sur le terrain.',
    ],
    faq: [
      {
        question: 'Peut-on dicter un CR sur chantier ?',
        answer:
          "Oui : la dictée transcrite est mise en forme par l'IA au gabarit du cabinet ; les informations absentes sont signalées « À confirmer ».",
      },
      {
        question: "Un OS rédigé par l'IA est-il valable ?",
        answer:
          'Le modèle accélère la rédaction ; le MOEX vérifie les références contractuelles et les délais de notification avant signature.',
      },
      {
        question: 'Formation possible pour une petite équipe ?',
        answer:
          'Le minimum est désormais de 5 participants par session ; une petite équipe peut rejoindre une session collective à Paris 12e.',
      },
    ],
    formationsLiees: [
      { href: LINKS.formationIaMaitriseOeuvre, label: "IA et maîtrise d'œuvre" },
      { href: LINKS.iaCompteRenduChantier, label: "CR de chantier avec l'IA" },
    ],
    ctaSrc: 'cas-moex-92',
    dateModified: '2026-12-26',
    showGainsDisclaimer: true,
    resultatKind: 'mesure',
    preuves: {
      duree: '4 h',
      apres: '16 points critiques d’un DCE repérés en 15 minutes',
    },
    hub: {
      metier: 'MOEX logements collectifs (92)',
      besoinPrincipal: 'DCE, CR, OS, réserves VEFA',
      format: 'Intra, 4 h',
    },
  },
  {
    slug: 'ia-fonctions-support-etancheite',
    metaTitle: 'Cas client IA dans l’étanchéité | Laure Olivié',
    metaDescription:
      "Fonctions support d’une entreprise d’étanchéité formées à ChatGPT et Claude : charte, assistants par poste et administratif. Présentiel IDF, Qualiopi.",
    h1: 'L’IA au service des fonctions support dans l’étanchéité',
    enBref:
      'Entreprise d’étanchéité et d’isolation de toitures-terrasses en Seine-et-Marne (77) : formation intra 7 h pour structurer les usages de ChatGPT Plus et Claude Pro au sein de l’équipe des fonctions support, avec charte de confidentialité et bibliothèque de 12 compétences métiers. Présentiel, organisme certifié Qualiopi.',
    sections: [
      {
        title: 'Profil & Contexte',
        paragraphs: [
          'Entreprise spécialisée dans l’étanchéité et l’isolation de toitures-terrasses en Seine-et-Marne (77).',
          'Session intra-entreprise de 7 h destinée à l’équipe des fonctions support (6 personnes), pour structurer les usages de l’IA et simplifier la gestion administrative.',
        ],
      },
      {
        title: 'Problématique',
        bullets: [
          'Gestion administrative chronophage.',
          'Relances clients.',
          'Courriers aux sous-traitants.',
          'Suivi des visas de la maîtrise d’œuvre.',
          'Encadrement des usages de l’IA.',
        ],
      },
      {
        title: 'Solution IA déployée',
        bullets: [
          'Formation pratique sur ChatGPT Plus et Claude Pro.',
          'Création d’une charte de confidentialité.',
          'Bibliothèque de compétences métiers (12).',
          'Sensibilisation aux risques liés aux données.',
        ],
      },
      {
        title: 'Applications métier',
        bullets: [
          'Préparation des relances clients.',
          'Rédaction des courriers administratifs.',
          'Gestion documentaire liée à la sous-traitance.',
          'Suivi des visas MOE.',
          'Préparation des comptes rendus.',
        ],
        afterNote:
          'Les bénéfices attendus portent sur le gain de temps et la régularité des livrables administratifs, avec relecture humaine systématique. Aucun résultat chiffré propre à cette entreprise n’est publié ici faute de mesure documentée.',
      },
      {
        title: 'Livrable obtenu',
        bullets: [
          '→ Charte de confidentialité des données formalisée pour l’équipe.',
          '→ Bibliothèque de 12 compétences métiers adaptée aux tâches administratives.',
          '→ Assistant métier configuré et testé sur une tâche réelle (courrier, relance ou compte rendu).',
        ],
      },
    ],
    livrables: [
      'Charte de confidentialité des données.',
      'Bibliothèque de **12 compétences** métiers adaptées aux tâches administratives.',
      'Repères d’usage responsable pour vérifier les productions de l’IA.',
    ],
    faq: [
      {
        question: 'Quels usages de l’IA pour une entreprise d’étanchéité ?',
        answer:
          'Pour les fonctions support : préparation des relances clients, courriers administratifs et sous-traitance, suivi des visas MOE et trames de comptes rendus. L’IA prépare, le collaborateur vérifie et valide. Les usages chantier ou techniques restent hors de ce cas.',
      },
      {
        question: 'Comment encadrer les données confidentielles ?',
        answer:
          'La session pose des règles de minimisation, d’anonymisation lorsque c’est pertinent, et d’interdiction de coller des données sensibles (prix de revient, RIB, paies, pièces d’identité) dans un outil grand public. Une charte interne formalise ces règles. Elle ne remplace pas un audit de conformité RGPD ou AI Act.',
      },
      {
        question: 'La formation est-elle adaptée aux fonctions support ?',
        answer:
          'Oui : l’essentiel du temps est consacré à la pratique sur les tâches administratives réelles de l’équipe (courriers, relances, suivi documentaire), sans prérequis technique BTP.',
      },
      {
        question: 'Est-il possible d’organiser une formation dans les locaux de l’entreprise ?',
        answer:
          'Oui, en intra-entreprise en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux (présentiel). Les tarifs catalogue sont identiques en session collective et en intra. Prise en charge OPCO (Atlas, Constructys, OPCO EP) selon éligibilité.',
      },
    ],
    formationsLiees: [
      { href: LINKS.formationIaBtpNiveau1BatimentTp, label: 'Les bases de l’IA dans le BTP' },
      { href: LINKS.formationMaitriserClaudeAiBtp, label: 'Maîtriser Claude AI pour le BTP' },
      {
        href: LINKS.formationAssistantsIaPersonnalisesBtp,
        label: 'Assistants IA personnalisés pour le BTP',
      },
    ],
    ctaSrc: 'cas-etancheite-77',
    dateModified: CAS_CLIENTS_DATE_MODIFIED,
    showGainsDisclaimer: false,
    resultatKind: 'livrable',
    preuves: {
      effectifForme: '6',
      duree: '7 h',
    },
    hub: {
      metier: 'Étanchéité toitures-terrasses (77)',
      besoinPrincipal: 'Fonctions support, usages IA, confidentialité',
      format: 'Intra, 7 h',
    },
  },
  {
    slug: 'ia-appels-offres-monument-historique',
    metaTitle: "Cas client : IA et appels d'offres MH | Laure Olivié",
    metaDescription:
      "Patrimoine et monuments historiques à Paris : grille Go/No Go, clauses CCAP/CCTP à risque et mémoire technique. Formation IA présentiel Qualiopi.",
    h1: "Restauration du patrimoine et monuments historiques : sécuriser le chiffrage et les mémoires techniques avec l'IA",
    enBref:
      "Une entreprise de bâtiment spécialisée dans la restauration de monuments historiques et la rénovation du patrimoine bâti à Paris (75) a suivi une formation de 4 h avec Laure Olivié (OFC Création d'Entreprise, certifié Qualiopi). Focus : grille Go/No Go, détection des clauses contractuelles à risque et automatisation de la trame de mémoire technique.",
    sections: [
      {
        title: 'Profil & Contexte',
        paragraphs: [
          'Entreprise de bâtiment spécialisée dans la restauration de monuments historiques et la rénovation du patrimoine bâti à Paris (75).',
        ],
      },
      {
        title: 'Problématique',
        bullets: [
          'Pertes de marge récurrentes dues à l’oubli de sujétions techniques spécifiques lors du chiffrage des DPGF.',
          'Temps excessif (jusqu’à 50 h) consacré à la formalisation des mémoires techniques pour les appels d’offres complexes.',
        ],
      },
      {
        title: 'Solution IA déployée',
        bullets: [
          'Formation de 4 h sur la grille d’analyse Go/No Go et la détection automatisée des clauses contractuelles à risque (CCAP/CCTP).',
          'Automatisation de la trame de mémoire technique étanchéité/patrimoine.',
        ],
      },
      {
        title: 'Résultat mesuré',
        bullets: [
          '→ Décision Go/No Go prise en 30 minutes, évitant des dizaines d’heures de chiffrage à fonds perdus.',
          '→ Identification systématique avant remise des offres des 5 clauses les plus pénalisantes (intempéries, pénalités, révision de prix).',
          '→ Temps de rédaction du mémoire technique réduit de 90 %, avec relecture humaine pour la conformité technique aux DTU.',
        ],
      },
    ],
    livrables: [
      'Grille d’analyse Go/No Go.',
      'Méthode de détection des clauses contractuelles à risque (CCAP/CCTP).',
      'Trame de mémoire technique étanchéité/patrimoine automatisée.',
    ],
    faq: [
      {
        question: "L'IA peut-elle rédiger un mémoire technique entier ?",
        answer:
          "Elle structure et rédige des sections à partir de vos références réelles ; le contenu technique et les engagements restent validés par l'entreprise.",
      },
      {
        question: 'Pourquoi une grille Go/No Go ?',
        answer:
          "Pour décider avant de chiffrer et réserver l'effort d'études aux consultations qui comptent.",
      },
      {
        question: 'Faut-il un compte payant ?',
        answer: 'Oui pour ce niveau : un compte Claude payant est requis pour utiliser les compétences avancées.',
      },
    ],
    formationsLiees: [
      { href: LINKS.formationAO, label: "IA et appels d'offres BTP" },
      { href: LINKS.iaAnalyseDce, label: "Analyse de DCE avec l'IA" },
    ],
    ctaSrc: 'cas-ao-mh',
    dateModified: CAS_CLIENTS_DATE_MODIFIED,
    showGainsDisclaimer: true,
    resultatKind: 'mesure',
    preuves: {
      duree: '4 h',
      avant: 'jusqu’à 50 h pour formaliser un mémoire technique',
      apres: 'décision Go/No Go en 30 minutes ; mémoire technique −90 % avec relecture humaine',
    },
    hub: {
      metier: 'Restauration patrimoine MH (75)',
      besoinPrincipal: 'Go/No Go, clauses, mémoire technique',
      format: 'Intra, 4 h',
    },
  },
  {
    slug: 'ia-entreprise-maconnerie-essonne',
    metaTitle: 'Cas client : IA en maçonnerie (91) | Laure Olivié',
    metaDescription:
      "Gros œuvre et maçonnerie (91) : parcours IA sur mesure avec projets Claude métiers et guide de rédaction. Intra présentiel Qualiopi en Île-de-France.",
    h1: 'Gros œuvre, maçonnerie générale et ravalement : harmoniser les écrits et accélérer les études de prix avec l’IA',
    enBref:
      "Une entreprise de gros œuvre, maçonnerie et ravalement de 75 salariés dans l'Essonne (91) a suivi un parcours de formation sur mesure avec Laure Olivié (OFC Création d'Entreprise, certifié Qualiopi). Deux sessions ont permis de créer des projets Claude métiers et un guide de rédaction interne pour harmoniser les écrits et accélérer l'analyse des dossiers de consultation.",
    sections: [
      {
        title: 'Profil & Contexte',
        paragraphs: [
          "Entreprise de gros œuvre, maçonnerie et ravalement de 75 salariés située dans l'Essonne (91).",
        ],
      },
      {
        title: 'Problématique',
        bullets: [
          'Disparités de style et de rigueur juridique dans les écrits transmis aux clients et maîtrises d’ouvrage.',
          'Temps d’étude de prix trop long pour analyser les pièces écrites et comparer les variantes techniques.',
        ],
      },
      {
        title: 'Solution IA déployée',
        bullets: [
          'Parcours de formation sur mesure de 2 sessions avec création de projets Claude métiers (Devis, Chantier, Administratif, Direction).',
          'Établissement d’un guide de rédaction interne avec consignes et formules types.',
        ],
      },
      {
        title: 'Résultat mesuré',
        bullets: [
          '→ Harmonisation complète du ton des courriers et réponses aux réclamations clients.',
          '→ Temps d’analyse des dossiers de consultation (CCTP/CCAP) réduit de 40 % par les chargés d’affaires.',
          '→ Pré-remplissage accéléré des documents administratifs de chantier (PPSPS, DOE, fiches qualité).',
        ],
      },
    ],
    livrables: [
      'Projets Claude métiers : **Devis**, **Chantier**, **Administratif**, **Direction**.',
      'Guide de rédaction interne avec consignes et formules types.',
      'Trames pour PPSPS, DOE et fiches qualité.',
    ],
    faq: [
      {
        question: 'Faut-il un abonnement payant pour créer des assistants IA ?',
        answer:
          "Pour partager des projets et assistants entre collègues, une offre d'équipe (Claude Team, par exemple) est recommandée. Le Niveau 1 se suit avec les versions gratuites.",
      },
      {
        question: 'Peut-on former toute une équipe de chantier et de bureau ensemble ?',
        answer:
          "Oui. Le programme mélange les profils, puis chacun s'appuie sur le projet Claude adapté à son poste.",
      },
      {
        question: 'La formation est-elle finançable ?',
        answer:
          "Prise en charge OPCO selon éligibilité (Constructys pour les entreprises du BTP), sans subrogation : l'entreprise règle puis se fait rembourser.",
      },
    ],
    formationsLiees: [
      { href: LINKS.formationMaitriserClaudeAiBtp, label: 'Maîtriser Claude AI pour le BTP' },
      { href: LINKS.formationIaBtpNiveau1BatimentTp, label: "Les bases de l'IA" },
    ],
    ctaSrc: 'cas-maconnerie-91',
    dateModified: CAS_CLIENTS_DATE_MODIFIED,
    showGainsDisclaimer: true,
    resultatKind: 'mesure',
    preuves: {
      duree: '2 sessions',
      apres: 'temps d’analyse des dossiers de consultation (CCTP/CCAP) réduit de 40 %',
    },
    hub: {
      metier: 'Gros œuvre / maçonnerie / ravalement (91)',
      besoinPrincipal: 'Écrits, études de prix, administratif',
      format: 'Intra, 2 sessions',
    },
  },
  {
    slug: 'ia-administratif-chantier-essonne',
    metaTitle: 'Cas client : IA et administratif BTP (91) | Laure Olivié',
    metaDescription:
      "Administratif de chantier en Essonne : 7 collaborateurs formés à l’IA pour devis, CR, PV et prompts métier. Présentiel Qualiopi en Île-de-France.",
    h1: "IA et administratif de chantier : 7 collaborateurs d'une entreprise de l'Essonne passent à la pratique",
    enBref:
      "En juin 2026, une entreprise du BTP de l'Essonne (91) a suivi 8 heures de formation intra en deux demi-journées avec Laure Olivié (OFC Création d'Entreprise, certifié Qualiopi). Direction, conducteur de travaux, chef de chantier, bureau d'études et géomètre ont travaillé sur leurs documents réels, avec un travail intersession entre les deux dates.",
    sections: [
      {
        title: 'Profil & Contexte',
        paragraphs: [
          "Entreprise du BTP en Essonne (91) : 7 collaborateurs aux profils très différents, du terrain à la direction, formés en présentiel en intra.",
        ],
      },
      {
        title: 'Problématique',
        bullets: [
          'Besoin d’un socle commun d’usage de l’IA, puis d’usages propres à chaque métier (direction, chantier, études).',
          'Documents administratifs de chantier chronophages : devis, CR, PV de réception, levée de réserves, courriers.',
        ],
      },
      {
        title: 'Solution IA déployée',
        bullets: [
          'Formation intra en 2 × 4 h avec intersession : fondamentaux, méthode de prompt CRAFT, ateliers sur documents réels.',
          'Session 2 : prompts avancés par profil, création d’un assistant IA de l’entreprise et plan d’action à 30 jours.',
        ],
      },
      {
        title: 'Livrable obtenu',
        bullets: [
          '→ 3 documents réels réécrits par participant (CR, courrier client, PV de réception).',
          '→ Top 5 des prompts de l’entreprise et guide de 10 prompts par profil.',
          '→ Assistant IA configuré avec les modèles de l’entreprise, prêt à être réutilisé en poste.',
        ],
      },
    ],
    livrables: [
      '3 documents réels réécrits par participant (CR, courrier client, PV de réception).',
      "Top 5 des prompts de l'entreprise · guide de 10 prompts par profil.",
      "Un assistant IA configuré avec les modèles de l'entreprise · plan d'action individuel.",
    ],
    faq: [
      {
        question: "Pourquoi deux demi-journées plutôt qu'une journée ?",
        answer: "L'intersession permet de tester sur le terrain et de revenir avec de vraies questions.",
      },
      {
        question: "Le géomètre ou le bureau d'études y trouvent-ils leur compte ?",
        answer: 'Oui, la session 2 consacre un temps dédié à chaque profil.',
      },
      {
        question: 'Combien de participants ?',
        answer: 'De 5 à 12 par session.',
      },
    ],
    formationsLiees: [
      {
        href: LINKS.formationConduiteTravauxSuiviChantier,
        label: 'IA et conduite de travaux',
      },
      { href: LINKS.iaCompteRenduChantier, label: "CR de chantier avec l'IA" },
    ],
    ctaSrc: 'cas-administratif-91',
    dateModified: CAS_CLIENTS_DATE_MODIFIED,
    resultatKind: 'livrable',
    preuves: {
      effectifForme: '7',
      duree: '2 × 4 h',
    },
    hub: {
      metier: 'Entreprise BTP — administratif (91)',
      besoinPrincipal: 'Administratif de chantier multi-profils',
      format: 'Intra, 2 × 4 h',
    },
  },
  {
    slug: 'ia-niveau-1-entreprise-val-d-oise',
    metaTitle: "Cas client : bases de l'IA BTP (95) | Laure Olivié",
    metaDescription:
      "Bases de l’IA pour une entreprise BTP du Val-d’Oise : direction, études, assistantes et commerciaux. Session 4 h en présentiel, organisme Qualiopi.",
    h1: "Bases de l'IA : une entreprise du BTP du Val-d'Oise embarque tous ses services",
    enBref:
      "En décembre 2026, une entreprise du BTP du Val-d'Oise (95), équipée d'une licence ChatGPT entreprise, a organisé une session intra de 4 h avec Laure Olivié (OFC Création d'Entreprise, certifié Qualiopi) pour poser un socle commun : direction, pôles travaux, études et services, métreur, assistantes et commerciaux.",
    sections: [
      {
        title: 'Profil & Contexte',
        paragraphs: [
          "Entreprise du BTP du Val-d'Oise (95), déjà équipée d'une licence ChatGPT entreprise, formant une dizaine de profils (direction, travaux, études, support, commercial).",
        ],
      },
      {
        title: 'Problématique',
        bullets: [
          "L'outil était déjà déployé ; il manquait la méthode commune.",
          "Chaque service devait savoir quoi demander à l'IA, comment vérifier la réponse et ce qu'il ne faut pas lui confier.",
        ],
      },
      {
        title: 'Solution IA déployée',
        bullets: [
          "Session Niveau 1 « Les bases de l'IA » en 4 h : fonctionnement et limites, confidentialité, méthode CRAFT.",
          "Cas d'usage par service (emails, synthèses, devis, comptes rendus) et plan d'action individuel.",
        ],
      },
      {
        title: 'Livrable obtenu',
        bullets: [
          '→ Premiers prompts métier rédigés par service, réutilisables dès le lendemain.',
          '→ Repères partagés de vérification et de confidentialité.',
          "→ Plan d'action individuel et attestation de fin de formation pour chaque participant.",
        ],
      },
    ],
    livrables: [
      'Premiers prompts métier par service.',
      'Repères de vérification et de confidentialité.',
      "Plan d'action individuel · attestation de fin de formation.",
    ],
    faq: [
      {
        question: 'Notre licence ChatGPT entreprise suffit-elle ?',
        answer: "Oui, la formation s'appuie sur l'outil déjà en place.",
      },
      {
        question: 'Tous les services peuvent-ils suivre la même session ?',
        answer:
          "Oui, c'est le principe du Niveau 1 ; les niveaux suivants se spécialisent par métier.",
      },
      {
        question: 'Combien de participants ?',
        answer: 'De 8 à 12 pour le Niveau 1.',
      },
    ],
    formationsLiees: [
      { href: LINKS.formationIaBtpNiveau1BatimentTp, label: "Les bases de l'IA" },
      {
        href: LINKS.formationIleDeFrance,
        label: 'Formation IA BTP Île-de-France',
      },
    ],
    ctaSrc: 'cas-niveau1-95',
    dateModified: CAS_CLIENTS_DATE_MODIFIED,
    resultatKind: 'livrable',
    preuves: {
      effectifForme: '≈ 10',
      duree: '4 h',
    },
    hub: {
      metier: "Entreprise BTP — bases IA (95)",
      besoinPrincipal: "Bases de l'IA, tous services",
      format: 'Intra, 4 h',
    },
  },
  {
    slug: 'ia-menuiserie-charpente-cpb-ffb',
    metaTitle: 'Cas client : IA menuiserie, CPB · FFB | Laure Olivié',
    metaDescription:
      "Menuiserie et charpente avec la CPB (FFB) : devis DTU, DOE, PV et communication formés à l’IA. Session présentiel à Paris, organisme Qualiopi.",
    h1: "Métiers du bois : la Chambre des Professionnels du Bois (FFB) forme ses adhérents à l'IA",
    enBref:
      "En septembre 2026, la CPB · FFB a organisé deux sessions collectives de 4 h à Paris avec Laure Olivié (OFC Création d'Entreprise, certifié Qualiopi). Dirigeants d'entreprises de menuiserie, charpente, agencement et parquets, chargés d'affaires et fonctions support ont appliqué l'IA à leurs devis, documents de chantier et communication.",
    sections: [
      {
        title: 'Profil & Contexte',
        paragraphs: [
          'Chambre des Professionnels du Bois (CPB · FFB) : sessions collectives pour adhérents menuiserie, charpente, agencement et parquets, en présentiel à Paris.',
        ],
      },
      {
        title: 'Problématique',
        bullets: [
          'Donner aux adhérents un premier niveau opérationnel d’IA, centré sur les métiers du bois.',
          'Accélérer devis (références DTU), documents de chantier (DOE, PV) et communication avant/après.',
        ],
      },
      {
        title: 'Solution IA déployée',
        bullets: [
          'Deux sessions collectives de 4 h : fondamentaux, RGPD, devis et chiffrage, documents de chantier, communication.',
          'Ateliers sur documents métier (bordereaux, CCTP, notes vocales) avec relecture humaine des références DTU.',
        ],
      },
      {
        title: 'Livrable obtenu',
        bullets: [
          '→ Kits de prompts devis, gestion de chantier et communication prêts à réutiliser.',
          '→ Trames DOE, PV de réception et CR adaptées aux entreprises du bois.',
          '→ Calendrier éditorial type pour la visibilité avant/après chantier.',
        ],
      },
    ],
    livrables: [
      'Fiche-mémo de méthode · kits de prompts devis, gestion de chantier et communication.',
      'Trames DOE, PV de réception et CR.',
      'Calendrier éditorial type.',
    ],
    faq: [
      {
        question: "L'IA connaît-elle les DTU ?",
        answer:
          "Elle peut citer les DTU applicables, mais chaque référence doit être vérifiée dans la version en vigueur avant d'être portée sur un devis.",
      },
      {
        question: 'Faut-il un compte payant ?',
        answer: 'Non, les versions gratuites suffisent pour ce niveau.',
      },
      {
        question: 'Une chambre syndicale peut-elle organiser une session pour ses adhérents ?',
        answer: "Oui, c'est le format proposé avec les chambres de la FFB.",
      },
    ],
    formationsLiees: [
      { href: LINKS.formationIaBtpNiveau1BatimentTp, label: "Les bases de l'IA" },
      { href: LINKS.partenaires, label: 'Partenaires' },
    ],
    ctaSrc: 'cas-cpb-ffb',
    dateModified: CAS_CLIENTS_DATE_MODIFIED,
    resultatKind: 'livrable',
    preuves: {
      duree: '2 sessions de 4 h',
    },
    hub: {
      metier: 'Menuiserie, charpente (CPB · FFB)',
      besoinPrincipal: 'Devis DTU, DOE, communication',
      format: 'Session collective, 2 sessions',
    },
  },
  {
    slug: 'ia-entreprises-batiment-ffb',
    metaTitle: 'Cas client : IA bâtiment avec la FFB | Laure Olivié',
    metaDescription:
      "Sessions collectives FFB en Île-de-France : dirigeants, chefs de chantier et assistantes formés à l’IA pour devis, DOE, planning et réseaux sociaux.",
    h1: "Entreprises du bâtiment : des sessions collectives avec la FFB pour démarrer avec l'IA",
    enBref:
      "Avec la FFB, Laure Olivié (OFC Création d'Entreprise, certifié Qualiopi) anime en Île-de-France des sessions collectives de 4 h pour les entreprises du bâtiment de tous corps d'état. Chefs d'entreprise, chefs de chantier, conducteurs de travaux et assistantes y travaillent sur leurs propres devis et documents.",
    sections: [
      {
        title: 'Profil & Contexte',
        paragraphs: [
          "Sessions collectives organisées avec la FFB en Île-de-France : TPE et PME du bâtiment de tous corps d'état (chefs d'entreprise, chefs de chantier, conducteurs de travaux, assistantes).",
        ],
      },
      {
        title: 'Problématique',
        bullets: [
          "Des entreprises qui n'ont pas la taille pour une session intra, mais les mêmes besoins d'efficacité administrative et commerciale.",
          'Gagner du temps sur les devis, le DOE, le planning et la visibilité sans surpromettre de gains chiffrés.',
        ],
      },
      {
        title: 'Solution IA déployée',
        bullets: [
          'Session collective de 4 h : fondamentaux, méthode de prompt, devis et chiffrage, gestion de chantier, visibilité.',
          'Travail sur les documents apportés par les participants, avec vérification humaine systématique.',
        ],
      },
      {
        title: 'Livrable obtenu',
        bullets: [
          '→ Kits de prompts BTP (devis, chantier, réseaux sociaux) remis en fin de session.',
          '→ Trame de grille tarifaire (déboursé + frais + marge) pour structurer le chiffrage.',
          "→ Plan d'action individuel à 30 jours pour ancrer les premiers usages.",
        ],
      },
    ],
    livrables: [
      'Kits de prompts BTP, devis et chiffrage, gestion de chantier, réseaux sociaux.',
      'Trame de grille tarifaire.',
      "Plan d'action individuel.",
    ],
    faq: [
      {
        question: 'Une entreprise peut-elle inscrire une seule personne ?',
        answer: 'Oui, via les sessions collectives organisées avec la FFB.',
      },
      {
        question: "Faut-il être à l'aise en informatique ?",
        answer:
          'Non : savoir utiliser un ordinateur suffit, les versions gratuites des outils sont utilisées.',
      },
      {
        question: 'Comment financer ?',
        answer:
          'Prise en charge OPCO (Atlas, Constructys, OPCO EP) selon éligibilité, sans subrogation ; formation non éligible au CPF.',
      },
    ],
    formationsLiees: [
      { href: LINKS.formationIaBtpNiveau1BatimentTp, label: "Les bases de l'IA" },
      { href: LINKS.iaDevis, label: "Devis bâtiment avec l'IA" },
    ],
    ctaSrc: 'cas-ffb',
    dateModified: CAS_CLIENTS_DATE_MODIFIED,
    resultatKind: 'livrable',
    preuves: {
      duree: '4 h',
    },
    hub: {
      metier: "Tous corps d'état (FFB)",
      besoinPrincipal: 'Devis, administratif, visibilité',
      format: 'Session collective, 4 h',
    },
  },

] as const;

const FICHES_BY_SLUG = new Map(
  CAS_CLIENTS.filter((f): f is CasClientFiche => Boolean(f?.slug)).map((f) => [f.slug, f]),
);

/** Ordre hub : 5 cas structurés (résultats) puis 4 interventions / fédérations. */
const CAS_CLIENTS_HUB_ORDER: readonly string[] = [
  'ia-maitrise-oeuvre-tce-agencement',
  'ia-moex-logements-collectifs',
  'ia-fonctions-support-etancheite',
  'ia-appels-offres-monument-historique',
  'ia-entreprise-maconnerie-essonne',
  'ia-administratif-chantier-essonne',
  'ia-niveau-1-entreprise-val-d-oise',
  'ia-menuiserie-charpente-cpb-ffb',
  'ia-entreprises-batiment-ffb',
];

function withPremium(fiche: CasClientFiche): CasClientFiche {
  const premium = getCasClientPremium(fiche.slug) ?? fiche.premium;
  return premium ? { ...fiche, premium } : fiche;
}

export function getCasClientsOrdered(): readonly CasClientFiche[] {
  const ordered = CAS_CLIENTS_HUB_ORDER.map((slug) => FICHES_BY_SLUG.get(slug)).filter(
    (f): f is CasClientFiche => f != null,
  );
  const seen = new Set(ordered.map((f) => f.slug));
  return [...ordered, ...CAS_CLIENTS.filter((f) => !seen.has(f.slug))].map(withPremium);
}

export function getCasClientBySlug(slug: string): CasClientFiche | undefined {
  const fiche = FICHES_BY_SLUG.get(slug);
  if (!fiche) return undefined;
  return withPremium(fiche);
}

export function getAllCasClientSlugs(): string[] {
  return getCasClientsOrdered().map((f) => f.slug);
}

export function getCasClientsHubRows(): CasClientHubRow[] {
  return getCasClientsOrdered().map((f) => ({
    ...f.hub,
    slug: f.slug,
    href: casClientPath(f.slug),
  }));
}

/** Formation catalogue → cas clients qui la citent dans `formationsLiees`. */
const FORMATION_HREF_TO_CODE: Partial<Record<string, FormationCatalogueCode>> = {
  [LINKS.formationIaBtpNiveau1BatimentTp]: 'NIV-01',
  [LINKS.formationAO]: 'NIV-02',
  [LINKS.formationConduiteTravauxSuiviChantier]: 'NIV-03',
  [LINKS.formationMaitriserClaudeAiBtp]: 'NIV-04',
  [LINKS.formationIaMaitriseOeuvre]: 'NIV-05',
};

export function getCasClientsForFormationCode(
  code: FormationCatalogueCode,
): readonly CasClientFiche[] {
  return CAS_CLIENTS.filter((fiche) =>
    fiche.formationsLiees.some((l) => FORMATION_HREF_TO_CODE[l.href] === code),
  );
}
