/**
 * Parcours d’orientation par profil — source unique (accueil + pages destination).
 * Tarifs, durées et programmes : uniquement via `data/formations.ts`.
 */
import { formationHref, getFormationByCode, type Formation } from '@/data/formations';
import { casClientPath, getCasClientBySlug } from '@/lib/cas-clients';
import {
  isFormationCataloguePublished,
  isFormationCatalogueRetired,
} from '@/lib/formation-catalogue-visibility';
import { LINKS } from '@/lib/internal-links';
import {
  isProfilIaBtpId,
  PROFIL_IA_BTP_IDS,
  type ProfilIaBtpId,
} from '@/lib/profils-ids';
import { libelleTarifParticipantCatalogue } from '@/lib/tarifs-catalogue-participant';

export { isProfilIaBtpId, PROFIL_IA_BTP_IDS, type ProfilIaBtpId };

export type ProfilIaBtpIcon = 'building2' | 'usersRound' | 'hardHat' | 'draftingCompass';

export type ProfilIaBtpCtaKind =
  | 'diagnostic'
  | 'intra'
  | 'booking'
  | 'simulateur'
  | 'quote'
  | 'catalogue'
  | 'programme'
  | 'cas-clients'
  | 'fiche';

export type ProfilIaBtpSecondaryCta = {
  kind: ProfilIaBtpCtaKind;
  label: string;
  href: string;
  event:
    | 'profile_diagnostic_click'
    | 'profile_simulator_click'
    | 'profile_quote_click'
    | 'profile_booking_click'
    | 'profile_training_click';
};

export type ProfilIaBtp = {
  id: ProfilIaBtpId;
  icon: ProfilIaBtpIcon;
  /** Titre de carte accueil. */
  cardTitle: string;
  cardDescription: string;
  cardCta: string;
  href: string;
  /** Libellé prérempli dans « Métier concerné » — jamais une donnée personnelle. */
  contactRoleLabel: string;
  formationCodes: readonly string[];
  casClientSlugs: readonly string[];
  enjeux: readonly string[];
  taches: readonly string[];
  secondaryCtas: readonly ProfilIaBtpSecondaryCta[];
};

function publishedFormation(code: string): Formation | null {
  if (!isFormationCataloguePublished(code) || isFormationCatalogueRetired(code)) return null;
  return getFormationByCode(code) ?? null;
}

function firstPublishedPdf(codes: readonly string[]): string | null {
  for (const code of codes) {
    const formation = publishedFormation(code);
    if (formation?.pdfProgramme) return formation.pdfProgramme;
  }
  return null;
}

const CONDUCTEUR_PDF = firstPublishedPdf(['NIV-03']) ?? LINKS.formations;

export const PROFILS_IA_BTP: readonly ProfilIaBtp[] = [
  {
    id: 'dirigeant-pme-btp',
    icon: 'building2',
    cardTitle: 'Dirigeant de PME BTP',
    cardDescription:
      'Identifiez les usages prioritaires de l’intelligence artificielle et accompagnez vos équipes dans leur montée en compétences.',
    cardCta: 'Structurer mon projet IA',
    href: LINKS.formationIaDirigeantPmeBtp,
    contactRoleLabel: 'Dirigeant de PME BTP',
    formationCodes: ['NIV-01', 'NIV-09', 'NIV-13', 'NIV-14', 'NIV-10'],
    casClientSlugs: ['ia-niveau-1-entreprise-val-d-oise', 'ia-entreprises-batiment-ffb'],
    enjeux: [
      'Identifier les tâches où l’IA peut aider l’équipe, sans déléguer le jugement métier.',
      'Choisir un premier périmètre de formation adapté aux métiers présents dans l’entreprise.',
      'Cadrer les règles d’usage : documents anonymisés, relecture humaine, confidentialité.',
      'Décider ensuite si un assistant, un scénario d’automatisation ou une application métier est pertinent.',
    ],
    taches: [
      'Analyse des besoins de l’entreprise et priorisation des usages.',
      'Préparation de devis, relances et synthèses — sous validation du dirigeant.',
      'Formation des équipes opérationnelles sur leurs documents réels ou anonymisés.',
      'Création d’assistants IA, puis d’agents ou d’applications si le catalogue le prévoit.',
      'Suivi pédagogique : ce qui a été testé, ce qui reste à valider en interne.',
    ],
    secondaryCtas: [
      {
        kind: 'diagnostic',
        label: 'Réaliser mon diagnostic IA',
        href: LINKS.diagnostic,
        event: 'profile_diagnostic_click',
      },
      {
        kind: 'intra',
        label: 'Organiser une formation dans mon entreprise',
        href: LINKS.formationIaIntraEntrepriseBtp,
        event: 'profile_training_click',
      },
    ],
  },
  {
    id: 'responsable-formation',
    icon: 'usersRound',
    cardTitle: 'RH et responsable formation',
    cardDescription:
      'Construisez un parcours de formation IA adapté aux métiers, aux niveaux et aux besoins de vos collaborateurs.',
    cardCta: 'Construire mon plan de formation',
    href: LINKS.formationIaRhResponsableFormationBtp,
    contactRoleLabel: 'RH / responsable formation',
    formationCodes: ['NIV-01', 'NIV-02', 'NIV-03', 'NIV-05', 'NIV-09', 'NIV-13'],
    casClientSlugs: [
      'ia-administratif-chantier-essonne',
      'ia-niveau-1-entreprise-val-d-oise',
      'ia-menuiserie-charpente-cpb-ffb',
    ],
    enjeux: [
      'Identifier les besoins en compétences selon les métiers et les niveaux déjà présents.',
      'Composer un parcours : bases, usages métier, puis assistants ou agents si le besoin est établi.',
      'Organiser une session intra-entreprise ou inscrire des collaborateurs en session collective.',
      'Prévoir l’évaluation des acquis et le suivi pédagogique prévus au catalogue Qualiopi.',
      'Étudier le financement OPCO selon éligibilité, sans présumer d’une prise en charge.',
    ],
    taches: [
      'Recenser les publics : conduite de travaux, études, MOE, AMO bâtiment, fonctions support.',
      'Choisir les fiches catalogue et les durées (4 h, 7 h ou 14 h) selon le niveau.',
      'Préparer le cahier des charges pédagogique pour une session intra.',
      'Déployer auprès de plusieurs équipes ou agences, en présentiel.',
      'Suivre les acquis à l’issue de la session, selon les modalités de la fiche.',
    ],
    secondaryCtas: [
      {
        kind: 'simulateur',
        label: 'Simuler le coût de la formation',
        href: LINKS.simulateurCoutFormation,
        event: 'profile_simulator_click',
      },
    ],
  },
  {
    id: 'conducteur-travaux',
    icon: 'hardHat',
    cardTitle: 'Conducteur de travaux et chargé d’affaires',
    cardDescription:
      'Utilisez l’intelligence artificielle pour préparer vos chantiers, analyser vos dossiers et structurer votre suivi opérationnel.',
    cardCta: 'Découvrir les formations métiers',
    href: LINKS.formationIaConducteurDeTravaux,
    contactRoleLabel: 'Conducteur de travaux / chargé d’affaires',
    formationCodes: ['NIV-03', 'NIV-02', 'NIV-09', 'NIV-14'],
    casClientSlugs: ['ia-appels-offres-monument-historique', 'ia-entreprise-maconnerie-essonne'],
    enjeux: [
      'Analyser un DCE, un CCTP, un CCAP ou une DPGF sans perdre le fil des exigences.',
      'Préparer devis, comptes rendus et tableaux d’actions, avec relecture du conducteur de travaux.',
      'Suivre échéances, PPSPS, réserves et DOE dans le cadre du dossier.',
      'Transmettre le besoin de formation au responsable ou à la direction.',
    ],
    taches: [
      'Analyse DCE, CCTP, CCAP et DPGF.',
      'Préparation des devis et chiffrages.',
      'Comptes rendus de chantier et suivi des actions.',
      'Préparation des PPSPS, constitution des DOE et suivi des réserves.',
    ],
    secondaryCtas: [
      {
        kind: 'fiche',
        label: 'Consulter les formations métiers',
        href: LINKS.formationConduiteTravauxSuiviChantier,
        event: 'profile_training_click',
      },
      {
        kind: 'programme',
        label: 'Télécharger le programme',
        href: CONDUCTEUR_PDF,
        event: 'profile_training_click',
      },
    ],
  },
  {
    id: 'moe-amo',
    icon: 'draftingCompass',
    cardTitle: 'Maîtrise d’œuvre et AMO',
    cardDescription:
      'Exploitez l’intelligence artificielle pour vos études, vos pièces marchés et vos missions de pilotage et de suivi des opérations.',
    cardCta: 'Découvrir les formations MOE et AMO',
    href: LINKS.guideMaitriseOeuvreIa,
    contactRoleLabel: 'Maîtrise d’œuvre / AMO bâtiment',
    formationCodes: ['NIV-05', 'NIV-11', 'NIV-09'],
    casClientSlugs: ['ia-maitrise-oeuvre-tce-agencement', 'ia-moex-logements-collectifs'],
    enjeux: [
      'Analyser et comparer les pièces écrites d’une consultation.',
      'Assister la rédaction des CCTP et le suivi des décisions, sous validation MOE ou AMO bâtiment.',
      'Suivre ordres de service, OPR, réserves et réception.',
      'Créer un assistant IA spécialisé sur une tâche récurrente du cabinet ou de la mission AMO.',
    ],
    taches: [
      'Analyse et comparaison des pièces écrites.',
      'Assistance à la rédaction des CCTP.',
      'Analyse des offres et préparation d’un rapport d’analyse.',
      'Comptes rendus, ordres de service, OPR, réserves et réception.',
    ],
    secondaryCtas: [
      {
        kind: 'fiche',
        label: 'Découvrir les formations spécialisées',
        href: LINKS.formationIaMaitriseOeuvre,
        event: 'profile_training_click',
      },
      {
        kind: 'cas-clients',
        label: 'Consulter les cas clients',
        href: LINKS.casClients,
        event: 'profile_training_click',
      },
      {
        kind: 'intra',
        label: 'Organiser une formation pour mon équipe',
        href: LINKS.formationIaIntraEntrepriseBtp,
        event: 'profile_training_click',
      },
    ],
  },
] as const;

export function getProfilIaBtp(id: ProfilIaBtpId): ProfilIaBtp {
  const profil = PROFILS_IA_BTP.find((item) => item.id === id);
  if (!profil) {
    throw new Error(`Profil IA BTP inconnu : ${id}`);
  }
  return profil;
}

export type ProfilFormationCard = {
  code: string;
  titre: string;
  href: string;
  duree: string;
  tarifLabel: string | null;
  publicLabel: string;
  objectifs: readonly string[];
  pdfProgramme: string;
  niveauLabel: string;
};

export function getProfilFormationsPubliees(id: ProfilIaBtpId): ProfilFormationCard[] {
  const profil = getProfilIaBtp(id);
  const cards: ProfilFormationCard[] = [];
  for (const code of profil.formationCodes) {
    const formation = publishedFormation(code);
    if (!formation) continue;
    cards.push({
      code: formation.code,
      titre: formation.titre,
      href: formationHref(formation),
      duree: formation.duree,
      tarifLabel:
        formation.tarifParticipantHt != null
          ? libelleTarifParticipantCatalogue(formation.tarifParticipantHt)
          : null,
      publicLabel: formation.public,
      objectifs: formation.objectifs,
      pdfProgramme: formation.pdfProgramme,
      niveauLabel: formation.niveauLabel,
    });
  }
  return cards;
}

export function getProfilCasClients(id: ProfilIaBtpId): { href: string; title: string; metier: string }[] {
  const profil = getProfilIaBtp(id);
  return profil.casClientSlugs.flatMap((slug) => {
    const fiche = getCasClientBySlug(slug);
    if (!fiche) return [];
    return [
      {
        href: casClientPath(slug),
        title: fiche.h1,
        metier: fiche.hub.metier,
      },
    ];
  });
}
