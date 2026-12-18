import { BRAND_TITLE_SUFFIX, trimTitleOrphans } from '@/utils/metadata';
import type { AoFamille } from '@/lib/ao/constants';
import { formatDateFr } from '@/lib/ao/display';

const OBJET_TITLE_MAX = 55;
const TITLE_TOTAL_MAX = 65;
const OBJET_DESC_MAX = 90;

/** Tronque au dernier mot entier (sans ellipse), sans conjonction orpheline. */
export function truncateAtWord(text: string, max: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (max <= 0) return '';
  if (clean.length <= max) return trimTitleOrphans(clean);
  let cut = clean.slice(0, max).trimEnd();
  const lastSpace = cut.lastIndexOf(' ');
  if (lastSpace > 0) cut = cut.slice(0, lastSpace).trimEnd();
  return trimTitleOrphans(cut);
}

function familleMetaLabel(famille: AoFamille | null | undefined): string {
  if (famille === 'archi_inge') return 'architecture / ingénierie';
  return 'travaux';
}

/**
 * Title fiche avis : objet (≤ 55 car., mot entier) + « – » + dép.
 * Suffixe « | Laure Olivié » seulement si le total reste ≤ 65.
 */
export function buildAoAvisHtmlTitle(input: {
  titre: string;
  departement?: string | null;
}): string {
  const objet = truncateAtWord(input.titre, OBJET_TITLE_MAX);
  const dept = (input.departement || '').trim();
  const base = dept ? `${objet} – ${dept}` : objet;
  if (base.length + BRAND_TITLE_SUFFIX.length <= TITLE_TOTAL_MAX) {
    return `${base}${BRAND_TITLE_SUFFIX}`;
  }
  return base;
}

/** Meta description fiche avis (phrase complète, sans ellipse forcée). */
export function buildAoAvisMetaDescription(input: {
  titre: string;
  famille?: AoFamille | null;
  acheteur?: string | null;
  departement?: string | null;
  dateLimite?: string | null;
}): string {
  const objet = truncateAtWord(input.titre, OBJET_DESC_MAX);
  const acheteur = (input.acheteur || '').trim() || 'non indiqué';
  const dep = (input.departement || '').trim() || 'non indiqué';
  const dateLimite = input.dateLimite
    ? formatDateFr(input.dateLimite)
    : 'non indiquée';
  return `Appel d'offres ${familleMetaLabel(input.famille)} : ${objet}. Acheteur : ${acheteur}, dép. ${dep}. Date limite : ${dateLimite}.`;
}

const AO_LISTE_DESC_MAX = 160;

/**
 * Meta description hubs / départements AO (phrase complète, sans slice mid-mot).
 * Ex. « 42 AO travaux en Hauts-de-Seine. Mise à jour 18/03/2026. Visio découverte. »
 */
export function buildAoListeMetaDescription(input: {
  count: number;
  famille: AoFamille;
  scopeLabel: string;
  maj?: string | null;
}): string {
  const maj = input.maj ? formatDateFr(input.maj) : null;
  const scope = (input.scopeLabel || '').trim() || 'France';
  const base =
    input.famille === 'archi_inge'
      ? `${input.count} AO architecture/ingénierie en ${scope}.`
      : `${input.count} AO travaux BTP en ${scope}.`;
  const withMaj = maj ? `${base} Mise à jour ${maj}.` : base;
  const full = `${withMaj} Visio découverte gratuite.`;
  if (full.length <= AO_LISTE_DESC_MAX) return full;
  const shorter = maj
    ? `${base} MAJ ${maj}. Visio découverte.`
    : `${base} Visio découverte gratuite.`;
  if (shorter.length <= AO_LISTE_DESC_MAX) return shorter;
  return truncateAtWord(shorter, AO_LISTE_DESC_MAX - 1).replace(/[.]*$/, '') + '.';
}
