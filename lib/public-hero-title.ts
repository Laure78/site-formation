/**
 * Titre hero éditorial — modèle `/cas-clients` :
 * « Des besoins métier réels. Des applications IA concrètes. »
 * Deux phrases, point final, seconde phrase en accent bleu.
 */

export type PublicHeroTitleParts = {
  before: string;
  accent: string;
  after: string;
};

/** Découpe un H1 : accent explicite, sinon la dernière phrase après « . ». */
export function splitPublicHeroTitle(
  title: string,
  accent?: string,
): PublicHeroTitleParts {
  const full = title.trim();
  if (accent) {
    const idx = full.indexOf(accent);
    if (idx >= 0) {
      return {
        before: full.slice(0, idx),
        accent,
        after: full.slice(idx + accent.length),
      };
    }
  }

  const sep = full.lastIndexOf('. ');
  if (sep === -1) {
    return { before: full, accent: '', after: '' };
  }

  const second = full.slice(sep + 2).trim();
  if (!second) {
    return { before: full, accent: '', after: '' };
  }

  return {
    before: full.slice(0, sep + 2),
    accent: second,
    after: '',
  };
}
