/**
 * Page catalogue `/formations` — données UX (source `data/formations.ts` + tarifs).
 */
import {
  getFormationsCatalogue,
  type FormationCatalogueEntry,
} from '@/lib/formations-catalogue-display';
import {
  formatNoteSatisfactionAffichageComplet,
  formatPeriodeReferenceAffichage,
} from '@/lib/data/indicateurs-resultats';
import { CATALOGUE_ALL_OFFERS, type CatalogueOffer } from '@/lib/formations-catalogue-architecture';
import { FINANCEMENT_FORMULATION_CATALOGUE } from '@/lib/financement-copy';
import { SITE_FORMATION_MODALITE_ENCART } from '@/lib/site-config';
/** Codes hors offre catalogue publique (remplacés par application métier BTP — création avec l’IA). */
export const CATALOGUE_APP_METIER_REFS = ['NIV-06', 'NIV-07', 'NIV-08'] as const;

/** Libellés courts — alignés sur le menu Formations. */
export const CATALOGUE_MENU_LABELS: Record<string, string> = {
  'NIV-01': "Les bases de l'IA",
  'NIV-02': "IA et appels d'offres",
  'NIV-03': 'IA et conduite de travaux',
  'NIV-04': 'Maîtriser Claude AI',
  'NIV-05': "IA maîtrise d'œuvre : CCTP, DPGF, chantier (7 h)",
  'NIV-11': "IA et assistance à maîtrise d'ouvrage",
  'NIV-09': 'Créer ses assistants IA BTP',
  'NIV-10': 'Créer et héberger une application métier BTP avec l’IA',
  'NIV-13': 'Construire ses agents IA pour le BTP',
  'NIV-14': 'Automatiser ses tâches avec l’IA dans le BTP',
};

/** Ordre d’affichage catalogue public (hors apps métier N1–N3). */
export const CATALOGUE_PUBLIC_REFS = [
  'NIV-01',
  'NIV-02',
  'NIV-03',
  'NIV-04',
  'NIV-05',
  'NIV-11',
  'NIV-09',
  'NIV-10',
  'NIV-13',
  'NIV-14',
] as const;

/** Formations catalogue publiques (niveaux 1 et 2 + assistants IA) — sans applications métier. */
export function getCataloguePageCoreFormations(
  at: Date = new Date(),
): FormationCatalogueEntry[] {
  const byRef = new Map(getFormationsCatalogue(at).map((f) => [f.ref, f]));
  return CATALOGUE_PUBLIC_REFS.map((ref) => byRef.get(ref)).filter(
    (f): f is FormationCatalogueEntry => Boolean(f),
  );
}

export const CATALOGUE_HERO_REASSURANCE =
  `OFC certifié Qualiopi · ${SITE_FORMATION_MODALITE_ENCART} · Groupe` as const;

/** Modalités communes — une seule fois au-dessus de la grille catalogue. */
export const CATALOGUE_GRILLE_MODALITES_LIGNE =
  'Tarifs HT par participant · sessions collectives au 61 rue de Lyon, 75012 Paris · intra dans vos locaux' as const;

export function getCataloguePageHeroReassurance(): string {
  return CATALOGUE_HERO_REASSURANCE;
}

/** Une ligne « pour qui » — extrait du champ public catalogue. */
export function cataloguePublicOneLine(publicLabel: string, maxParts = 3): string {
  const parts = publicLabel
    .split(/[,;]/)
    .map((p) => p.trim())
    .filter(Boolean)
    .slice(0, maxParts);
  return parts.join(' · ');
}

/** Tags cas d’usage — max 4. */
export function catalogueCasUsageTags(entry: FormationCatalogueEntry): readonly string[] {
  return entry.casUsageCourts.slice(0, 4);
}

export function catalogueCardAnchorId(ref: string): string {
  return `formation-card-${ref}`;
}

export function getCataloguePageProofLine(): string {
  return `Satisfaction à chaud : ${formatNoteSatisfactionAffichageComplet()} (${formatPeriodeReferenceAffichage()}). Organisme certifié Qualiopi — actions de formation.`;
}

export function getCataloguePageFinancementLine(): string {
  return FINANCEMENT_FORMULATION_CATALOGUE;
}

/** Parcours applications métier — bandeau si application métier publié. */
export function showParcoursApplicationsMetierBandeau(at: Date = new Date()): boolean {
  return getFormationsCatalogue(at).some((f) => f.ref === 'NIV-06');
}

export function getCatalogueApplicationsMetierFormations(
  at: Date = new Date(),
): FormationCatalogueEntry[] {
  return getFormationsCatalogue(at).filter((f) =>
    f.ref === 'NIV-06' || f.ref === 'NIV-07' || f.ref === 'NIV-08',
  );
}

export function getCatalogueCoreWithoutApplications(
  at: Date = new Date(),
): FormationCatalogueEntry[] {
  return getCataloguePageCoreFormations(at);
}

/** Offres sur demande / sans fiche Qualiopi catalogue. */
export function getCatalogueSurDemandeOffers(): readonly CatalogueOffer[] {
  return CATALOGUE_ALL_OFFERS.filter((o) => o.kind === 'sur-demande');
}

/** Title catalogue — parcours métiers 2027. */
export const CATALOGUE_PAGE_TITLE = 'Formations et parcours métiers BTP | Laure Olivié';

export function getCataloguePageMetaDescriptionShort(at: Date = new Date()): string {
  void at;
  return 'Parcours métiers BTP et formation IA pour le BTP en Île-de-France : direction, commercial, travaux et management. Présentiel en IDF, devis sur demande.';
}