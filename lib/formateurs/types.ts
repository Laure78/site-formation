import type { DomaineId, ModuleCode, SousDomaineIaChantierId } from '@/data/catalogue-2027';

/** Identifiants stables — ne pas changer une fois publiés. */
export type FormateurId =
  | 'laure-olivie'
  | 'thomas-garnier'
  | 'marc-delcourt'
  | 'manuel-gomez'
  | 'louis-ndam'
  | 'christophe-delgery';

/** Zone géographique d’intervention présentiel — hub formateurs IA. */
export type FormateurZoneId = 'idf' | 'lyon' | 'nantes' | 'rennes' | 'bordeaux';

/**
 * Portrait — photo réelle (confirmé) ou avatar initiales (démo / slot).
 * Remplacer `initials` par `photo` dès qu’un portrait professionnel est autorisé.
 */
export type FormateurPortrait =
  | {
      kind: 'photo';
      src: string;
      alt: string;
      width: number;
      height: number;
      /** Cadrage `object-position` (portraits visage / épaules). */
      objectPosition?: string;
      /** Échelle visuelle dans le cadre (&lt; 1 = tête plus petite, ex. portrait trop serré). */
      objectScale?: number;
    }
  | {
      kind: 'initials';
      initials: string;
      /** Libellé accessible (ex. « Portrait à venir — Julien Morel »). */
      label: string;
    };

export type FormateurStatus = 'confirmed' | 'demo';

/**
 * Visibilité sur le hub /formateurs (distinct de `status` confirmé/démo).
 * `a-confirmer` : masqué en production — TODO(Laure) : renseigner par profil.
 */
export type FormateurAffichageHub = 'actif' | 'a-confirmer';

export type FormateurExperienceStep = {
  /** Ex. « 10 ans » — optionnel. */
  periode?: string;
  titre: string;
  detail?: string;
};

/**
 * Profil formateur — source unique (biographies non dupliquées ailleurs).
 * `formationCodes` : codes catalogue `NIV-*` (liens résolus via `data/formations`).
 * `moduleCodes` : modules catalogue 2027 (`TRA-01`, etc.).
 */
export type FormateurProfile = {
  id: FormateurId;
  slug: string;
  prenom: string;
  /**
   * Nom affiché publiquement.
   * Laure Olivié : nom complet. Autres formateurs : initiale suivie d’un point (ex. « G. »).
   */
  nom: string;
  intitule: string;
  parcours: string;
  specialites: readonly string[];
  /** Domaines catalogue 2027 — section « Les formateurs de ce domaine ». */
  domaineIds: readonly DomaineId[];
  /** Codes formation catalogue IA NIV (Laure). */
  formationCodes: readonly string[];
  /** Modules catalogue parcours métiers 2027. */
  moduleCodes?: readonly ModuleCode[];
  /** Parcours professionnel — affiché sur la fiche hub. */
  experiences?: readonly FormateurExperienceStep[];
  /** Formations et certifications professionnelles. */
  formationsProfessionnelles?: readonly string[];
  /** Si true, associée à toutes les formations publiées du catalogue NIV. */
  animatesAllPublished?: boolean;
  /** Codes NIV affichés sur le hub /formateurs (sans lister tout le catalogue). */
  formationCodesHub?: readonly string[];
  /** Titre de la section formations sur le hub (ex. spécialités). */
  formationsHubLabel?: string;
  /** Mise en avant sobre sur la page /formateurs. */
  featuredOnHub?: boolean;
  /**
   * Fiche hub uniquement — identité ou associations formations non validées ;
   * exclu des sections « formateurs de ce domaine » sur le catalogue.
   */
  hubOnly?: boolean;
  /**
   * Identité ou parcours en cours de validation — affiche un encart et adoucit
   * la présentation (ne pas lire la bio comme un fait établi).
   */
  profileDraft?: boolean;
  /** Sous-domaines IA chantier liés (hub) — hors modules métier animés. */
  hubSousDomaines?: readonly {
    id: SousDomaineIaChantierId;
    /** Ex. coanimation IA avec Laure Olivié — à confirmer. */
    note?: string;
  }[];
  /** Modalité pédagogique (ligne sous la bio). */
  modalite?: string;
  /** Niveaux catalogue IA que le formateur peut animer (badges hub). */
  interventionNiveaux?: readonly (1 | 2 | 3)[];
  /** Zones géographiques d’intervention présentiel. */
  zonesIntervention?: readonly FormateurZoneId[];
  portrait: FormateurPortrait;
  status: FormateurStatus;
  /**
   * Affichage public (accueil, /formateurs, domaines catalogue).
   * Les profils à `false` restent dans la source de données — non listés sur le site.
   */
  publie: boolean;
  /** Publication hub /formateurs — défaut `actif`. */
  affichageHub?: FormateurAffichageHub;
  /** Lien profil détaillé (confirmés uniquement, ex. /a-propos). */
  profileHref?: string;
  /**
   * `false` : pas de route `/formateurs/[slug]` — ancre hub uniquement.
   * Défaut : fiche dédiée publiée.
   */
  profilePage?: boolean;
};

export type FormateurFormationLink = {
  code: string;
  titre: string;
  href: string;
  duree: string;
  disponibilite: 'disponible';
  tarifLabel?: string;
};

export type FormateurModuleLink = {
  code: string;
  titre: string;
  href: string;
  ctaLabel: 'Demander le programme' | 'Voir le programme' | 'Être prévenu de l\'ouverture';
  disponibilite: 'disponible' | 'ouverture-2027';
  disponibiliteLabel: string;
  dureeLabel: string;
};

export type FormateurSousDomaineLink = {
  id: SousDomaineIaChantierId;
  titre: string;
  href: string;
  note?: string;
};
