/**
 * Colonnes footer maquette — module léger (chrome client).
 * Sans import `data/formations` / tarifs.
 */
import { CTA_RDV_LABEL } from '@/lib/cta-rdv-label';
import { LINKS } from '@/lib/internal-links';
import {
  filterLinksWhenParcoursMetiersHidden,
} from '@/lib/parcours-metiers-2027-visibility';

export type NavFooterItem = {
  href: string;
  label: string;
  title?: string;
};

/** Footer maquette 2026 — colonne Formations. */
const NAV_FOOTER_COL_FORMATIONS_ALL: readonly NavFooterItem[] = [
  {
    href: LINKS.formations,
    label: 'Catalogue des formations IA',
    title: 'Catalogue formations IA BTP — présentiel Île-de-France',
  },
  {
    href: `${LINKS.formations}#plan-formation-entreprise`,
    label: 'Formation intra-entreprise',
    title: 'Formation IA intra-entreprise — sur site',
  },
  {
    href: LINKS.datesEtLieux,
    label: 'Sessions inter-entreprises',
    title: 'Calendrier des sessions inter-entreprises',
  },
  {
    href: LINKS.parcoursMetiers,
    label: 'Parcours métiers',
    title: 'Parcours métiers IA BTP',
  },
];

export function getNavFooterColFormations(): readonly NavFooterItem[] {
  return filterLinksWhenParcoursMetiersHidden(NAV_FOOTER_COL_FORMATIONS_ALL);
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
