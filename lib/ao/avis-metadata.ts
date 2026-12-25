import {
  BRAND_TITLE_SUFFIX,
  SEO_TITLE_MAX_LENGTH,
  trimTitleOrphans,
} from '@/utils/metadata';
import type { AoFamille } from '@/lib/ao/constants';
import { formatDateFr } from '@/lib/ao/display';

const TITLE_TOTAL_MAX = SEO_TITLE_MAX_LENGTH;
const TITLE_SEP = ' · ';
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

function cleanTitlePart(value: string | null | undefined): string {
  return (value || '').replace(/\s+/g, ' ').trim();
}

/** Référence courte : on conserve la fin, souvent la plus distinctive. */
function shortenReference(reference: string): string {
  const clean = cleanTitlePart(reference);
  if (clean.length <= 18) return clean;
  return clean.slice(-18);
}

function assembleAvisTitle(
  objet: string,
  disambiguator: string,
  includeSuffix: boolean,
): string {
  const base = disambiguator ? `${objet}${TITLE_SEP}${disambiguator}` : objet;
  return includeSuffix ? `${base}${BRAND_TITLE_SUFFIX}` : base;
}

function fitObjet(titre: string, budget: number): string {
  if (budget <= 0) return '';
  return truncateAtWord(titre, budget) || titre.slice(0, budget).trim();
}

const OBJET_MIN_WITH_BUYER = 20;

function composeWithinBudget(
  titre: string,
  buyer: string,
  uniqueRef: string,
  budget: number,
  includeSuffix: boolean,
): string | null {
  const tryTail = (tail: string, minObjet: number): string | null => {
    const reserved = tail ? tail.length + TITLE_SEP.length : 0;
    if (reserved >= budget) return null;
    const objetBudget = budget - reserved;
    if (objetBudget < minObjet) return null;
    const objet = fitObjet(titre, objetBudget);
    if (!objet || objet.length < Math.min(minObjet, titre.length)) return null;
    const candidate = assembleAvisTitle(objet, tail, includeSuffix);
    return candidate.length <= TITLE_TOTAL_MAX ? candidate : null;
  };

  if (buyer && uniqueRef && buyer !== uniqueRef && buyer.length <= 22) {
    const withBuyer = tryTail(
      `${buyer}${TITLE_SEP}${uniqueRef}`,
      OBJET_MIN_WITH_BUYER,
    );
    if (withBuyer) return withBuyer;
  }

  if (uniqueRef) {
    const withRef = tryTail(uniqueRef, 8);
    if (withRef) return withRef;
  }

  if (buyer) {
    const shortBuyer = truncateAtWord(buyer, Math.min(buyer.length, 24));
    const withBuyer = tryTail(shortBuyer, 8);
    if (withBuyer) return withBuyer;
  }

  return tryTail('', 8);
}

/**
 * Title fiche avis : objet + acheteur et/ou référence, ≤ 60 caractères.
 * La référence source reste entière : elle rend le title unique même si
 * plusieurs avis partagent le même objet et le même acheteur.
 */
export function buildAoAvisHtmlTitle(input: {
  titre: string;
  departement?: string | null;
  acheteur?: string | null;
  reference?: string | null;
}): string {
  const titre = cleanTitlePart(input.titre) || 'Appel d’offres';
  const buyer = cleanTitlePart(input.acheteur);
  const uniqueRef =
    shortenReference(input.reference || '') || cleanTitlePart(input.departement);

  for (const includeSuffix of [true, false]) {
    const budget =
      TITLE_TOTAL_MAX - (includeSuffix ? BRAND_TITLE_SUFFIX.length : 0);
    const candidate = composeWithinBudget(
      titre,
      buyer,
      uniqueRef,
      budget,
      includeSuffix,
    );
    if (candidate) return candidate;
  }

  if (uniqueRef) {
    const objet = fitObjet(
      titre,
      Math.max(4, TITLE_TOTAL_MAX - uniqueRef.length - TITLE_SEP.length),
    );
    return `${objet}${TITLE_SEP}${uniqueRef}`.slice(0, TITLE_TOTAL_MAX);
  }
  return fitObjet(titre, TITLE_TOTAL_MAX);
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
 * Ex. « 42 AO travaux en Hauts-de-Seine. Mise à jour 18/03/2026. Rendez-vous découverte. »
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
  const full = `${withMaj} Rendez-vous découverte gratuit.`;
  if (full.length <= AO_LISTE_DESC_MAX) return full;
  const shorter = maj
    ? `${base} MAJ ${maj}. Rendez-vous découverte.`
    : `${base} Rendez-vous découverte gratuit.`;
  if (shorter.length <= AO_LISTE_DESC_MAX) return shorter;
  return truncateAtWord(shorter, AO_LISTE_DESC_MAX - 1).replace(/[.]*$/, '') + '.';
}
