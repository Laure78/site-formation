import type { FAQItem } from '@/lib/faq';
import type { DeptArticle, DeptPrepositionLocative } from '@/lib/formation-ia-btp-dept-grammar';

export type DepartementTemoignage = {
  text: string;
  attribution: string;
};

export type DepartementPageData = {
  code: string;
  /** Nom nu — ex. « Seine-Saint-Denis » */
  nom: string;
  article: DeptArticle;
  prepositionLocative: DeptPrepositionLocative;
  /** Chemin canonique — ex. `/formation-ia-btp-seine-saint-denis-93` */
  path: string;
  /** Slug pour maillage sœurs — ex. `seine-saint-denis-93` */
  slug: string;
  /** Chapô : 2 phrases, dont une propre au bassin */
  accroche: string;
  villes: readonly string[];
  /** Phrase(s) sur les temps de trajet depuis le siège OFC (Paris 12e) */
  tempsTrajetDepuisSiege: string;
  /** 3–4 phrases sur le tissu BTP local */
  tissuLocal: string;
  /** 2 cas d’usage prioritaires du département */
  casUsageLocaux: readonly [string, string];
  /** 3 à 4 questions FAQ propres (4 ex. Yvelines après fusion SQY) */
  faqLocale:
    | readonly [FAQItem, FAQItem, FAQItem]
    | readonly [FAQItem, FAQItem, FAQItem, FAQItem];
  /** Page métier pertinente pour le cluster IDF */
  metierPertinent: { href: string; label: string; description: string };
  keywords?: string[];
  metaTitle?: string;
  metaDescription?: string;
  /**
   * Section H2 géo locale (villes citées) — optionnelle.
   * `link` uniquement si la cible est une page distincte (pas de redirect vers self).
   */
  sectionGeoLocale?: {
    title: string;
    body: string;
    link?: { href: string; label: string };
  };
  /** Maillage prioritaire (ex. pilier IDF + Claude + financement) — max 3, sans doublon. */
  liensPrioritaires?: readonly { href: string; label: string }[];
  /** H1 optionnel — sinon généré avec locatif + 3 villes (anti-doorway). */
  h1?: string;
  /** Bloc GEO « En bref » — sinon phrase type générée. */
  enBref?: string;
};
