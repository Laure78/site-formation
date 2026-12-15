/**
 * Cas clients — hub `/cas-clients` + 9 fiches.
 * Contenu source : `docs/cas-clients-laureolivie.md` (sections 1 et 3) — textes non reformulés.
 * Aucun nom d’entreprise cliente.
 */
import { formatContentUpdatedLabel } from '@/lib/content-updated-at';
import { LINKS } from '@/lib/internal-links';
import type { FormationCatalogueCode } from '@/lib/formation-catalogue-visibility';
import {
  SITE,
  SITE_AREA_SERVED_LABEL,
  SITE_PERSON_JOB_TITLE,
  siteSiegeParis12,
} from '@/lib/site-config';

export const CAS_CLIENTS_DATE_MODIFIED = '2026-12-15' as const;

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
  dateModified: typeof CAS_CLIENTS_DATE_MODIFIED;
  /** Colonnes tableau hub. */
  hub: Omit<CasClientHubRow, 'slug' | 'href'>;
};

/** Ligne Format — présentiel IDF, siège inter depuis site-config. */
export function casClientFormatLine(): string {
  return `formation en présentiel en ${SITE_AREA_SERVED_LABEL}, en inter à ${siteSiegeParis12()} ou en intra dans vos locaux, avec ${SITE.marque} et l'équipe d'${SITE.raisonSociale} (certifié Qualiopi).`;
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
  metaTitle: 'Cas clients formation IA BTP | Laure Olivié',
  metaDescription:
    "Maçonnerie, maîtrise d'œuvre, étanchéité, menuiserie : découvrez comment des entreprises du BTP d'Île-de-France se forment à l'IA avec Laure Olivié.",
  h1: "Cas clients : comment les entreprises du BTP d'Île-de-France se forment à l'IA",
  enBref:
    "Laure Olivié et l'équipe d'OFC Création d'Entreprise, organisme de formation certifié Qualiopi, forment les PME du BTP à ChatGPT et Claude, en présentiel en Île-de-France. Chaque cas ci-dessous décrit un besoin réel, le programme construit et les livrables produits en séance sur les documents de l'entreprise.",
  pointsCommuns: [
    "Des documents réels : les ateliers s'appuient sur les devis, CR, DCE ou courriers des participants, complétés si besoin par des dossiers d'exercice.",
    "Une règle d'or : l'IA prépare, le professionnel vérifie et signe.",
    'Une méthode de prompt unique : CRAFT (Contexte – Rôle – Action – Format – Ton).',
    'Un livrable par module : prompts, gabarits ou assistant IA réutilisables dès le lendemain.',
  ] as const,
  ctaSrc: 'cas-clients-hub',
  dateModified: CAS_CLIENTS_DATE_MODIFIED,
} as const;

export const CAS_CLIENTS: readonly CasClientFiche[] = [
  {
    slug: 'ia-entreprise-maconnerie-essonne',
    metaTitle: 'Cas client : IA en maçonnerie (91) | Laure Olivié',
    metaDescription:
      "Une entreprise de maçonnerie de l'Essonne a créé ses assistants IA Claude pour les devis, comptes rendus et emails. Formation intra en présentiel, Qualiopi.",
    h1: "Formation IA en maçonnerie : des assistants Claude sur mesure pour une entreprise de l'Essonne",
    enBref:
      "Une entreprise de maçonnerie de l'Essonne (91) a suivi en 2026 un parcours intra animé par Laure Olivié (OFC Création d'Entreprise, certifié Qualiopi). Après une première demi-journée sur les bases de l'IA, l'équipe a construit ses propres assistants Claude pour les devis, les comptes rendus de chantier et les emails, à partir de ses modèles de documents.",
    sections: [
      {
        title: 'Le client et son besoin',
        paragraphs: [
          "Une PME de maçonnerie et gros œuvre en Essonne. Participants : dirigeant, conducteurs de travaux, chargés d'affaires, assistantes et fonctions support. L'entreprise dispose d'une offre Claude Team et utilise Outlook. Le besoin : sortir de l'usage « au coup par coup » de l'IA et disposer d'outils communs à toute l'équipe.",
        ],
      },
      {
        title: 'Le programme construit',
        bullets: [
          '**Session 1 (juin 2026, 4 h)** — Fondamentaux : création et configuration des comptes, méthode de prompt CRAFT, cas bureau et chantier (emails, synthèse de CCTP, ordre du jour, réponses aux réclamations), traitement d\'un cas réel de l\'entreprise.',
          '**Session 2 (octobre 2026, 4 h)** — Assistants sur mesure, uniquement sur Claude : Projects alimentés avec les modèles de devis, procédures et charte de l\'entreprise ; un assistant par poste.',
          '**Sessions suivantes** programmées avec les mêmes participants (décembre 2026, mars 2027).',
        ],
      },
    ],
    livrables: [
      'Fiche mémo « Mes 10 prompts BTP essentiels » personnalisée.',
      'Assistants Claude : **Devis & chiffrage**, **Comptes rendus de chantier** (CR structuré depuis des notes brutes), **Emails & courriers** (réponses clients, relances, réclamations), **Administratif** (PPSPS, DOE, fiches qualité).',
      "Un modèle de **charte d'usage de l'IA** pour l'entreprise.",
    ],
    faq: [
      {
        question: 'Faut-il un abonnement payant pour créer des assistants IA ?',
        answer:
          "Pour partager des assistants entre collègues, une offre d'équipe (Claude Team, par exemple) est recommandée. Le Niveau 1 se suit avec les versions gratuites.",
      },
      {
        question: 'Peut-on former toute une équipe de chantier et de bureau ensemble ?',
        answer:
          "Oui. Le programme mélange les profils, puis chacun crée l'assistant adapté à son poste.",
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
    hub: {
      metier: 'Maçonnerie / gros œuvre (91)',
      besoinPrincipal: 'Assistants IA devis, CR, emails',
      format: 'Intra, 3 sessions de 4 h',
    },
  },
  {
    slug: 'ia-maitrise-oeuvre-tce-agencement',
    metaTitle: "Cas client : IA et maîtrise d'œuvre TCE | Laure Olivié",
    metaDescription:
      "Un cabinet de maîtrise d'œuvre TCE a formé son équipe à Claude pour rédiger CCTP, DPGF, comptes rendus et plannings. Formation à Paris, Qualiopi, OPCO Atlas.",
    h1: "IA et maîtrise d'œuvre : un cabinet TCE outille son équipe pour les CCTP, DPGF, CR et plannings",
    enBref:
      "En novembre 2026, un cabinet de maîtrise d'œuvre tous corps d'état spécialisé dans l'agencement de bureaux et de magasins a suivi une formation de 4 h à Paris avec Laure Olivié. L'équipe repart avec une base de 26 prompts et 6 skills Claude couvrant ses tâches récurrentes : CCTP, notice sécurité incendie, DPGF, comparatif des offres, CR de chantier et planning.",
    sections: [
      {
        title: 'Le client et son besoin',
        paragraphs: [
          "Un cabinet de MOE TCE travaillant pour un réseau d'agences et une enseigne de distribution, avec des chantiers d'agencement courts (1 à 2 mois). Besoins exprimés lors de la visio préalable : CCTP à partir d'un contrat cadre, descriptif et notice de sécurité incendie, DPGF en quantités, CR et rapport quotidien avec photos, planning de chantier court, emails récurrents.",
        ],
      },
      {
        title: 'Le programme construit',
        bullets: [
          "Configuration d'un **projet Claude par client** (instructions, contrat cadre, CCTP types, gabarits du cabinet).",
          'Prompts structurés en 6 blocs : Rôle, Contexte, Tâche, Format, Règles, Contrôle.',
          'Ateliers sur les pièces réelles du cabinet : CCTP d\'un lot, contrôle de cohérence CCTP / DPGF / plans, comparatif des offres, CR depuis une dictée et des photos, planning avec chemin critique.',
          "Usage de **Claude dans Chrome** (veille BOAMP, vérification d'un texte sur Légifrance) et de **tâches planifiées** (point hebdomadaire, relances, rapport quotidien) — toujours en brouillon, jamais d'envoi automatique.",
        ],
      },
    ],
    livrables: [
      "Base de **26 prompts** classés par tâche, avec une liste « À vérifier » sous chacun.",
      '**6 skills Claude** installables : CCTP, DPGF, CR de chantier, planning, emails, bibliothèque.',
      "Règles communes : citer la source de chaque exigence, ne jamais inventer une norme, une quantité ou un prix, finir par « Points à vérifier par le MOE ».",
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
          'Nous ne le recommandons pas comme méthode fiable : l\'IA structure le DPGF et la numérotation, les quantités se recoupent avec la DAO.',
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
    hub: {
      metier: "Maîtrise d'œuvre TCE agencement",
      besoinPrincipal: 'CCTP, DPGF, CR, planning',
      format: 'Intra, 4 h',
    },
  },
  {
    slug: 'ia-moex-logements-collectifs',
    metaTitle: 'Cas client : IA pour MOEX logements | Laure Olivié',
    metaDescription:
      "Gérant et MOEX d'un cabinet des Hauts-de-Seine formés à l'IA : analyse de DCE, CR de chantier, OS, réserves et suivi acquéreurs. Présentiel, Qualiopi.",
    h1: "IA et maîtrise d'œuvre d'exécution : un cabinet MOEX en logements collectifs structure ses écrits de chantier",
    enBref:
      "En juin 2026, le gérant et deux MOEX d'un cabinet de maîtrise d'œuvre d'exécution des Hauts-de-Seine (92) ont suivi 4 h de formation intra avec Laure Olivié. Les 4 modules ont été menés sur leurs propres DCE, comptes rendus, ordres de service et listes de réserves.",
    sections: [
      {
        title: 'Le client et son besoin',
        paragraphs: [
          "Une petite équipe (3 personnes) qui suit plusieurs opérations de logements collectifs. Le temps part dans l'écrit : CR hebdomadaires, OS, courriers aux entreprises, réserves, réponses aux acquéreurs.",
        ],
      },
      {
        title: 'Le programme construit',
        numbered: [
          '**Analyse et conformité d\'un DCE** — CCTP, CCAP, bordereaux ; alertes (délais, pénalités, garanties) ; incohérences CCTP / plans / DPGF.',
          '**Comptes rendus de chantier** — trame MOEX par corps d\'état, dictée sur smartphone, légendes de photos.',
          '**Courriers, OS et actes** — OS de démarrage, arrêt, reprise ; mise en demeure, constat de carence ; contrôle des références CCAG.',
          '**Réserves, réception et suivi acquéreurs** — fiche de réserve photo + dictée, pré-PV de réception, réponses TMA, tableau GPA.',
        ],
      },
    ],
    livrables: [
      "Fiche-type d'analyse DCE (30 points) · gabarit de CR MOEX et prompt de transcription vocale · pack de 15 modèles d'actes (OS, courriers, avenants) · modèle de suivi des réserves et tableau GPA · 8 prompts de réponses acquéreurs · plan d'action individuel.",
    ],
    faq: [
      {
        question: 'Peut-on dicter un CR sur chantier ?',
        answer:
          "Oui : la dictée transcrite est mise en forme par l'IA au gabarit du cabinet ; les informations absentes sont signalées « À confirmer ».",
      },
      {
        question: 'Un OS rédigé par l\'IA est-il valable ?',
        answer:
          'Le modèle accélère la rédaction ; le MOEX vérifie les références contractuelles et les délais de notification avant signature.',
      },
      {
        question: 'Formation possible pour 3 personnes ?',
        answer:
          'Le minimum est désormais de 5 participants par session ; une petite équipe peut rejoindre une session inter à Paris 12e.',
      },
    ],
    formationsLiees: [
      { href: LINKS.formationIaMaitriseOeuvre, label: "IA et maîtrise d'œuvre" },
      { href: LINKS.iaCompteRenduChantier, label: "CR de chantier avec l'IA" },
    ],
    ctaSrc: 'cas-moex-92',
    dateModified: CAS_CLIENTS_DATE_MODIFIED,
    hub: {
      metier: 'MOEX logements collectifs (92)',
      besoinPrincipal: 'DCE, CR, OS, réserves, GPA',
      format: 'Intra, 4 h',
    },
  },
  {
    slug: 'ia-administratif-chantier-essonne',
    metaTitle: 'Cas client : IA et administratif BTP (91) | Laure Olivié',
    metaDescription:
      "7 collaborateurs d'une entreprise BTP de l'Essonne formés à l'IA : devis, CR, PV de réception, prompts par métier et assistant IA d'entreprise.",
    h1: "IA et administratif de chantier : 7 collaborateurs d'une entreprise de l'Essonne passent à la pratique",
    enBref:
      "En juin 2026, une entreprise du BTP de l'Essonne (91) a suivi 8 heures de formation intra en deux demi-journées avec Laure Olivié. Direction, conducteur de travaux, chef de chantier, bureau d'études et géomètre ont travaillé sur leurs documents réels, avec un travail intersession entre les deux dates.",
    sections: [
      {
        title: 'Le client et son besoin',
        paragraphs: [
          "Un groupe de 7 profils très différents, du terrain à la direction. L'enjeu : un socle commun, puis des usages propres à chaque métier.",
        ],
      },
      {
        title: 'Le programme construit',
        bullets: [
          '**Session 1** — fondamentaux et méthode de prompt ; administratif de chantier (devis depuis un descriptif, relance d\'impayé, planning de phases, CR depuis des notes, PV de réception, levée de réserves, courrier de DGD) ; atelier en binômes.',
          '**Intersession** — chaque participant teste 2 prompts sur son poste et partage ses retours.',
          '**Session 2** — prompts avancés par profil (point hebdo chantier, OS sous-traitant, analyse de CCTP, note de comparaison de variantes, tableau de bord de direction) ; création d\'un **assistant IA de l\'entreprise** ; plan d\'action à 30 jours.',
        ],
      },
    ],
    livrables: [
      "3 documents réels réécrits par participant (CR, courrier client, PV de réception) · top 5 des prompts de l'entreprise · guide de 10 prompts par profil · un assistant IA configuré avec les modèles de l'entreprise · plan d'action individuel.",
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
    hub: {
      metier: 'Entreprise BTP (91)',
      besoinPrincipal: 'Administratif de chantier',
      format: 'Intra, 2 × 4 h',
    },
  },
  {
    slug: 'ia-fonctions-support-etancheite',
    metaTitle: 'Cas client : IA et étanchéité (77) | Laure Olivié',
    metaDescription:
      "Une entreprise d'étanchéité de Seine-et-Marne a formé ses fonctions support : littératie IA (AI Act), ChatGPT, Claude et assistant par poste. 7 h, présentiel.",
    h1: "Fonctions support du BTP : une entreprise d'étanchéité forme ses équipes à l'IA et à l'AI Act",
    enBref:
      "En octobre 2026, 6 collaboratrices des fonctions support d'une entreprise familiale d'étanchéité de toitures-terrasses (77) ont suivi une journée de 7 h animée par Laure Olivié. Au programme : littératie IA au sens de l'article 4 de l'AI Act, fonctionnalités clés de ChatGPT et de Claude, méthode de prompt et création d'un assistant IA par poste.",
    sections: [
      {
        title: 'Le client et son besoin',
        paragraphs: [
          "Assistantes travaux, assistante polyvalente, comptable, direction administrative et financière. Priorités relevées dans les questionnaires préalables : courriers, mails, CR, relances et suivi administratif. Freins exprimés : **confidentialité des données** et **fiabilité des réponses**.",
        ],
      },
      {
        title: 'Le programme construit',
        numbered: [
          "**Littératie IA et AI Act** — fonctionnement (tokens, probabilités, hallucinations), données à protéger, obligation de littératie IA depuis le 2 février 2025.",
          '**Fonctionnalités clés** — Projects, assistants, création de fichiers Word/Excel/PDF, une même tâche testée sur les deux outils.',
          '**Bien prompter** — d\'une demande floue à un prompt fiable, relecture par l\'IA, vérification des faits.',
          "**Créer son assistant** — un assistant par poste, avec le vocabulaire de l'étanchéité et les modèles de l'entreprise.",
        ],
      },
    ],
    livrables: [
      "Repères d'usage responsable · 3 à 5 prompts validés par participante · un assistant métier configuré et testé sur une tâche réelle (courrier, relance ou CR).",
    ],
    faq: [
      {
        question: "L'AI Act concerne-t-il une PME du BTP ?",
        answer:
          "Oui : toute entreprise qui utilise l'IA doit assurer un niveau suffisant de littératie IA à son personnel (article 4).",
      },
      {
        question: 'Comment rassurer sur la confidentialité ?',
        answer:
          "La formation pose des règles claires : ce qu'on peut confier à l'IA, ce qu'on anonymise, ce qu'on ne dépose jamais.",
      },
      {
        question: 'Une formation adaptée aux non-techniciennes ?',
        answer: 'Oui, 80 % de pratique sur les tâches réelles d\'assistanat.',
      },
    ],
    formationsLiees: [
      { href: LINKS.formationIaBtpNiveau1BatimentTp, label: "Les bases de l'IA" },
      { href: LINKS.formationMaitriserClaudeAiBtp, label: 'Maîtriser Claude AI pour le BTP' },
    ],
    ctaSrc: 'cas-etancheite-77',
    dateModified: CAS_CLIENTS_DATE_MODIFIED,
    hub: {
      metier: 'Étanchéité toitures-terrasses (77)',
      besoinPrincipal: 'Fonctions support, AI Act',
      format: 'Intra, 7 h',
    },
  },
  {
    slug: 'ia-appels-offres-monument-historique',
    metaTitle: "Cas client : IA et appels d'offres MH | Laure Olivié",
    metaDescription:
      "12 professionnels d'un groupe de restauration du patrimoine formés à Claude : analyse de DCE, Go/No Go et mémoire technique. Intra, Hauts-de-Seine.",
    h1: "Appels d'offres patrimoniaux : un groupe de restauration Monument Historique crée ses assistants IA",
    enBref:
      "En mai 2026, 12 participants de deux entités d'un groupe de restauration du patrimoine (couverture-plomberie d'art, maçonnerie-pierre) ont suivi 4 h de formation intra dans les Hauts-de-Seine (92). Avec Laure Olivié, ils ont appliqué Claude à toute la chaîne de réponse : analyse du DCE, décision Go/No Go et rédaction du mémoire technique.",
    sections: [
      {
        title: 'Le client et son besoin',
        paragraphs: [
          "Chargés d'affaires, conducteurs de travaux, responsables études de prix et dirigeants intervenant sur des marchés Monument Historique. Enjeu : répondre mieux, et surtout ne plus perdre de temps sur des consultations non rentables.",
        ],
      },
      {
        title: 'Le programme construit',
        numbered: [
          "**Analyser un DCE MH** — skill d'analyse, travail en sous-groupes par entité sur un DCE d'exercice, auto-évaluation de la production par l'IA jouant l'évaluateur public.",
          '**Go/No Go et rentabilité** — grille collective à 9 critères pondérés sur 100 points ; top 5 des clauses du CCAP qui pèsent sur la marge et leviers associés.',
          '**Mémoire technique** — 3 variantes de plan, rédaction de la section méthodologie, paragraphe commun aux entités du groupe.',
          "**Ancrage** — bibliothèque de prompts, règles de confidentialité, application à une consultation réelle en cours.",
        ],
        afterNote:
          "Évaluation par quiz d'entrée et de sortie identiques (mesure du différentiel d'acquis).",
      },
    ],
    livrables: [
      "Fiche d'analyse DCE (18 informations critiques) · grille Go/No Go à 9 critères · section méthodologie rédigée · bibliothèque de prompts personnelle · plan d'action à 30 jours.",
    ],
    faq: [
      {
        question: "L'IA peut-elle rédiger un mémoire technique entier ?",
        answer:
          'Elle structure et rédige des sections à partir de vos références réelles ; le contenu technique et les engagements restent validés par l\'entreprise.',
      },
      {
        question: 'Pourquoi une grille Go/No Go ?',
        answer:
          "Pour décider avant de chiffrer et réserver l'effort d'études aux consultations qui comptent.",
      },
      {
        question: 'Faut-il un compte payant ?',
        answer: 'Oui pour ce niveau : un compte Claude payant est requis pour utiliser les skills.',
      },
    ],
    formationsLiees: [
      { href: LINKS.formationAO, label: "IA et appels d'offres BTP" },
      { href: LINKS.iaAnalyseDce, label: "Analyse de DCE avec l'IA" },
    ],
    ctaSrc: 'cas-ao-mh',
    dateModified: CAS_CLIENTS_DATE_MODIFIED,
    hub: {
      metier: 'Restauration patrimoine MH (92)',
      besoinPrincipal: "Appels d'offres, mémoire technique",
      format: 'Intra, 4 h',
    },
  },
  {
    slug: 'ia-niveau-1-entreprise-val-d-oise',
    metaTitle: "Cas client : bases de l'IA BTP (95) | Laure Olivié",
    metaDescription:
      "Directeur, responsables de pôle, métreur, assistantes et commerciaux d'une entreprise du Val-d'Oise formés aux bases de l'IA. 4 h en présentiel, Qualiopi.",
    h1: "Bases de l'IA : une entreprise du BTP du Val-d'Oise embarque tous ses services",
    enBref:
      "En décembre 2026, une entreprise du BTP du Val-d'Oise (95), équipée d'une licence ChatGPT entreprise, a organisé une session intra de 4 h avec Laure Olivié pour poser un socle commun : direction, pôles travaux, études et services, métreur, assistantes et commerciaux.",
    sections: [
      {
        title: 'Le client et son besoin',
        paragraphs: [
          "L'outil était déjà déployé ; il manquait la méthode. Objectif : que chaque service sache quoi demander à l'IA, comment vérifier la réponse et ce qu'il ne faut pas lui confier.",
        ],
      },
      {
        title: 'Le programme construit',
        paragraphs: [
          "Niveau 1 « Les bases de l'IA » : fonctionnement et limites, confidentialité, méthode CRAFT, cas d'usage par service (emails, synthèses, devis, comptes rendus), plan d'action individuel.",
        ],
      },
    ],
    livrables: [
      "Premiers prompts métier par service · repères de vérification et de confidentialité · plan d'action individuel · attestation de fin de formation.",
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
    hub: {
      metier: 'Entreprise BTP (95)',
      besoinPrincipal: "Bases de l'IA, 10 profils",
      format: 'Intra, 4 h',
    },
  },
  {
    slug: 'ia-menuiserie-charpente-cpb-ffb',
    metaTitle: 'Cas client : IA menuiserie, CPB · FFB | Laure Olivié',
    metaDescription:
      'Avec la Chambre des Professionnels du Bois (FFB), des entreprises de menuiserie et charpente se forment à l\'IA : devis DTU, DOE, PV, communication. Paris.',
    h1: "Métiers du bois : la Chambre des Professionnels du Bois (FFB) forme ses adhérents à l'IA",
    enBref:
      "En septembre 2026, la CPB · FFB a organisé deux sessions inter-entreprises de 4 h à Paris 17e avec Laure Olivié. Dirigeants d'entreprises de menuiserie, charpente, agencement et parquets, chargés d'affaires et fonctions support ont appliqué l'IA à leurs devis, documents de chantier et communication.",
    sections: [
      {
        title: 'Le client et son besoin',
        paragraphs: [
          'Une chambre syndicale qui veut donner à ses adhérents un premier niveau opérationnel, centré sur les métiers du bois.',
        ],
      },
      {
        title: 'Le programme construit',
        numbered: [
          '**Fondamentaux** — outils, structure d\'un prompt, RGPD, cas propres aux entreprises du bois (dont la traduction de consignes pour les compagnons non francophones).',
          '**Devis et chiffrage** — description technique depuis une ligne de bordereau, références DTU à vérifier, checklist des postes oubliés, lecture d\'un CCTP avant chiffrage.',
          '**Documents de chantier** — DOE, PV de réception, levée de réserves, CR depuis une note vocale, offres d\'emploi.',
          "**Communication** — publications avant/après, calendrier éditorial d'un mois.",
        ],
      },
    ],
    livrables: [
      'Fiche-mémo de méthode · kits de prompts devis, gestion de chantier et communication · trames DOE, PV de réception et CR · calendrier éditorial type.',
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
    hub: {
      metier: 'Menuiserie, charpente (CPB · FFB)',
      besoinPrincipal: 'Devis DTU, DOE, communication',
      format: 'Inter, 2 sessions',
    },
  },
  {
    slug: 'ia-entreprises-batiment-ffb',
    metaTitle: 'Cas client : IA bâtiment avec la FFB | Laure Olivié',
    metaDescription:
      "Sessions inter FFB en Île-de-France : chefs d'entreprise, chefs de chantier et assistantes formés à l'IA pour devis, DOE, planning et réseaux sociaux.",
    h1: "Entreprises du bâtiment : des sessions inter avec la FFB pour démarrer avec l'IA",
    enBref:
      "Avec la FFB, Laure Olivié anime en Île-de-France des sessions inter-entreprises de 4 h pour les entreprises du bâtiment de tous corps d'état. Chefs d'entreprise, chefs de chantier, conducteurs de travaux et assistantes y travaillent sur leurs propres devis et documents.",
    sections: [
      {
        title: 'Le client et son besoin',
        paragraphs: [
          "Des TPE et PME du bâtiment qui n'ont pas la taille pour une session intra, mais qui ont les mêmes besoins : gagner du temps sur l'administratif et le commercial.",
        ],
      },
      {
        title: 'Le programme construit',
        numbered: [
          '**Fondamentaux** — outils, méthode de prompt, vérification d\'une réponse, RGPD.',
          '**Devis et chiffrage** — devis par postes, grille tarifaire (déboursé + frais + marge), postes sous-évalués.',
          '**Gestion de chantier** — rapport de fin de chantier, sommaire de DOE, planning et replanification après un aléa.',
          '**Visibilité** — idées de contenus, calendrier éditorial, plan d\'action à 30 jours.',
        ],
      },
    ],
    livrables: [
      'Kits de prompts BTP, devis et chiffrage, gestion de chantier, réseaux sociaux · trame de grille tarifaire · plan d\'action individuel.',
    ],
    faq: [
      {
        question: 'Une entreprise peut-elle inscrire une seule personne ?',
        answer: 'Oui, via les sessions inter organisées avec la FFB.',
      },
      {
        question: "Faut-il être à l'aise en informatique ?",
        answer:
          'Non : savoir utiliser un ordinateur suffit, les versions gratuites des outils sont utilisées.',
      },
      {
        question: 'Comment financer ?',
        answer:
          'Prise en charge OPCO/Constructys selon éligibilité, sans subrogation ; formation non éligible au CPF.',
      },
    ],
    formationsLiees: [
      { href: LINKS.formationIaBtpNiveau1BatimentTp, label: "Les bases de l'IA" },
      { href: LINKS.iaDevis, label: "Devis bâtiment avec l'IA" },
    ],
    ctaSrc: 'cas-ffb',
    dateModified: CAS_CLIENTS_DATE_MODIFIED,
    hub: {
      metier: "Tous corps d'état (FFB)",
      besoinPrincipal: 'Devis, administratif, visibilité',
      format: 'Inter, 4 h',
    },
  },
] as const;

const FICHES_BY_SLUG = new Map(CAS_CLIENTS.map((f) => [f.slug, f]));

export function getCasClientBySlug(slug: string): CasClientFiche | undefined {
  return FICHES_BY_SLUG.get(slug);
}

export function getAllCasClientSlugs(): string[] {
  return CAS_CLIENTS.map((f) => f.slug);
}

export function getCasClientsHubRows(): CasClientHubRow[] {
  return CAS_CLIENTS.map((f) => ({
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
