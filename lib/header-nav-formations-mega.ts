/**
 * Méga-menu « Formations IA BTP » — niveaux, besoins, orientation.
 */
import {
  buildFormationsIaNiveauHref,
  buildFormationsThematiqueHref,
} from '@/lib/catalogue-filter-url';
import { FORMATIONS_NIVEAUX_IA } from '@/lib/formations-niveaux-ia';
import { LINKS } from '@/lib/internal-links';
import type { HeaderMegaColumn, HeaderNavLink } from '@/lib/header-nav';

function buildParNiveauLinks(): HeaderNavLink[] {
  const links: HeaderNavLink[] = FORMATIONS_NIVEAUX_IA.map((n) => ({
    href: buildFormationsIaNiveauHref(n.niveau),
    label: n.labelComplet,
    description: n.descriptionMenu,
    title: `${n.accrocheNiveau} — ${n.labelComplet}`,
  }));
  links.push({
    href: `${LINKS.formations}#comparer-niveaux`,
    label: 'Comparer les niveaux',
    description: 'Durées, prérequis et objectifs des trois niveaux.',
    title: 'Comparer les niveaux IA BTP',
  });
  return links;
}

function buildParBesoinLinks(): HeaderNavLink[] {
  return [
    {
      href: buildFormationsThematiqueHref('devis-ao'),
      label: 'Devis et chiffrage',
      description: 'DCE, chiffrage et contrôle des devis.',
      title: 'Formations devis et chiffrage BTP',
    },
    {
      href: buildFormationsThematiqueHref('devis-ao'),
      label: 'Appels d’offres et mémoires techniques',
      description: 'Analyse DCE, mémoire technique, réponse commerciale.',
      title: 'Formations appels d’offres BTP',
    },
    {
      href: buildFormationsThematiqueHref('chantier-moe'),
      label: 'Organisation et suivi de chantier',
      description: 'Conduite de travaux, MOE et suivi opérationnel.',
      title: 'Formations organisation de chantier',
    },
    {
      href: LINKS.formationIaQsePreventionBtp,
      label: 'Sécurité et documents de prévention',
      description: 'PPSPS, prévention et structuration documentaire.',
      title: 'Formation IA sécurité et prévention BTP',
    },
    {
      href: buildFormationsThematiqueHref('admin-commercial'),
      label: 'Administration et gestion',
      description: 'Administratif, relances et communication.',
      title: 'Formations administration BTP',
    },
    {
      href: buildFormationsThematiqueHref('assistants-ia'),
      label: 'Assistants IA et outils sur mesure',
      description: 'Skills Claude, assistants et prototypes métier.',
      title: 'Formations assistants IA et outils BTP',
    },
  ];
}

/** Entrées décideurs / métiers — pages landings existantes uniquement. */
function buildParMetierLinks(): HeaderNavLink[] {
  return [
    {
      href: LINKS.formationIaDirigeantPmeBtp,
      label: 'Dirigeants et PME',
      description: 'Cadrer la montée en compétences IA de l’entreprise.',
      title: 'Formation IA dirigeants et PME BTP',
    },
    {
      href: LINKS.formationConduiteTravauxSuiviChantier,
      label: 'Conducteurs de travaux',
      description: 'CR, DOE, relances et suivi de chantier.',
      title: 'Formation IA conducteur de travaux',
    },
    {
      href: LINKS.formationChargeAffairesBtp,
      label: 'Chargés d’affaires',
      description: 'DCE, mémoires et suivi commercial.',
      title: 'Formation IA chargé d’affaires BTP',
    },
    {
      href: LINKS.formationIaMaitriseOeuvre,
      label: 'Maîtrise d’œuvre',
      description: 'CCTP, DPGF, offres et coordination chantier.',
      title: 'Formation IA maîtrise d’œuvre (MOE)',
    },
    {
      href: LINKS.formationIaAssistanceMaitriseOuvrage,
      label: 'AMO bâtiment',
      description: 'Consultations, dépouillement et reporting MOA.',
      title: 'Formation IA AMO bâtiment / construction',
    },
    {
      href: LINKS.formationIaBureauEtudesBtp,
      label: 'Bureaux d’études',
      description: 'Analyse documentaire et production technique.',
      title: 'Formation IA bureau d’études BTP',
    },
    {
      href: LINKS.formationIaAssistanteBtp,
      label: 'Fonctions support',
      description: 'Administratif, courriers et reporting.',
      title: 'Formation IA fonctions support BTP',
    },
  ];
}

export function buildFormationsMegaColumns(): readonly HeaderMegaColumn[] {
  return [
    { title: 'Par niveau', links: buildParNiveauLinks() },
    { title: 'Par besoin', links: buildParBesoinLinks() },
    { title: 'Par métier', links: buildParMetierLinks() },
  ];
}

export function buildFormationsMegaQuickLinks(): readonly HeaderNavLink[] {
  return [
    {
      href: LINKS.formations,
      label: 'Toutes les formations',
      title: 'Catalogue formations IA BTP — présentiel Île-de-France',
    },
    {
      href: LINKS.formationsOrientation,
      label: 'Quelle formation choisir ?',
      title: 'Orientation formation IA BTP',
    },
    {
      href: LINKS.formationIaIntraEntrepriseBtp,
      label: 'Formation intra-entreprise',
      title: 'Formation IA intra-entreprise BTP',
    },
    {
      href: LINKS.financement,
      label: 'Financement',
      title: 'Financement formation IA BTP — OPCO / Constructys',
    },
  ];
}

/** Liens plats mobile / fallback — deux niveaux max (groupes + liens). */
export function buildFormationsMobileNavGroups(): readonly HeaderNavLink[] {
  return [
    {
      href: LINKS.formations,
      label: 'Toutes les formations',
      title: 'Catalogue complet',
    },
    {
      href: '#',
      label: 'Par niveau',
      children: buildParNiveauLinks(),
    },
    {
      href: '#',
      label: 'Par besoin',
      children: buildParBesoinLinks(),
    },
    {
      href: '#',
      label: 'Par métier',
      children: buildParMetierLinks(),
    },
  ];
}
