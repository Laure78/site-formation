/**
 * Contenu éditorial des fiches formateurs IA — extension par profil, sans dupliquer le catalogue.
 */
import type { LucideIcon } from 'lucide-react';
import type { FAQItem } from '@/lib/faq';
import type { FormateurId } from '@/lib/formateurs/types';

export type FormateurIaExpertiseCard = {
  key: string;
  title: string;
  body: string;
};

export type FormateurIaOutilCard = {
  label: string;
  hint: string;
};

export type FormateurIaPageContent = {
  id: FormateurId;
  jsonLdId: string;
  h1Id: string;
  enBrefId: string;
  /** Texte « En bref » sous le H1 (hero). */
  enBrefHero: string;
  /** Titre H2 « Qui est … ? » */
  quiEstHeadingId: string;
  quiEstTitle: string;
  /** Synthèse 80–150 mots — section dédiée. */
  quiEstBody: string;
  badge: string;
  h1: string;
  tagline: string;
  introParagraphs: readonly string[];
  visioSrc: string;
  reassuranceItems: readonly string[];
  expertiseHeadingId: string;
  expertiseTitle: string;
  expertiseIntro?: string;
  expertiseCards: readonly FormateurIaExpertiseCard[];
  parcoursHeadingId?: string;
  parcoursTitle?: string;
  parcoursBody?: string;
  parcoursDraftNotice?: string;
  outilsHeadingId?: string;
  outilsTitle?: string;
  outils?: readonly FormateurIaOutilCard[];
  formationsSectionId: string;
  formationsHeadingId: string;
  formationsTitle: string;
  formationsIntro: string;
  pedagogieHeadingId: string;
  pedagogieTitle: string;
  pedagogieItems: readonly string[];
  publicHeadingId: string;
  publicTitle: string;
  publicItems: readonly string[];
  zonesHeadingId: string;
  zonesTitle: string;
  closingHeadingId: string;
  audienceModaliteLine?: string;
  getFaqItems: () => readonly FAQItem[];
  /** Icônes expertise — fourni par la page (lucide map). */
};

export type FormateurIaPageSchemaFn = (
  formateur: import('@/lib/formateurs').FormateurProfile,
  siteUrl: string,
) => Record<string, unknown> | Record<string, unknown>[];