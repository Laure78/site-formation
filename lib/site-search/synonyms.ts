import { normalizeSearchText } from '@/lib/site-search/normalize';

export type BtpSynonym = {
  /** Terme ou expression normalisée (tokens séparés par un espace). */
  term: string;
  expansions: readonly string[];
};

/**
 * Correspondances BTP — appliquées sur termes complets / expressions.
 * MOE, MOEX, MOA et AMO restent distincts.
 */
export const BTP_SYNONYMS: readonly BtpSynonym[] = [
  { term: 'ia', expansions: ['intelligence artificielle'] },
  { term: 'intelligence artificielle', expansions: ['ia'] },
  { term: 'ao', expansions: ['appels d offres', 'appel d offres'] },
  { term: 'appels d offres', expansions: ['ao'] },
  { term: 'appel d offres', expansions: ['ao'] },
  { term: 'dce', expansions: ['dossier de consultation des entreprises'] },
  {
    term: 'dossier de consultation des entreprises',
    expansions: ['dce'],
  },
  {
    term: 'cctp',
    expansions: ['cahier des clauses techniques particulieres'],
  },
  {
    term: 'cahier des clauses techniques particulieres',
    expansions: ['cctp'],
  },
  {
    term: 'ccap',
    expansions: ['cahier des clauses administratives particulieres'],
  },
  {
    term: 'cahier des clauses administratives particulieres',
    expansions: ['ccap'],
  },
  { term: 'moe', expansions: ['maitrise d oeuvre'] },
  { term: 'maitrise d oeuvre', expansions: ['moe'] },
  {
    term: 'moex',
    expansions: ['maitrise d oeuvre d execution'],
  },
  {
    term: 'maitrise d oeuvre d execution',
    expansions: ['moex'],
  },
  { term: 'moa', expansions: ['maitrise d ouvrage'] },
  { term: 'maitrise d ouvrage', expansions: ['moa'] },
  { term: 'amo', expansions: ['assistance a maitrise d ouvrage'] },
  {
    term: 'assistance a maitrise d ouvrage',
    expansions: ['amo'],
  },
  { term: 'doe', expansions: ['dossier des ouvrages executes'] },
  { term: 'dossier des ouvrages executes', expansions: ['doe'] },
  { term: 'cr chantier', expansions: ['compte rendu de chantier', 'compte rendu chantier'] },
  { term: 'compte rendu chantier', expansions: ['cr chantier'] },
  { term: 'compte rendu de chantier', expansions: ['cr chantier'] },
  {
    term: 'ppsps',
    expansions: ['plan particulier de securite et de protection de la sante'],
  },
  {
    term: 'plan particulier de securite et de protection de la sante',
    expansions: ['ppsps'],
  },
] as const;

/** Acronymes courts : pas de tolérance floue indiscriminée. */
export const BTP_SHORT_ACRONYMS = new Set([
  'ia',
  'ao',
  'dce',
  'cctp',
  'ccap',
  'moe',
  'moex',
  'moa',
  'amo',
  'doe',
  'ppsps',
  'opf',
]);

const SORTED_SYNONYMS = [...BTP_SYNONYMS].sort(
  (a, b) => b.term.length - a.term.length,
);

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasWholeTerm(normalizedQuery: string, term: string): boolean {
  const pattern = new RegExp(`(?:^|\\s)${escapeRegExp(term)}(?:\\s|$)`);
  return pattern.test(normalizedQuery);
}

/** Étend la requête avec les expansions BTP, sans fusionner les acronymes distincts. */
export function expandBtpQuery(query: string): string {
  const normalized = normalizeSearchText(query);
  if (!normalized) return '';

  const extras = new Set<string>();
  for (const entry of SORTED_SYNONYMS) {
    if (!hasWholeTerm(normalized, entry.term)) continue;
    // MOE ne doit pas absorber MOEX / AMO / MOA déjà présents comme termes distincts.
    if (entry.term === 'moe') {
      if (
        hasWholeTerm(normalized, 'moex') ||
        hasWholeTerm(normalized, 'moa') ||
        hasWholeTerm(normalized, 'amo')
      ) {
        continue;
      }
    }
    if (entry.term === 'maitrise d oeuvre') {
      if (
        hasWholeTerm(normalized, 'maitrise d oeuvre d execution') ||
        hasWholeTerm(normalized, 'maitrise d ouvrage') ||
        hasWholeTerm(normalized, 'assistance a maitrise d ouvrage')
      ) {
        continue;
      }
    }
    for (const expansion of entry.expansions) extras.add(expansion);
  }

  if (extras.size === 0) return normalized;
  return `${normalized} ${[...extras].join(' ')}`.replace(/\s+/g, ' ').trim();
}

export function queryHasOnlyShortAcronyms(query: string): boolean {
  const tokens = normalizeSearchText(query).split(' ').filter(Boolean);
  return tokens.length > 0 && tokens.every((token) => BTP_SHORT_ACRONYMS.has(token) || token.length <= 3);
}

export function reformulationSuggestions(query: string): string[] {
  const normalized = normalizeSearchText(query);
  const suggestions: string[] = [];
  for (const entry of SORTED_SYNONYMS) {
    if (hasWholeTerm(normalized, entry.term)) {
      suggestions.push(...entry.expansions);
    }
  }
  return [...new Set(suggestions)].slice(0, 4);
}
