/**
 * Cas clients — hub `/cas-clients` + 9 fiches.
 * Structure d’analyse : Profil & Contexte · Problématique · Solution IA déployée · Résultats opérationnels.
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
  /** Affiche le disclaimer Qualiopi sous les résultats chiffrés. */
  showGainsDisclaimer?: boolean;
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
    "Laure Olivié et l'équipe d'OFC Création d'Entreprise, organisme de formation certifié Qualiopi, forment les PME du BTP à ChatGPT et Claude, en présentiel en Île-de-France. Chaque cas anonymisé détaille le profil, la problématique, la solution IA déployée et les résultats opérationnels observés.",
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
      "Gros œuvre et maçonnerie (91) : parcours IA sur mesure, projets Claude métiers et guide de rédaction. Formation intra présentiel, Qualiopi.",
    h1: 'Gros œuvre, maçonnerie et ravalement : harmoniser les écrits et accélérer les études de prix avec l’IA',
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
        title: 'Résultats opérationnels',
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
    hub: {
      metier: 'Gros œuvre / maçonnerie / ravalement (91)',
      besoinPrincipal: 'Écrits, études de prix, administratif',
      format: 'Intra, 2 sessions',
    },
  },
  {
    slug: 'ia-maitrise-oeuvre-tce-agencement',
    metaTitle: "Cas client : IA et maîtrise d'œuvre TCE | Laure Olivié",
    metaDescription:
      "Cabinet de maîtrise d'œuvre TCE à Paris : compétences Claude pour CCTP, DPGF, CR et DOE. Présentiel Qualiopi, OPCO Atlas selon éligibilité.",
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
        title: 'Résultats opérationnels',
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
      "MOEX logements collectifs (92) : formation Claude 4 h, analyse de DCE, CR vocaux, réserves VEFA et OS. Présentiel Qualiopi en Île-de-France.",
    h1: "Maîtrise d'œuvre d'exécution (MOEX) : DCE, CR de chantier et réserves VEFA accélérés avec l'IA",
    enBref:
      "Une société de maîtrise d'œuvre d'exécution pilotant des programmes neufs de logements collectifs dans les Hauts-de-Seine (92) a suivi une formation intra de 4 h sur Claude avec Laure Olivié (OFC Création d'Entreprise, certifié Qualiopi). Un projet par opération et des compétences dédiées couvrent l'analyse de DCE, les CR, les OS et le traitement des réserves acquéreurs.",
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
          'Intégration de compétences dédiées à l’analyse de DCE, au traitement des réserves et à la rédaction des ordres de service (OS).',
        ],
      },
      {
        title: 'Résultats opérationnels',
        bullets: [
          '→ Analyse synthétique et repérage des 16 points critiques d’un DCE en 15 minutes.',
          '→ Génération et envoi des comptes rendus de chantier en 10 minutes grâce à la dictée vocale sur le terrain.',
          '→ Traitement et traçabilité des réserves acquéreurs VEFA accélérés de 50 %.',
        ],
      },
    ],
    livrables: [
      'Projet Claude par opération (instructions et documents de référence).',
      'Compétences dédiées : analyse de DCE, traitement des réserves, rédaction des OS.',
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
          'Le minimum est désormais de 5 participants par session ; une petite équipe peut rejoindre une session inter à Paris 12e.',
      },
    ],
    formationsLiees: [
      { href: LINKS.formationIaMaitriseOeuvre, label: "IA et maîtrise d'œuvre" },
      { href: LINKS.iaCompteRenduChantier, label: "CR de chantier avec l'IA" },
    ],
    ctaSrc: 'cas-moex-92',
    dateModified: CAS_CLIENTS_DATE_MODIFIED,
    showGainsDisclaimer: true,
    hub: {
      metier: 'MOEX logements collectifs (92)',
      besoinPrincipal: 'DCE, CR, OS, réserves VEFA',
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
      "PME d'étanchéité (77) : formation 7 h ChatGPT et Claude, charte données et 12 compétences métiers pour les fonctions support. Présentiel Qualiopi.",
    h1: "Étanchéité et isolation de toitures-terrasses : sécuriser les données et soulager les fonctions support avec l'IA",
    enBref:
      "Une entreprise qualifiée RGE spécialisée dans l'étanchéité et l'isolation de toitures-terrasses en Seine-et-Marne (77) a formé ses fonctions support (6 personnes) pendant 7 h avec Laure Olivié (OFC Création d'Entreprise, certifié Qualiopi). Au programme : ChatGPT Plus, Claude Pro, charte de confidentialité et une bibliothèque de 12 compétences métiers.",
    sections: [
      {
        title: 'Profil & Contexte',
        paragraphs: [
          "Entreprise qualifiée RGE spécialisée dans l'étanchéité et l'isolation de toitures-terrasses en Seine-et-Marne (77).",
        ],
      },
      {
        title: 'Problématique',
        bullets: [
          'Fonctions support (6 personnes) saturées par la gestion administrative (relances, courriers sous-traitants, suivi des visas).',
          'Nécessité de sécuriser les données de l’entreprise face aux exigences du cadre réglementaire AI Act (art. 4) et du RGPD.',
        ],
      },
      {
        title: 'Solution IA déployée',
        bullets: [
          'Formation intra-entreprise de 7 h (ChatGPT Plus et Claude Pro) et mise en place d’une charte de confidentialité des données.',
          'Déploiement d’une bibliothèque de 12 compétences métiers (CR, relances clients, visas MOE, sous-traitance).',
        ],
      },
      {
        title: 'Résultats opérationnels',
        bullets: [
          '→ 100 % des données sensibles (prix de revient, RIB, paies) protégées conformément à la charte interne.',
          '→ Délais de paiement réduits de 12 jours grâce aux scénarios de relances clients automatisés.',
          '→ Gain de 3 à 4 heures par semaine et par collaboratrice sur la saisie et le traitement du courrier.',
        ],
      },
    ],
    livrables: [
      'Charte de confidentialité des données (AI Act art. 4 / RGPD).',
      'Bibliothèque de **12 compétences** métiers : CR, relances clients, visas MOE, sous-traitance, etc.',
      'Repères d’usage responsable pour les fonctions support.',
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
        answer: "Oui, l'essentiel du temps est consacré à la pratique sur les tâches réelles d'assistanat.",
      },
    ],
    formationsLiees: [
      { href: LINKS.formationIaBtpNiveau1BatimentTp, label: "Les bases de l'IA" },
      { href: LINKS.formationMaitriserClaudeAiBtp, label: 'Maîtriser Claude AI pour le BTP' },
    ],
    ctaSrc: 'cas-etancheite-77',
    dateModified: CAS_CLIENTS_DATE_MODIFIED,
    showGainsDisclaimer: true,
    hub: {
      metier: 'Étanchéité toitures-terrasses (77)',
      besoinPrincipal: 'Fonctions support, AI Act, RGPD',
      format: 'Intra, 7 h',
    },
  },
  {
    slug: 'ia-appels-offres-monument-historique',
    metaTitle: "Cas client : IA et appels d'offres MH | Laure Olivié",
    metaDescription:
      "Restauration du patrimoine à Paris : grille Go/No Go, clauses CCAP/CCTP à risque et mémoire technique accéléré. Formation IA présentiel Qualiopi.",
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
        title: 'Résultats opérationnels',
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
    hub: {
      metier: 'Restauration patrimoine MH (75)',
      besoinPrincipal: 'Go/No Go, clauses, mémoire technique',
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

/** Ordre hub : les 5 cas structurés (secteur + résultats), puis les autres fiches. */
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

export function getCasClientsOrdered(): readonly CasClientFiche[] {
  const ordered = CAS_CLIENTS_HUB_ORDER.map((slug) => FICHES_BY_SLUG.get(slug)).filter(
    (f): f is CasClientFiche => f != null,
  );
  const seen = new Set(ordered.map((f) => f.slug));
  return [...ordered, ...CAS_CLIENTS.filter((f) => !seen.has(f.slug))];
}

export function getCasClientBySlug(slug: string): CasClientFiche | undefined {
  return FICHES_BY_SLUG.get(slug);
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
