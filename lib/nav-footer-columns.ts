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
} from '@/lib/parcours-metiers-2027-visibility';

export type NavFooterItem = {
  href: string;
  label: string;
  title?: string;
};

/** Fiches catalogue publiées — ordre aligné hub `/formations` (sans icônes). */
const NAV_FOOTER_COL_FORMATIONS_CATALOGUE: readonly NavFooterItem[] = [
  {
    href: LINKS.formationIaBtpNiveau1BatimentTp,
    label: "Les bases de l'IA",
    title: "Formation IA BTP niveau 1 — bases ChatGPT et Claude",
  },
  {
    href: LINKS.formationAO,
    label: "IA et appels d'offres",
    title: "Formation IA appels d'offres BTP",
  },
  {
    href: LINKS.formationConduiteTravauxSuiviChantier,
    label: 'IA et conduite de travaux',
    title: 'Formation IA conduite de travaux et suivi de chantier',
  },
  {
    href: LINKS.formationMaitriserClaudeAiBtp,
    label: 'Maîtriser Claude AI',
    title: 'Formation Claude AI pour le BTP',
  },
  {
    href: LINKS.formationIaMaitriseOeuvre,
    label: "IA et maîtrise d'œuvre",
    title: "Formation IA maîtrise d'œuvre — CCTP, DPGF, chantier",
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
];

/** Pilier SEO — en tête de la colonne Formations. */
const NAV_FOOTER_COL_FORMATIONS_PILLAR: NavFooterItem = {
  href: LINKS.formationIaBtp,
  label: 'Formations IA BTP',
  title: 'Formation IA BTP — présentiel Île-de-France',
};

export function getNavFooterColFormations(at: Date = new Date()): readonly NavFooterItem[] {
  const catalogue = NAV_FOOTER_COL_FORMATIONS_CATALOGUE.filter((item) => {
    if (item.href === LINKS.formationConduiteTravauxSuiviChantier) {
      return isFormationCataloguePublished('NIV-03', at);
    }
    return true;
  });
  return filterLinksWhenParcoursMetiersHidden([
    NAV_FOOTER_COL_FORMATIONS_PILLAR,
    ...catalogue,
  ]);
}

/** Footer maquette 2026 — colonne Ressources (alignée menu header). */
export const NAV_FOOTER_COL_RESSOURCES: readonly NavFooterItem[] = [
  {
    href: LINKS.appelsOffres,
    label: 'Appels d’offres BTP',
    title: 'Veille gratuite — marchés publics travaux et maîtrise d’œuvre',
  },
  {
    href: `${LINKS.ressources}#guides-pdf`,
    label: 'Guides pratiques',
    title: 'Guides PDF IA BTP',
  },
  {
    href: LINKS.guideIaBtp,
    label: 'Guide IA BTP (gratuit)',
    title: 'Guide IA BTP — 27 pages, 31 prompts ChatGPT et Claude',
  },
  {
    href: `${LINKS.ressources}#bibliotheque-ressources`,
    label: 'Tutoriels et Skills IA',
    title: 'Tutoriels et skills pour le BTP',
  },
  {
    href: LINKS.bibliothequePromptsBtpParMetier,
    label: 'Modèles et prompts',
    title: 'Bibliothèque prompts IA BTP',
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
    title: 'Visio découverte gratuite',
  },
];
