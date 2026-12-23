/**
 * Source unique NIV-10 — fiche `/formations/developpement-web-ia-sans-coder`.
 * Alignée sur le programme PDF du 21/12/2026. Tarifs : `SITE_TARIFS` / `data/formations.ts`.
 */
import { getFormationByCode, libelleEffectifFormation } from '@/data/formations';
import { LINKS } from '@/lib/internal-links';
import { formatNumberFr } from '@/lib/format-number-fr';
import { TARIF_PARTICIPANT_NIV10_14H_HT } from '@/lib/site-config';
import { SESSION_MIN_FACTURATION_NIVEAU_2_3 } from '@/lib/tarifs-catalogue-participant';
import { SITE_PAYMENT_COPY } from '@/lib/site-config';

const FORMATION = getFormationByCode('NIV-10')!;

export const NIV10_CODE = 'NIV-10' as const;
export const NIV10_PATH = LINKS.formationDeveloppementWebIaSansCoder;
export const NIV10_PDF_HREF = LINKS.pdfProgrammeDeveloppementWebIaSansCoder14h;
export const NIV10_PROGRAMME_UPDATED_AT = '21/12/2026' as const;

export const NIV10_TITRE = 'Créer et héberger une application métier BTP avec l’IA' as const;
export const NIV10_TITRE_COURT = 'Application métier BTP avec l’IA' as const;
export const NIV10_H1 = NIV10_TITRE;
/** Title ≤ 60 car. suffixe inclus — le libellé proposé (61) dépasse la limite projet. */
export const NIV10_META_TITLE = 'Créer une application métier BTP avec l’IA' as const;
export const NIV10_META_DESCRIPTION =
  'Formation IA BTP de 2 jours pour créer et héberger une application métier sans coder avec Claude ou ChatGPT. Relevés d’heures, devis et suivi de chantier.' as const;

export const NIV10_BADGE = 'Formation IA BTP · Niveau 3 · Approfondi' as const;
export const NIV10_SUBTITLE =
  'De la conception à la mise en ligne, sans coder, avec Claude ou ChatGPT.' as const;
export const NIV10_ACCROCHE =
  'Vos équipes transmettent encore leurs heures par WhatsApp ? Vous ressaisissez les informations des chantiers dans plusieurs fichiers Excel ? En deux jours, apprenez à créer une application adaptée aux besoins de votre entreprise, à organiser son hébergement et à préparer son utilisation par vos équipes.' as const;

export const NIV10_DUREE_LABEL = '14 heures · 2 jours' as const;
export const NIV10_EFFECTIF_LABEL = libelleEffectifFormation(FORMATION);
export const NIV10_TARIF_PARTICIPANT_HT = TARIF_PARTICIPANT_NIV10_14H_HT;
export const NIV10_TARIF_MINIMUM_SESSION_HT =
  NIV10_TARIF_PARTICIPANT_HT * SESSION_MIN_FACTURATION_NIVEAU_2_3;
export const NIV10_TARIF_PARTICIPANT_LABEL =
  `${formatNumberFr(NIV10_TARIF_PARTICIPANT_HT)} € HT par participant` as const;
export const NIV10_TARIF_MINIMUM_LABEL =
  `Minimum de ${formatNumberFr(NIV10_TARIF_MINIMUM_SESSION_HT)} € HT par session` as const;

export const NIV10_HERO_FACTS = [
  NIV10_DUREE_LABEL,
  'Présentiel',
  NIV10_EFFECTIF_LABEL,
  'Sans prérequis en programmation',
  NIV10_TARIF_PARTICIPANT_LABEL,
  NIV10_TARIF_MINIMUM_LABEL,
] as const;

export const NIV10_OBJECTIFS = [
  'Analyser un circuit métier (ex. relevé d’heures, suivi de chantier, devis) et fixer le périmètre d’une première version',
  'Concevoir avec Claude ou ChatGPT les écrans, les données et les rôles des utilisateurs',
  'Construire une application utilisable sur téléphone, avec comptes et droits par rôle',
  'Préparer des exports exploitables par les outils de l’entreprise (paie, comptabilité, Excel)',
  'Choisir une solution d’hébergement (coût, données en Europe, RGPD, sauvegardes) et mettre l’application en ligne',
  'Sécuriser, tester en conditions réelles et organiser le déploiement auprès des équipes',
] as const;

export const NIV10_PUBLIC =
  'Dirigeants de TPE et PME du BTP, conducteurs et directeurs de travaux, chargés d’affaires, assistant(e)s travaux et fonctions support' as const;

export const NIV10_PREREQUIS_ITEMS = [
  'Aucun prérequis en programmation.',
  'Niveaux 1 et 2 suivis, ou usage de Claude ou ChatGPT.',
  'Maîtrise des usages courants d’un ordinateur.',
  'Ordinateur portable récent, 8 Go de RAM.',
  'Droits administrateur sur le poste.',
  'Connexion internet sans blocage.',
  'Téléphone pour les tests.',
  'Email professionnel.',
  'Abonnement payant Claude Team ou ChatGPT Business, non inclus — un seul des deux suffit.',
  'Documents métier liés au projet, fournis en amont et anonymisés le cas échéant.',
] as const;

export const NIV10_PREREQUIS_TEXTE = NIV10_PREREQUIS_ITEMS.join(' ');

export type Niv10ProgrammeModule = {
  numero: string;
  libelle: string;
  titre: string;
  dureeMinutes: number;
  dureeLabel: string;
  activites: readonly string[];
  livrable: string;
};

export type Niv10ProgrammeJour = {
  id: 'jour-1' | 'jour-2';
  titre: string;
  sousTitre: string;
  dureeLabel: string;
  modules: readonly Niv10ProgrammeModule[];
};

export const NIV10_PROGRAMME_JOURS: readonly Niv10ProgrammeJour[] = [
  {
    id: 'jour-1',
    titre: 'Jour 1 — Concevoir et construire l’application',
    sousTitre: '7 heures — 6 modules',
    dureeLabel: '7 heures',
    modules: [
      {
        numero: '01',
        libelle: 'J1 · ACCUEIL',
        titre: 'Accueil, cadrage et positionnement',
        dureeMinutes: 15,
        dureeLabel: '15 min',
        activites: [
          'Émargement, objectifs et déroulé des deux jours',
          'Auto-positionnement d’entrée sur les objectifs',
        ],
        livrable: 'Auto-positionnement d’entrée renseigné',
      },
      {
        numero: '02',
        libelle: 'J1 · M1',
        titre: 'Cadrer et concevoir avec Claude ou ChatGPT',
        dureeMinutes: 75,
        dureeLabel: '75 min',
        activites: [
          'Circuit actuel (papier, messageries, ressaisie) et règles métier à respecter',
          'Écrans, données et rôles des utilisateurs ; périmètre de la version 1',
        ],
        livrable: 'Cahier des charges + maquette des écrans',
      },
      {
        numero: '03',
        libelle: 'J1 · M2',
        titre: 'Construire la version 1',
        dureeMinutes: 90,
        dureeLabel: '90 min',
        activites: [
          'Saisie sur téléphone, par chantier et par jour (ex. heures, avancement, dépenses)',
          'Consignes structurées à l’IA, contrôle et correction des écarts',
        ],
        livrable: 'Version 1 de l’application',
      },
      {
        numero: '04',
        libelle: 'J1 · M3',
        titre: 'Base de données et comptes',
        dureeMinutes: 90,
        dureeLabel: '90 min',
        activites: [
          'Stockage des données : chantiers, salariés, saisies',
          'Connexion de chaque utilisateur, droits par rôle',
        ],
        livrable: 'Version 2 avec comptes utilisateurs',
      },
      {
        numero: '05',
        libelle: 'J1 · M4',
        titre: 'Validation et exports',
        dureeMinutes: 90,
        dureeLabel: '90 min',
        activites: [
          'Brouillon, soumis, validé par le responsable ; récapitulatif par salarié et par chantier',
          'Export au format attendu (paie, comptabilité, Excel), contrôles avant envoi',
        ],
        livrable: 'Circuit de validation + export test',
      },
      {
        numero: '06',
        libelle: 'J1 · M5',
        titre: 'Choisir la solution d’hébergement',
        dureeMinutes: 60,
        dureeLabel: '60 min',
        activites: [
          'Coût mensuel, données hébergées en Europe, RGPD, sauvegardes, maintenance',
          'Ouverture des comptes au nom de l’entreprise',
        ],
        livrable: 'Solution d’hébergement retenue',
      },
    ],
  },
  {
    id: 'jour-2',
    titre: 'Jour 2 — Héberger, sécuriser et déployer',
    sousTitre: '7 heures — 5 modules',
    dureeLabel: '7 heures',
    modules: [
      {
        numero: '07',
        libelle: 'J2 · E1',
        titre: 'Retour d’expérience et mise en ligne',
        dureeMinutes: 120,
        dureeLabel: '120 min',
        activites: [
          'Retours sur la version du jour 1, corrections prioritaires',
          'Déploiement chez l’hébergeur retenu ; accès sécurisé sur téléphone, sans compte IA pour les utilisateurs terrain',
        ],
        livrable: 'Application en ligne',
      },
      {
        numero: '08',
        libelle: 'J2 · E2',
        titre: 'Sécuriser et fiabiliser',
        dureeMinutes: 90,
        dureeLabel: '90 min',
        activites: [
          'Mots de passe, droits d’accès, sauvegardes, données personnelles, contrôles de saisie',
        ],
        livrable: 'Check-list sécurité',
      },
      {
        numero: '09',
        libelle: 'J2 · E3',
        titre: 'Tester en conditions réelles',
        dureeMinutes: 90,
        dureeLabel: '90 min',
        activites: [
          'Données réelles anonymisées, de la saisie à l’export ; correction des anomalies sur ordinateur et téléphone',
        ],
        livrable: 'Recette validée',
      },
      {
        numero: '10',
        libelle: 'J2 · E4',
        titre: 'Automatiser les rappels',
        dureeMinutes: 60,
        dureeLabel: '60 min',
        activites: [
          'Rappel hebdomadaire, relance des saisies manquantes',
          'Envoi des récapitulatifs après validation humaine',
        ],
        livrable: 'Automatisations en place',
      },
      {
        numero: '11',
        libelle: 'J2 · BILAN',
        titre: 'Déployer, bilan et évaluation',
        dureeMinutes: 60,
        dureeLabel: '60 min',
        activites: [
          'Accès des utilisateurs, guide illustré d’une page, plan de maintenance à 30 jours',
          'Présentation au groupe, auto-positionnement de sortie, satisfaction',
        ],
        livrable: 'Guide utilisateurs + plan d’action 30 jours',
      },
    ],
  },
] as const;

export function niv10ProgrammeModules(): readonly Niv10ProgrammeModule[] {
  return NIV10_PROGRAMME_JOURS.flatMap((jour) => jour.modules);
}

export function niv10DureeJourMinutes(jourId: Niv10ProgrammeJour['id']): number {
  const jour = NIV10_PROGRAMME_JOURS.find((item) => item.id === jourId);
  return jour?.modules.reduce((sum, module) => sum + module.dureeMinutes, 0) ?? 0;
}

export function niv10DureeTotaleMinutes(): number {
  return niv10ProgrammeModules().reduce((sum, module) => sum + module.dureeMinutes, 0);
}

export const NIV10_APPLICATIONS_SECTION = {
  title: 'Quelles applications métier pouvez-vous créer avec l’IA ?',
  intro:
    'Chaque entreprise du bâtiment possède ses propres méthodes de travail. La formation vous apprend à transformer un processus métier en application adaptée à votre organisation.',
  note: 'Vous travaillez sur un projet métier défini en amont, avec un périmètre adapté aux deux journées de formation. Une session ne vise pas à réaliser les six applications.',
  cartes: [
    {
      numero: '01',
      titre: 'Relevés d’heures chantier',
      items: ['Saisie mobile', 'Affectation par chantier', 'Validation hiérarchique', 'Consolidation mensuelle'],
    },
    {
      numero: '02',
      titre: 'Suivi de chantier',
      items: ['Avancement', 'Photographies', 'Observations', 'Points bloquants'],
    },
    {
      numero: '03',
      titre: 'Devis et relances commerciales',
      items: ['Suivi des devis', 'Statuts', 'Relances', 'Transformation en chantier'],
    },
    {
      numero: '04',
      titre: 'Gestion des interventions',
      items: ['Planification', 'Affectation', 'Photos avant et après', 'Rapports d’intervention'],
    },
    {
      numero: '05',
      titre: 'Suivi des réserves',
      items: ['Localisation', 'Photographies', 'Responsables', 'Levées de réserves'],
    },
    {
      numero: '06',
      titre: 'Tableau de bord d’activité',
      items: ['Heures', 'Dépenses', 'Avancement', 'Écarts prévisionnel / réalisé'],
    },
  ],
} as const;

export const NIV10_LIVRABLES_GROUPES = [
  {
    titre: 'Conception',
    items: ['Cahier des charges', 'Maquette des écrans', 'Auto-positionnement d’entrée'],
  },
  {
    titre: 'Application',
    items: [
      'Version 1 de l’application',
      'Version 2 avec comptes utilisateurs',
      'Circuit de validation + export test',
    ],
  },
  {
    titre: 'Mise en ligne',
    items: [
      'Solution d’hébergement retenue',
      'Application en ligne',
      'Check-list sécurité',
      'Recette validée',
      'Automatisations en place',
    ],
  },
  {
    titre: 'Prise en main',
    items: ['Guide utilisateurs', 'Plan d’action 30 jours'],
  },
] as const;

export const NIV10_HEBERGEMENT_ENCADRE = {
  title: 'Hébergement, sécurité et confidentialité',
  texte:
    'Vous apprenez à comparer les solutions d’hébergement, à organiser les droits d’accès, à préparer les sauvegardes et à identifier les vérifications nécessaires avant l’utilisation de votre application dans l’entreprise. Les coûts d’hébergement, de maintenance et d’abonnement IA restent à la charge de l’entreprise et dépendent de la solution retenue. Le résultat dépend du projet, des accès disponibles et de sa complexité. La formation ne garantit ni une conformité RGPD automatique, ni une sécurité absolue, ni une absence de maintenance, ni une mise en production définitive en deux jours.',
} as const;

export const NIV10_FORMATEUR = {
  title: 'Votre formateur en applications métier et automatisation',
  nom: 'Christophe D.',
  fonction: 'Formateur IA BTP, automatisation et agents IA',
  href: LINKS.formateurChristopheDelgery,
  presentation:
    'Christophe D. accompagne les entreprises du BTP dans la digitalisation de leurs processus métier. Il vous guide dans la conception, la construction, les tests et la mise en ligne de votre application.',
  note: 'Selon les dates, un formateur de l’équipe OFC peut aussi animer la session. Coordination pédagogique : Laure Olivié, référente handicap.',
  cta: 'Découvrir le profil de Christophe D.',
} as const;

export const NIV10_TARIFS_SECTION = {
  title: 'Tarifs et modalités de formation',
  effectif: `Effectif prévu : ${NIV10_EFFECTIF_LABEL}.`,
  minimum:
    `Minimum de facturation par session : ${formatNumberFr(NIV10_TARIF_MINIMUM_SESSION_HT)} € HT. Pour un groupe inférieur à 5 participants, le tarif minimum de 5 participants reste applicable, selon les conditions du programme. Ce montant n’est pas le prix d’une inscription individuelle.`,
  identique: 'Tarif identique en session collective et en intra.',
  tva: 'TVA exonérée, article 261-4-4°-a du CGI.',
  fraisDeplacement:
    'Frais de déplacement du formateur en intra : frais réels, sur justificatifs, dans la limite du plafond indiqué au devis, en Île-de-France comme à Lyon, Bordeaux, Rennes et Nantes.',
  financement:
    'Prise en charge OPCO (Atlas, Constructys, OPCO EP) selon éligibilité, sans subrogation : l’entreprise règle OFC puis se fait rembourser par son OPCO.',
  reglement: SITE_PAYMENT_COPY.acompteSolde,
  geo: 'Présentiel en Île-de-France. Sessions collectives : lieu communiqué à la convocation. Intra dans vos locaux en Île-de-France ; intra sur demande à Bordeaux, Lyon, Nantes et Rennes.',
} as const;

export const NIV10_FAQ = [
  {
    q: 'Peut-on créer une application métier sans savoir coder ?',
    a: 'Oui. Aucun prérequis en programmation n’est demandé. Vous cadrez le besoin, vous guidez Claude ou ChatGPT, puis vous testez et corrigez. L’IA prépare ; vous validez le résultat.',
  },
  {
    q: 'Peut-on créer une application de relevé d’heures pour les équipes chantier ?',
    a: 'Oui, c’est un exemple de projet possible. Pendant les deux journées, vous travaillez sur un seul projet métier, avec un périmètre adapté. Les six exemples présentés sur cette page ne sont pas tous réalisés dans une même session.',
  },
  {
    q: 'Quels abonnements Claude ou ChatGPT sont nécessaires ?',
    a: 'Chaque participant doit disposer d’un abonnement payant Claude Team ou ChatGPT Business. Un seul des deux suffit. L’abonnement n’est pas inclus dans le tarif de formation.',
  },
  {
    q: 'Les salariés doivent-ils disposer d’un compte IA pour utiliser l’application ?',
    a: 'Non. Le programme prévoit un accès sécurisé sur téléphone pour les utilisateurs terrain, sans compte IA. Les comptes Claude Team ou ChatGPT Business concernent les participants qui construisent l’application pendant la formation.',
  },
  {
    q: 'Peut-on exporter les heures vers Excel ou Silae ?',
    a: 'La formation prépare un export au format attendu (Excel, paie, comptabilité). Un fichier d’import compatible ou une connexion API n’est envisagé que si l’outil cible, les accès et le paramétrage le permettent. Aucune connexion Silae n’est présentée comme déjà opérationnelle. L’outil ne calcule pas les salaires.',
  },
  {
    q: 'Où sont hébergées les données et quels coûts prévoir ?',
    a: 'Vous comparez les solutions selon le coût mensuel, l’hébergement des données en Europe, les sauvegardes et la maintenance, puis vous ouvrez les comptes au nom de l’entreprise. Les frais d’hébergement dépendent de la solution retenue et ne sont pas inclus dans le tarif de formation.',
  },
  {
    q: 'L’application sera-t-elle utilisable après deux jours ?',
    a: 'Vous mettez l’application en ligne, vous la testez et vous préparez le guide utilisateurs ainsi qu’un plan d’action à 30 jours. L’usage réel dépend du projet, des accès disponibles et de sa complexité. Une mise en production définitive en deux jours n’est pas garantie.',
  },
  {
    q: 'Quel est le tarif et quelles sont les possibilités de financement ?',
    a: `${NIV10_TARIF_PARTICIPANT_LABEL} — ${NIV10_DUREE_LABEL}, présentiel. ${NIV10_TARIF_MINIMUM_LABEL}. Prise en charge OPCO (Atlas, Constructys, OPCO EP) selon éligibilité. ${NIV10_TARIFS_SECTION.tva}`,
  },
] as const;

export const NIV10_CTA_FINAL = {
  title: 'Quel outil métier aimeriez-vous créer pour votre entreprise ?',
  texte:
    'Un relevé d’heures numérique, un outil de suivi de chantier ou une application de gestion des interventions ? Échangeons sur votre besoin pour définir un projet adapté à vos équipes et aux deux journées de formation.',
} as const;

export const NIV10_PROGRAMME_PDF_CTA = 'Télécharger le programme PDF' as const;
export const NIV10_PROGRAMME_LINK = 'Découvrir les deux journées de formation' as const;
