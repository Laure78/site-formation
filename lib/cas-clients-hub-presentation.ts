/**
 * Présentation UX du hub `/cas-clients` — cartes, filtres, trust bar.
 * Contenu factuel des fiches : `lib/cas-clients.ts` (9 cas anonymisés).
 */
import {
  CAS_CLIENTS,
  casClientPath,
  getCasClientsOrdered,
  type CasClientFiche,
} from '@/lib/cas-clients';
import { PHOTOS } from '@/lib/photos';
import type { SitePhotoAsset } from '@/lib/photo-seo';

export type CasClientMetierFilter =
  | 'entreprise-btp'
  | 'maitrise-oeuvre'
  | 'moex'
  | 'fonctions-support'
  | 'patrimoine'
  | 'tous-corps-etat';

export type CasClientUsageFilter =
  | 'appels-offres'
  | 'devis'
  | 'cctp-dpgf'
  | 'comptes-rendus'
  | 'administratif'
  | 'documentation';

export type CasClientCardIcon =
  | 'building'
  | 'blueprint'
  | 'hardhat'
  | 'shield'
  | 'landmark'
  | 'clipboard'
  | 'users'
  | 'wood'
  | 'layers';

export type CasClientHubCardView = {
  slug: string;
  href: string;
  title: string;
  /** Profil & contexte (1 phrase). */
  contexte: string;
  /** Première problématique. */
  problematique: string;
  /** Première solution. */
  solution: string;
  /** Premier résultat opérationnel (sans flèche). */
  resultat: string;
  modalite: 'Intra' | 'Inter';
  dureeLabel: string;
  metiers: readonly CasClientMetierFilter[];
  usages: readonly CasClientUsageFilter[];
  photo: SitePhotoAsset;
  icon: CasClientCardIcon;
};

export const CAS_CLIENT_METIER_FILTERS: readonly {
  id: CasClientMetierFilter | 'tous';
  label: string;
}[] = [
  { id: 'tous', label: 'Tous' },
  { id: 'entreprise-btp', label: 'Entreprise BTP' },
  { id: 'maitrise-oeuvre', label: "Maîtrise d'œuvre" },
  { id: 'moex', label: 'MOEX' },
  { id: 'fonctions-support', label: 'Fonctions support' },
  { id: 'patrimoine', label: 'Patrimoine / MH' },
  { id: 'tous-corps-etat', label: "Tous corps d'état" },
] as const;

export const CAS_CLIENT_USAGE_FILTERS: readonly {
  id: CasClientUsageFilter | 'tous';
  label: string;
}[] = [
  { id: 'tous', label: 'Tous' },
  { id: 'appels-offres', label: "Appels d'offres" },
  { id: 'devis', label: 'Devis / chiffrage' },
  { id: 'cctp-dpgf', label: 'CCTP / DPGF' },
  { id: 'comptes-rendus', label: 'Comptes rendus' },
  { id: 'administratif', label: 'Administratif' },
  { id: 'documentation', label: 'Documentation' },
] as const;

/** Ordre grille = 9 cas. */
const HUB_CARD_ORDER: readonly string[] = [
  'ia-maitrise-oeuvre-tce-agencement',
  'ia-moex-logements-collectifs',
  'ia-fonctions-support-etancheite',
  'ia-appels-offres-monument-historique',
  'ia-entreprise-maconnerie-essonne',
  'ia-administratif-chantier-essonne',
  'ia-niveau-1-entreprise-val-d-oise',
  'ia-menuiserie-charpente-cpb-ffb',
  'ia-entreprises-batiment-ffb',
];

type CardPresentation = Omit<
  CasClientHubCardView,
  'slug' | 'href' | 'contexte' | 'problematique' | 'solution' | 'resultat'
>;

const CARD_BY_SLUG: Record<string, CardPresentation> = {
  'ia-maitrise-oeuvre-tce-agencement': {
    title: "Maîtrise d'œuvre TCE & agencement tertiaire (75)",
    modalite: 'Intra',
    dureeLabel: 'Claude Pro + compétences',
    metiers: ['maitrise-oeuvre'],
    usages: ['cctp-dpgf', 'comptes-rendus', 'documentation'],
    photo: PHOTOS.formationsCatalogueCarteMaitriseOeuvreCctpDpgf2026,
    icon: 'blueprint',
  },
  'ia-moex-logements-collectifs': {
    title: "Maîtrise d'œuvre d'exécution (MOEX) — logements collectifs (92)",
    modalite: 'Intra',
    dureeLabel: '4 h',
    metiers: ['moex', 'maitrise-oeuvre'],
    usages: ['appels-offres', 'comptes-rendus', 'documentation'],
    photo: PHOTOS.formationNiv05IaMaitriseOeuvre2026,
    icon: 'hardhat',
  },
  'ia-fonctions-support-etancheite': {
    title: "PME d'étanchéité & isolation de toitures-terrasses (77)",
    modalite: 'Intra',
    dureeLabel: '7 h',
    metiers: ['fonctions-support', 'entreprise-btp'],
    usages: ['administratif', 'documentation'],
    photo: PHOTOS.btpFormationChantierEquipe2026,
    icon: 'shield',
  },
  'ia-appels-offres-monument-historique': {
    title: 'Restauration du patrimoine & monuments historiques (75)',
    modalite: 'Intra',
    dureeLabel: '4 h',
    metiers: ['patrimoine', 'entreprise-btp'],
    usages: ['appels-offres', 'devis', 'documentation'],
    photo: PHOTOS.formationIaAppelsOffresBtpHero2026,
    icon: 'landmark',
  },
  'ia-entreprise-maconnerie-essonne': {
    title: 'Gros œuvre, maçonnerie générale & ravalement (91)',
    modalite: 'Intra',
    dureeLabel: '2 sessions',
    metiers: ['entreprise-btp'],
    usages: ['devis', 'comptes-rendus', 'administratif'],
    photo: PHOTOS.accueilCarteParcoursMetiers,
    icon: 'building',
  },
  'ia-administratif-chantier-essonne': {
    title: 'Entreprise BTP — administratif de chantier (91)',
    modalite: 'Intra',
    dureeLabel: '2 × 4 h',
    metiers: ['entreprise-btp'],
    usages: ['administratif', 'devis', 'comptes-rendus'],
    photo: PHOTOS.etudesCasHubCompteRenduVocal2026,
    icon: 'clipboard',
  },
  'ia-niveau-1-entreprise-val-d-oise': {
    title: "Entreprise BTP — bases de l'IA (95)",
    modalite: 'Intra',
    dureeLabel: '4 h',
    metiers: ['entreprise-btp'],
    usages: ['administratif', 'devis'],
    photo: PHOTOS.etudesCasHubFormationIaBtp2026,
    icon: 'users',
  },
  'ia-menuiserie-charpente-cpb-ffb': {
    title: 'Menuiserie, charpente (CPB · FFB)',
    modalite: 'Inter',
    dureeLabel: '2 sessions',
    metiers: ['tous-corps-etat', 'entreprise-btp'],
    usages: ['devis', 'documentation', 'administratif'],
    photo: PHOTOS.formationEntreprise,
    icon: 'wood',
  },
  'ia-entreprises-batiment-ffb': {
    title: "Tous corps d'état (FFB)",
    modalite: 'Inter',
    dureeLabel: '4 h',
    metiers: ['tous-corps-etat', 'entreprise-btp'],
    usages: ['devis', 'administratif'],
    photo: PHOTOS.accueilEtudeCasFfbLaureIntervention,
    icon: 'layers',
  },
};

function sectionText(
  fiche: CasClientFiche,
  titles: readonly string[],
  kind: 'paragraph' | 'bullet' | 'any',
): string {
  const section = fiche.sections.find((s) => titles.includes(s.title));
  if (!section) return '';
  if (kind === 'paragraph' || kind === 'any') {
    const p = section.paragraphs?.[0]?.trim();
    if (p) return p;
  }
  if (kind === 'bullet' || kind === 'any') {
    const raw = section.bullets?.[0] ?? section.numbered?.[0] ?? '';
    return raw.replace(/^→\s*/, '').replace(/^\*\*/, '').trim();
  }
  return '';
}

/** Résumé court pour les cartes sans structure Profil / Problématique / Solution. */
function cardFallbackSummary(fiche: CasClientFiche): string {
  return fiche.hub.besoinPrincipal;
}

function buildCard(fiche: CasClientFiche): CasClientHubCardView | null {
  const presentation = CARD_BY_SLUG[fiche.slug];
  if (!presentation) return null;
  const contexte =
    sectionText(fiche, ['Profil & Contexte', 'Le client et son besoin'], 'any') ||
    cardFallbackSummary(fiche);
  const problematique = sectionText(fiche, ['Problématique'], 'bullet');
  const solution =
    sectionText(fiche, ['Solution IA déployée', 'Le programme construit'], 'any');
  const resultat = sectionText(fiche, ['Résultats opérationnels'], 'bullet');
  return {
    slug: fiche.slug,
    href: casClientPath(fiche.slug),
    ...presentation,
    contexte,
    problematique,
    solution,
    resultat,
  };
}

export function getCasClientHubCards(): CasClientHubCardView[] {
  const bySlug = new Map(
    CAS_CLIENTS.filter((f): f is CasClientFiche => Boolean(f?.slug)).map((f) => [f.slug, f]),
  );
  const ordered: CasClientHubCardView[] = [];
  for (const slug of HUB_CARD_ORDER) {
    const fiche = bySlug.get(slug);
    if (!fiche) continue;
    const card = buildCard(fiche);
    if (card) ordered.push(card);
  }
  for (const fiche of getCasClientsOrdered()) {
    if (ordered.some((c) => c.slug === fiche.slug)) continue;
    const card = buildCard(fiche);
    if (card) ordered.push(card);
  }
  return ordered;
}

export function filterCasClientHubCards(
  cards: readonly CasClientHubCardView[],
  metier: CasClientMetierFilter | 'tous',
  usage: CasClientUsageFilter | 'tous',
): CasClientHubCardView[] {
  return cards.filter((card) => {
    const metierOk = metier === 'tous' || card.metiers.includes(metier);
    const usageOk = usage === 'tous' || card.usages.includes(usage);
    return metierOk && usageOk;
  });
}

export const CAS_CLIENTS_TRUST_ITEMS = [
  {
    id: 'count',
    label: '9 cas clients anonymisés',
    icon: 'layers' as const,
  },
  {
    id: 'metiers',
    label: "Formations métier BTP et maîtrise d'œuvre",
    icon: 'hardhat' as const,
  },
  {
    id: 'qualiopi',
    label: 'Organisme certifié Qualiopi',
    icon: 'badge' as const,
  },
] as const;

export const CAS_CLIENTS_PEDAGOGY = [
  {
    id: 'docs',
    title: 'Documents professionnels',
    detail: 'AO, CCTP, DPGF, DOE…',
    icon: 'file' as const,
  },
  {
    id: 'craft',
    title: 'Méthode CRAFT',
    detail: 'Structure, efficacité, fiabilité',
    icon: 'target' as const,
  },
  {
    id: 'livrables',
    title: 'Livrables réutilisables',
    detail: 'Modèles, prompts, procédures',
    icon: 'layers' as const,
  },
  {
    id: 'humain',
    title: 'Validation humaine',
    detail: 'Contrôle, cohérence, qualité métier',
    icon: 'users' as const,
  },
] as const;
