/**
 * Routes publiques à pousser dans le sitemap — générées depuis les registres
 * (catalogue, métiers, tâches /ia-*, départements), pas une liste marketing figée.
 */
import { formationHref } from '@/data/formations';
import { DEPARTEMENT_PAGE_PATHS } from '@/lib/departement-pages';
import { FORMATION_IA_METIER_DYNAMIC_REGISTRY } from '@/lib/formation-ia-metier-dynamic-registry';
import { GSC_EXCLUDED_SITEMAP_PATHS } from '@/lib/gsc-redirects-2026';
import { getPublishedFormations } from '@/lib/formation-catalogue-visibility';
import { parcoursHref } from '@/lib/catalogue-2027/parcours-href';
import { getFormateurProfileStaticSlugs } from '@/lib/formateurs/get-formateurs';
import { formateurPublicProfilePath } from '@/lib/formateurs/formateur-profile-href';
import { LINKS } from '@/lib/internal-links';
import { METRO_FORMATION_PAGE_PATHS } from '@/lib/service-areas';
import { isParcoursMetiers2027Visible } from '@/lib/parcours-metiers-2027-visibility';
import { getParcoursMetiersPublicsComputed } from '@/lib/parcours-metiers-public';
import { isFormationMetierPath, normSitemapPath } from '@/lib/sitemap-tiers';

function uniqPaths(paths: readonly string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of paths) {
    const p = normSitemapPath(raw);
    if (!p || seen.has(p) || GSC_EXCLUDED_SITEMAP_PATHS.has(p)) continue;
    // Pas de fichiers, pas d’ancres
    if (p.includes('#') || /\.(pdf|txt)$/i.test(p)) continue;
    seen.add(p);
    out.push(p);
  }
  return out;
}

/** Home, catalogue, financement, à propos, blog, contact, partenaires. */
export const SITEMAP_CORE_STATIC_PATHS = [
  LINKS.home,
  ...(isParcoursMetiers2027Visible() ? [LINKS.parcoursMetiers] : []),
  LINKS.formations,
  LINKS.simulateurCoutFormation,
  LINKS.simulateurRoiFormationIaBtp,
  LINKS.datesEtLieux,
  LINKS.financement,
  LINKS.aPropos,
  LINKS.formateurs,
  LINKS.avisClients,
  LINKS.partenaires,
  LINKS.blog,
  LINKS.contact,
  LINKS.nousRejoindre,
] as const;

/**
 * Sessions catalogue (NIV publiés) + landing PME — fiches sous `/formations/…`.
 * Les landings géo (Morangis, Longjumeau, SQY) et la plateforme restent dans le bloc marketing.
 */
export function getSitemapCatalogueFormationPaths(): string[] {
  return uniqPaths([
    ...getPublishedFormations().map((f) => formationHref(f)),
    ...(isParcoursMetiers2027Visible()
      ? getParcoursMetiersPublicsComputed().map((p) => parcoursHref(p.id))
      : []),
    LINKS.formationPmeBtp,
  ]);
}

/**
 * Pages tâches canoniques `/ia-*` (hors redirections GSC, ex. `/ia-conducteur-travaux`).
 * Cluster MOE : CCTP, offres/RAO, DPGF — une URL par intention (.cursorrules).
 */
export function getSitemapIaTaskPaths(): string[] {
  return uniqPaths([
    LINKS.iaDevis,
    LINKS.iaAnalyseDce,
    LINKS.iaMemoireTechnique,
    LINKS.iaCompteRenduChantier,
    LINKS.iaRedactionCctp,
    LINKS.iaAnalyseOffresMoe,
    LINKS.iaDpgfQuantitatifs,
  ]);
}

/** Pages département IDF (`/formation-ia-btp-*`). */
export function getSitemapDepartementPaths(): string[] {
  return uniqPaths([...DEPARTEMENT_PAGE_PATHS]);
}

/**
 * Veille AO indexable : hub, 2 familles, 16 pages départementales IDF, baromètre, sources.
 * Les fiches avis indexables sont ajoutées dynamiquement dans `app/sitemap.ts`.
 */
export function getSitemapAppelsOffresHubPaths(): string[] {
  const idfSlugs = [
    'paris',
    'seine-et-marne',
    'yvelines',
    'essonne',
    'hauts-de-seine',
    'seine-saint-denis',
    'val-de-marne',
    'val-d-oise',
  ] as const;
  return uniqPaths([
    LINKS.appelsOffres,
    LINKS.appelsOffresTravaux,
    LINKS.appelsOffresArchiInge,
    LINKS.appelsOffresSources,
    // Baromètre : ajouté au sitemap après validation des chiffres DECP (aujourd’hui noindex)
    ...idfSlugs.flatMap((slug) => [
      `${LINKS.appelsOffresTravaux}/${slug}`,
      `${LINKS.appelsOffresArchiInge}/${slug}`,
    ]),
  ]);
}


/** Métropoles hors IDF — intra sur demande. */
export function getSitemapMetroFormationPaths(): string[] {
  return uniqPaths([...METRO_FORMATION_PAGE_PATHS]);
}

/** Fiches formateurs `/formateurs/[slug]` (hors Laure → `/a-propos`). */
export function getSitemapFormateurProfilePaths(): string[] {
  return uniqPaths(
    getFormateurProfileStaticSlugs().map((slug) => formateurPublicProfilePath(slug)),
  );
}

/**
 * Landings métier `/formation-ia-*` : constantes LINKS + registre dynamique + pages
 * encore listées ici si l’URL n’a pas de clé LINKS dédiée.
 */
export function getSitemapMetierLandingPaths(): string[] {
  const fromLinks = Object.values(LINKS).filter((path) => isFormationMetierPath(path));
  const fromDynamic = Object.keys(FORMATION_IA_METIER_DYNAMIC_REGISTRY).map(
    (metier) => `/formation-ia-${metier}-btp`,
  );
  return uniqPaths([
    ...fromLinks,
    ...fromDynamic,
    LINKS.formationIaConducteurTravauxLanding,
    LINKS.chatgptArtisans,
    LINKS.formationIaTravauxPublics,
  ]);
}
