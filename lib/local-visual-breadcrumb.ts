/**
 * Pages qui rendent déjà un fil d’Ariane visuel.
 * `GlobalBreadcrumbs` doit alors s’abstenir pour éviter le double fil.
 * Le JSON-LD reste émis par la page.
 */
const EXACT_PATHS = new Set([
  '/dates-et-lieux',
  '/avis-clients',
  '/qualiopi',
  '/accessibilite-handicap',
  '/barometre-ia-btp-ile-de-france',
  '/ressources/charte-ia-btp',
  '/blog/claude-ia-maitrise-oeuvre',
  '/blog/fse-2026-2027-formation-ia-btp',
  '/formation-ia-btp-seine-et-marne-77',
  '/formation-ia-btp-yvelines-78',
  '/formation-ia-btp-essonne-91',
  '/formation-ia-btp-hauts-de-seine-92',
  '/formation-ia-btp-seine-saint-denis-93',
  '/formation-ia-btp-val-de-marne-94',
  '/formation-ia-btp-val-doise-95',
]);

export function hasLocalVisualBreadcrumb(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const pathNorm = pathname.replace(/\/$/, '') || '/';
  if (EXACT_PATHS.has(pathNorm)) return true;
  return pathNorm.startsWith('/nous-rejoindre/');
}
