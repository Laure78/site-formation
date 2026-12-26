/**
 * Colonnes footer maquette — module léger (chrome client).
 * Sans import `data/formations` / tarifs.
 */
import { CTA_RDV_LABEL } from '@/lib/cta-rdv-label';
import { DEV_WEB_IA_FORMATION_TITRE_COURT } from '@/lib/formation-developpement-web-ia-labels';
import { isFormationCataloguePublished } from '@/lib/formation-catalogue-publish';
import { LINKS } from '@/lib/internal-links';
import {
  filterLinksWhenParcoursMetiersHidden,
  isParcoursMetiers2027Visible,
} from '@/lib/parcours-metiers-2027-visibility';

export type NavFooterItem = {
  href: string;
  label: string;
  title?: string;
};

/** URLs propriétaires SEO — 1 ancre exacte = 1 URL (anti-cannibalisation). */
const NAV_FOOTER_COL_FORMATIONS_OWNERS: readonly NavFooterItem[] = [
  {
    href: LINKS.formationIaBtp,
    label: 'Formation IA BTP et bâtiment',
    title: 'Formation IA BTP et bâtiment',
  },
  {
    href: LINKS.formationIaTravauxPublics,
    label: 'Formation IA travaux publics',
    title: 'Formation IA travaux publics',
  },
  {
    href: LINKS.formationIaConstruction,
    label: 'Formation IA construction',
    title: 'Formation IA construction',
  },
  {
    href: LINKS.formationConduiteTravauxSuiviChantier,
    label: 'Formation IA conducteur de travaux',
    title: 'Formation IA conducteur de travaux',
  },
  {
    href: LINKS.formationIaMaitriseOeuvre,
    label: "Formation IA maîtrise d'œuvre",
    title: "Formation IA maîtrise d'œuvre",
  },
  {
    href: LINKS.formationAO,
    label: "Formation IA appels d'offres BTP",
    title: "Formation IA appels d'offres BTP",
  },
  {
    href: LINKS.formationIaMarchePublicTravaux,
    label: 'Formation IA marchés publics',
    title: 'Formation IA marchés publics de travaux',
  },
  {
    href: LINKS.formationIaParis,
    label: 'Formation IA Paris',
    title: 'Formation intelligence artificielle Paris',
  },
];

/** Fiches catalogue complémentaires (hors ancres propriétaires ci-dessus). */
const NAV_FOOTER_COL_FORMATIONS_CATALOGUE: readonly NavFooterItem[] = [
  {
    href: LINKS.formationIaBtpNiveau1BatimentTp,
    label: "Les bases de l'IA",
    title: 'Fondamentaux de l’intelligence artificielle (4 h)',
  },
  {
    href: LINKS.formationIaConducteurDeTravaux,
    label: 'IA conducteur de travaux : usages',
    title: 'IA conducteur de travaux : usages et prompts',
  },
  {
    href: LINKS.formationMaitriserClaudeAiBtp,
    label: 'Maîtriser Claude AI',
    title: 'Formation Claude AI pour le BTP',
  },
  {
    href: LINKS.formationIaAssistanceMaitriseOuvrage,
    label: "IA et assistance à maîtrise d'ouvrage",
    title: "Formation IA AMO bâtiment / construction",
  },
  {
    href: LINKS.formationAssistantsIaPersonnalisesBtp,
    label: 'Créer ses assistants IA BTP',
    title: 'Formation assistants IA personnalisés BTP',
  },
  {
    href: LINKS.formationDeveloppementWebIaSansCoder,
    label: DEV_WEB_IA_FORMATION_TITRE_COURT,
    title: 'Formation applications métier BTP avec l’IA',
  },
  {
    href: LINKS.formationAgentsIaAutonomesBtp,
    label: 'Construire ses agents IA pour le BTP',
    title: 'Formation agents IA autonomes BTP (Make)',
  },
  {
    href: LINKS.formationAutomatiserTachesIaBtp,
    label: 'Automatiser ses tâches avec l’IA dans le BTP',
    title: 'Formation automatisation IA dans le BTP',
  },
  {
    href: LINKS.formationIaIntraEntrepriseBtp,
    label: 'Formation IA intra-entreprise',
    title: 'Formation IA intra-entreprise BTP',
  },
  {
    href: LINKS.simulateurCoutFormation,
    label: 'Simulateur de tarif',
    title: 'Estimer le coût d’une formation IA BTP',
  },
];

export function getNavFooterColFormations(at: Date = new Date()): readonly NavFooterItem[] {
  const owners = NAV_FOOTER_COL_FORMATIONS_OWNERS.filter((item) => {
    if (item.href === LINKS.formationConduiteTravauxSuiviChantier) {
      return isFormationCataloguePublished('NIV-03', at);
    }
    return true;
  });
  return filterLinksWhenParcoursMetiersHidden([
    ...owners,
    ...NAV_FOOTER_COL_FORMATIONS_CATALOGUE,
  ]);
}

const FOOTER_FORMATIONS_PRIMARY_HREFS = new Set<string>([
  LINKS.formationIaBtp,
  LINKS.formationConduiteTravauxSuiviChantier,
  LINKS.formationIaMaitriseOeuvre,
  LINKS.formationIaAssistanceMaitriseOuvrage,
  LINKS.formationAO,
  LINKS.formationIaIntraEntrepriseBtp,
]);

/** Colonne compacte — hubs métiers + catalogue (les autres fiches restent dans le détail HTML). */
export function getNavFooterColFormationsPrimary(at: Date = new Date()): readonly NavFooterItem[] {
  return getNavFooterColFormations(at).filter((item) => FOOTER_FORMATIONS_PRIMARY_HREFS.has(item.href));
}

export function getNavFooterColFormationsMore(at: Date = new Date()): readonly NavFooterItem[] {
  return getNavFooterColFormations(at).filter((item) => !FOOTER_FORMATIONS_PRIMARY_HREFS.has(item.href));
}

/** Footer maquette 2026 — colonne Ressources (alignée menu header). */
export const NAV_FOOTER_COL_RESSOURCES: readonly NavFooterItem[] = [
  {
    href: `${LINKS.ressources}#guides-pdf`,
    label: 'Guides et PDF',
    title: 'Guides PDF IA BTP',
  },
  {
    href: LINKS.guideIaBtp,
    label: 'Guide IA BTP (gratuit)',
    title: 'Guide IA BTP — 27 pages, 31 prompts ChatGPT et Claude',
  },
  {
    href: LINKS.ressourcesTutos,
    label: 'Tutoriels et skills',
    title: 'Tutoriels et skills pour le BTP',
  },
  {
    href: LINKS.bibliothequePromptsBtpParMetier,
    label: 'Modèles et prompts',
    title: 'Bibliothèque prompts IA BTP',
  },
  {
    href: LINKS.blog,
    label: 'Blog',
    title: 'Articles IA BTP',
  },
  {
    href: LINKS.appelsOffres,
    label: 'Veille des appels d’offres',
    title: 'Veille gratuite — marchés publics travaux et maîtrise d’œuvre',
  },
  {
    href: LINKS.diagnostic,
    label: 'Diagnostic IA BTP',
    title: 'Diagnostic maturité IA — PME BTP',
  },
];

/** Footer maquette 2026 — colonne Notre organisme. */
export const NAV_FOOTER_COL_ORGANISME: readonly NavFooterItem[] = [
  {
    href: LINKS.aPropos,
    label: 'Présentation',
    title: 'Laure Olivié — organisme de formation IA BTP',
  },
  {
    href: LINKS.formateurs,
    label: 'Nos formateurs',
    title: 'Équipe de formateurs',
  },
  {
    href: LINKS.retoursFormations,
    label: 'Retours de formation',
    title: 'Interventions et ateliers IA BTP',
  },
  {
    href: LINKS.casClients,
    label: 'Cas clients',
    title: 'Cas clients et études de cas formation IA BTP',
  },
  {
    href: LINKS.avisClients,
    label: 'Avis clients',
    title: 'Témoignages clients BTP',
  },
  {
    href: LINKS.indicateursResultats,
    label: 'Indicateurs de résultats',
    title: 'Indicateurs Qualiopi OFC',
  },
  {
    href: LINKS.qualiopi,
    label: 'Certification Qualiopi',
    title: 'Certification Qualiopi',
  },
  {
    href: LINKS.nousRejoindre,
    label: 'Devenez consultant',
    title: 'Recrutement formateurs IA BTP',
  },
];

/** Footer — colonne Accompagnement (maquette claire). */
export const NAV_FOOTER_COL_ACCOMPAGNEMENT: readonly NavFooterItem[] = [
  {
    href: LINKS.appelsOffres,
    label: 'Appels d’offres BTP',
    title: 'Veille gratuite — marchés publics travaux et maîtrise d’œuvre',
  },
  {
    href: LINKS.guideIaBtp,
    label: 'Guide IA BTP (gratuit)',
    title: 'Guide IA BTP — 27 pages, 31 prompts ChatGPT et Claude',
  },
  {
    href: LINKS.diagnostic,
    label: 'Diagnostic IA BTP',
    title: 'Diagnostic maturité IA — PME BTP',
  },
  {
    href: LINKS.aPropos,
    label: 'Qui sommes-nous ?',
    title: 'Laure Olivié — organisme de formation IA BTP',
  },
  {
    href: LINKS.blog,
    label: 'Blog',
    title: 'Blog IA BTP',
  },
  {
    href: LINKS.nousRejoindre,
    label: 'Devenez consultant',
    title: 'Recrutement formateurs IA BTP',
  },
];

/** Footer — colonne Qualité et accessibilité (maquette claire). */
export const NAV_FOOTER_COL_QUALITE: readonly NavFooterItem[] = [
  {
    href: LINKS.qualiopi,
    label: 'Certificat Qualiopi',
    title: 'Certification Qualiopi — actions de formation',
  },
  {
    href: LINKS.indicateursResultats,
    label: 'Indicateurs de résultats',
    title: 'Indicateurs Qualiopi OFC',
  },
  {
    href: LINKS.livretAccueilStagiaire,
    label: 'Livret d’accueil et règlement intérieur',
    title: 'Livret d’accueil stagiaire et règlement intérieur',
  },
  {
    href: LINKS.accessibiliteHandicap,
    label: 'Accessibilité et handicap',
    title: 'Accessibilité des formations et référente handicap',
  },
];

/** Footer maquette 2026 — colonne Financement et contact. */
export const NAV_FOOTER_COL_FINANCEMENT_CONTACT: readonly NavFooterItem[] = [
  {
    href: LINKS.financement,
    label: 'Financement et prise en charge',
    title: 'Financement OPCO selon éligibilité',
  },
  {
    href: LINKS.contact,
    label: 'Contact',
    title: 'Contact et devis formation IA BTP',
  },
  {
    href: LINKS.prendreRdv,
    label: CTA_RDV_LABEL,
    title: 'Rendez-vous découverte gratuit',
  },
];

/**
 * Footer compact — 4 colonnes.
 * « Formations par métier » pointe vers le hub `/parcours-metiers` s’il est publié,
 * sinon vers la fiche conducteur de travaux (aucune route fictive).
 */
export function getNavFooterCompactFormations(): readonly NavFooterItem[] {
  const metierItem: NavFooterItem = isParcoursMetiers2027Visible()
    ? {
        href: LINKS.parcoursMetiers,
        label: 'Formations par métier',
        title: 'Parcours et formations IA BTP par métier',
      }
    : {
        href: LINKS.formationConduiteTravauxSuiviChantier,
        label: 'Conducteur de travaux',
        title: 'Formation IA conducteur de travaux',
      };

  return filterLinksWhenParcoursMetiersHidden([
    {
      href: LINKS.formations,
      label: 'Toutes les formations',
      title: 'Catalogue des formations IA BTP',
    },
    metierItem,
    {
      href: LINKS.formationAgentsIaAutonomesBtp,
      label: 'Agents IA BTP',
      title: 'Formation agents IA autonomes pour le BTP',
    },
    {
      href: LINKS.financement,
      label: 'Financement OPCO',
      title: 'Financement OPCO selon éligibilité',
    },
  ]);
}

export const NAV_FOOTER_COMPACT_RESSOURCES: readonly NavFooterItem[] = [
  {
    href: `${LINKS.ressources}#guides-pdf`,
    label: 'Guides gratuits',
    title: 'Guides PDF IA BTP',
  },
  {
    href: LINKS.bibliothequeSkills,
    label: 'Skills IA BTP',
    title: 'Bibliothèque de skills IA pour le BTP',
  },
  {
    href: LINKS.appelsOffres,
    label: 'Appels d’offres',
    title: 'Veille des consultations BTP — marchés publics travaux et maîtrise d’œuvre',
  },
  {
    href: LINKS.blog,
    label: 'Blog',
    title: 'Articles IA BTP',
  },
];

export const NAV_FOOTER_COMPACT_ORGANISME: readonly NavFooterItem[] = [
  {
    href: LINKS.aPropos,
    label: 'À propos',
    title: 'Laure Olivié — organisme de formation IA BTP',
  },
  {
    href: LINKS.casClients,
    label: 'Cas clients',
    title: 'Cas clients formation IA BTP',
  },
  {
    href: LINKS.avisClients,
    label: 'Avis clients',
    title: 'Avis clients et témoignages',
  },
  {
    href: LINKS.qualiopi,
    label: 'Certificat Qualiopi',
    title: 'Certification Qualiopi — actions de formation',
  },
];

export const NAV_FOOTER_COMPACT_LEGAL: readonly NavFooterItem[] = [
  {
    href: LINKS.mentionsLegales,
    label: 'Mentions légales',
    title: 'Mentions légales du site laureolivie.fr',
  },
  {
    href: LINKS.politiqueConfidentialite,
    label: 'Confidentialité',
    title: 'Politique de confidentialité et protection des données',
  },
  {
    href: LINKS.cgv,
    label: 'CGV',
    title: 'Conditions générales de vente',
  },
  {
    href: LINKS.accessibiliteHandicap,
    label: 'Accessibilité',
    title: 'Accessibilité des formations et référente handicap',
  },
  {
    href: LINKS.reclamations,
    label: 'Réclamations',
    title: 'Procédure de réclamation OFC',
  },
];
