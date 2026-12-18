/**
 * Spécification éditoriale d’une fiche formateur (structure commune V2).
 * Les sections optionnelles sont omises si absentes — pas de chiffres inventés.
 */
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import type { FAQItem } from '@/lib/faq';
import type { FormateurProfile, FormateurModuleLink } from '@/lib/formateurs/types';
import type { FormateurProfileModuleCardContent } from '@/lib/formateurs/profile-module-card-content';

export type FormateurProfileNavItem = {
  href: string;
  label: string;
};

/** Indicateur vérifié uniquement — ne pas inventer pour compléter la grille. */
export type FormateurProfileStatItem = {
  key: string;
  value: string;
  label: string;
};

export type FormateurProfileExpertiseCardSpec = {
  key: string;
  title: string;
  /** Application métier. */
  body: string;
  /** Exemple pédagogique clairement identifié (≠ mission client). */
  example?: string;
  bullets?: readonly string[];
  /** Ligne d’exemple style Christophe (sans préfixe). */
  exempleLine?: string;
};

export type FormateurProfileParcoursStepSpec = {
  periode?: string;
  org?: string;
  titre: string;
  detail?: string;
  intro?: string;
  bullets?: readonly string[];
};

export type FormateurProfileDiplomeKind =
  | 'diplome'
  | 'certification'
  | 'attestation'
  | 'badge'
  | 'en-cours';

export type FormateurProfileDiplomeSpec = {
  key: string;
  label: string;
  detail: string;
  kind?: FormateurProfileDiplomeKind;
  annee?: string;
  points?: readonly string[];
  href?: string;
  external?: boolean;
};

export type FormateurProfileOutilSpec = {
  label: string;
  hint: string;
};

export type FormateurProfilePedagogieCardSpec = {
  key: string;
  title: string;
  body: string;
};

export type FormateurProfileFormationsMode =
  | {
      kind: 'catalogue-niv';
      sectionId: string;
      headingId: string;
      title: string;
      intro: string;
    }
  | {
      kind: 'modules';
      sectionId: string;
      headingId: string;
      title: string;
      introNote?: string;
      cardContentByCode: Record<string, FormateurProfileModuleCardContent | undefined>;
      /** Si fourni, sinon dérivé de `getFormateurExplicitModuleLinks`. */
      moduleLinks?: readonly FormateurModuleLink[];
    }
  | {
      kind: 'custom';
      node: ReactNode;
    };

export type FormateurProfileClosingMode =
  | {
      /** Formations catalogue disponibles. */
      kind: 'available';
      title: string;
      body: string;
      visioSrc: string;
    }
  | {
      /** Modules annoncés (ex. ouverture 2027). */
      kind: 'announced';
      title: string;
      body: string;
      /** Lien « Être informé » — contact/alerte. */
      informHref: string;
      informLabel?: string;
      /** Lien « Demander le programme ». */
      programmeHref: string;
      programmeLabel?: string;
    };

export type FormateurProfilePageSpec = {
  displayName: string;
  jsonLdId: string;
  getPageJsonLd: (
    formateur: FormateurProfile,
    siteUrl: string,
  ) => Record<string, unknown> | Record<string, unknown>[];
  h1Id: string;
  /** Date « Mis à jour le » — chemin pillar ou date fixe via content-updated-at. */
  contentUpdatedAt: string;
  hero: {
    badge: string;
    subtitle: string;
    lead: string;
    /** Badge sur le portrait (ex. Consultant-formateur). */
    portraitBadge?: string;
    portraitCaption?: { role: string; detail: string };
    /** CTA principal hero. */
    primaryCta: 'visio' | 'devis' | 'organiser';
    organiserHref?: string;
    secondaryFormationsHref: string;
    secondaryFormationsLabel?: string;
    visioSrc: string;
    afterPresentation?: ReactNode;
  };
  /** Max 3 — uniquement des faits vérifiés. */
  stats: readonly FormateurProfileStatItem[];
  nav: readonly FormateurProfileNavItem[];
  expertise: {
    sectionId: string;
    headingId: string;
    title: string;
    intro?: string;
    cards: readonly FormateurProfileExpertiseCardSpec[];
    icons: Record<string, LucideIcon>;
    gridClassName?: string;
  };
  parcours: {
    sectionId: string;
    headingId: string;
    title: string;
    steps: readonly FormateurProfileParcoursStepSpec[];
    asideNote?: string;
  };
  diplomes?: {
    headingId: string;
    title: string;
    items: readonly FormateurProfileDiplomeSpec[];
  };
  outils?: {
    sectionId: string;
    headingId: string;
    title: string;
    intro?: string;
    items: readonly FormateurProfileOutilSpec[];
    /** Deuxième liste (ex. technologies de formation). */
    secondaryTitle?: string;
    secondaryItems?: readonly FormateurProfileOutilSpec[];
  };
  pedagogie?: {
    sectionId?: string;
    headingId: string;
    title: string;
    cards?: readonly FormateurProfilePedagogieCardSpec[];
    items?: readonly string[];
    asideNote?: string;
  };
  formations: FormateurProfileFormationsMode;
  zones: {
    headingId: string;
    title: string;
  };
  audience?: {
    headingId: string;
    title: string;
    items: readonly string[];
    modaliteLine: string;
  };
  trustBanner?: boolean;
  faq: {
    title: string;
    getItems: () => readonly FAQItem[];
  };
  closing: FormateurProfileClosingMode;
  maillage: readonly { href: string; label: string }[];
  /** Sections spécifiques (ex. références Laure, réalisations Christophe). */
  extrasBeforeFormations?: ReactNode;
  extrasAfterPedagogie?: ReactNode;
};
