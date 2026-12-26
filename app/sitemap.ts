import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/seo';
import { LINKS } from '@/lib/internal-links';
import { getBlogArticleCanonicalPath } from '@/lib/blog-article-path';
import { getAllArticles, BLOG_CATEGORIES, type BlogCategoryId } from '@/lib/blog';
import { isBlogTemplatedSlug } from '@/lib/blog-templated-articles';
import { BLOG_CATEGORY_PATH_SLUGS } from '@/lib/blog-index-urls';
import { GSC_EXCLUDED_SITEMAP_PATHS } from '@/lib/gsc-redirects-2026';
import { TUTOS } from '@/lib/tutos';
import {
  getSitemapCatalogueFormationPaths,
  getSitemapDepartementPaths,
  getSitemapMetroFormationPaths,
  getSitemapIaTaskPaths,
  getSitemapMetierLandingPaths,
  getSitemapFormateurProfilePaths,
  SITEMAP_CORE_STATIC_PATHS,
  getSitemapAppelsOffresHubPaths,
} from '@/lib/sitemap-public-routes';
import { listAvis } from '@/lib/ao/queries';
import { avisPublicId, aoPathAvis } from '@/lib/ao/routes';
import {
  SITEMAP_FORMATION_CATALOG_PATHS,
  SITEMAP_TIER1_STATIC_PATHS,
} from '@/lib/sitemap-tiers';
import { resolveSitemapLastModified } from '@/lib/sitemap-last-modified';
import { GUIDES } from '@/lib/site-config';

const GUIDE_SITEMAP_CHANGE_FREQUENCY = 'monthly' as const;
const GUIDE_SITEMAP_PRIORITY = 0.7;

function normUrl(u: string): string {
  return u.replace(/\/$/, '');
}

/** Pages conformité Qualiopi (indicateur 1) — indexables ; date = contenu source. */
const COMPLIANCE_SITEMAP_PATHS = [
  LINKS.informationsReglementaires,
  LINKS.livretAccueilStagiaire,
  LINKS.reglementInterieur,
  LINKS.reclamations,
] as const;

function getComplianceSitemapRoutes(baseUrl: string): MetadataRoute.Sitemap {
  return COMPLIANCE_SITEMAP_PATHS.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: resolveSitemapLastModified(path),
  }));
}

/**
 * Pages marketing listées explicitement (hors blocs générés depuis données / registres).
 * À tenir à jour lors de l’ajout de nouvelles landing pages publiques.
 */
function getAdditionalMarketingRoutes(baseUrl: string): MetadataRoute.Sitemap {
  const paths: string[] = [
    // N'inclure QUE des URLs canoniques répondant en 200. Jamais d'URL redirigée (3xx) ni de fichier statique (.txt/.pdf).
    LINKS.partenaires,
    LINKS.financementConstructys,
    LINKS.barometreIaBtpIdf,
    LINKS.formationDeveloppementWebIaSansCoder,
    // /formations/plateforme : noindex (hors sitemap)
    // /etudes-de-cas → 301 /cas-clients (hors sitemap)
    LINKS.etudesCasFfbCsfe,
    LINKS.etudesCasCrVocalChantier,
    LINKS.casClients,
    LINKS.casClientMaitriseOeuvreTce,
    LINKS.casClientMoexLogements,
    LINKS.casClientEtancheite,
    LINKS.casClientAoMonumentHistorique,
    LINKS.casClientMaconnerieEssonne,
    LINKS.casClientAdministratifEssonne,
    LINKS.casClientNiveau1ValDOise,
    LINKS.casClientMenuiserieCpbFfb,
    LINKS.casClientEntreprisesBatimentFfb,
    LINKS.retoursFormations,
    LINKS.retoursFormationsEstpEdubim2026,
    LINKS.formationIaEtudesPrixChiffrageBtp,
    '/outils-ia-btp',
    '/outils/cas-usage-ia-btp',
    '/claude-ai-btp',
    LINKS.prendreRdv,
    '/diagnostic-ia-btp',
    '/checklist-ia-btp',
    LINKS.skillsClaudeBtp,
    LINKS.skillsChatgptBtp,
    // /communaute-formateurs : noindex (hors sitemap)
    '/formation-ia-travaux-publics',
    '/ressources',
    LINKS.formationsLinkedInLearning,
    '/ressources/bibliotheque-skills',
    '/ressources/ia-btp',
    '/ressources/ia-btp/10-cas-usage-concrets',
    '/ressources/guide-conducteur-de-travaux',
    LINKS.promptsIaConducteurTravaux,
    '/ressources/guide-maitrise-oeuvre-ia',
    '/ressources/guide-assistants-travaux-ofc',
    '/ressources/bibliotheque-prompts-btp-par-metier',
    '/ressources/guide-claude-btp-ofc',
    '/ressources/guide-claude-btp',
    '/ressources/guide-chatgpt-btp',
    LINKS.guideIaBtp,
    '/guides/guide-claude-btp-conducteur-de-travaux.pdf',
    '/guides/guide-chatgpt-btp-conducteur-de-travaux.pdf',
    LINKS.pdfGuideIaBtp,
    '/ressources/guide-dirigeant-btp-ofc',
    '/ressources/guide-chef-de-chantier-ofc',
    '/ressources/guide-rh-btp-ia-ofc',
    '/ressources/guide-charge-affaires-ofc',
    '/ressources/guide-repondre-ao-btp-ofc-2026',
    LINKS.tutoSkillPic,
    '/formation-ia-btp-ile-de-france',
    '/formation-ia-paris',
    LINKS.formateurIaBtp,
    LINKS.formations,
    LINKS.formationChatgptBtp,
    LINKS.formationIaConducteurDeTravaux,
    LINKS.formationAO,
    LINKS.formationMaitriserClaudeAiBtp,
    // Pages conformité : voir getComplianceSitemapRoutes
    '/annuaire-handicap',
    LINKS.qualiopi,
    LINKS.indicateursResultats,
    LINKS.accessibiliteHandicap,
    // /install-pwa : noindex (hors sitemap)
    '/ressources/tutos',
    LINKS.blogGuideSkillIaConducteurTravaux,
  ];

  const guidePagePaths = new Set<string>([
    GUIDES.claude.path,
    GUIDES.chatgpt.path,
    LINKS.guideIaBtp,
  ]);

  return paths.map((path) => {
    const entry: MetadataRoute.Sitemap[number] = {
      url: `${baseUrl}${path}`,
      lastModified: resolveSitemapLastModified(path),
    };
    if (path === LINKS.guideIaBtp || path === LINKS.pdfGuideIaBtp) {
      return {
        ...entry,
        lastModified: new Date('2026-12-15T12:00:00.000Z'),
        changeFrequency: GUIDE_SITEMAP_CHANGE_FREQUENCY,
        priority: 0.8,
      };
    }
    if (guidePagePaths.has(path)) {
      return {
        ...entry,
        changeFrequency: GUIDE_SITEMAP_CHANGE_FREQUENCY,
        priority: GUIDE_SITEMAP_PRIORITY,
      };
    }
    return entry;
  });
}

function buildBlogSitemapEntries(baseUrl: string): MetadataRoute.Sitemap {
  const out: MetadataRoute.Sitemap = [];

  out.push({
    url: `${baseUrl}/blog`,
    lastModified: resolveSitemapLastModified('/blog'),
  });

  out.push(
    // Articles publiables (MDX + BLOG_ARTICLES) — date = dateModified ?? date publication
    ...getAllArticles()
      .filter((article) => !article.templated && !isBlogTemplatedSlug(article.slug))
      .map((article) => {
        const path = getBlogArticleCanonicalPath(article);
        return {
          url: `${baseUrl}${path}`,
          lastModified: resolveSitemapLastModified(path, { article }),
        };
      }),
  );

  // Pagination `/blog/page/[n]` : noindex + exclue du sitemap (faible valeur crawl).
  // Pagination `/blog/categorie/*/2…` : exclue (seule la page 1 de catégorie reste).

  for (const id of Object.keys(BLOG_CATEGORIES) as BlogCategoryId[]) {
    const pathSlug = BLOG_CATEGORY_PATH_SLUGS[id];
    out.push({
      url: `${baseUrl}/blog/categorie/${pathSlug}`,
      lastModified: resolveSitemapLastModified(`/blog/categorie/${pathSlug}`),
    });
  }

  return out;
}

function dedupeByUrl(entries: MetadataRoute.Sitemap): MetadataRoute.Sitemap {
  const map = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const e of entries) {
    const key = normUrl(e.url);
    const prev = map.get(key);
    if (!prev) {
      map.set(key, { ...e, url: key });
      continue;
    }
    const lmNew = e.lastModified;
    const lmOld = prev.lastModified;
    if (lmNew && lmOld && lmNew > lmOld) {
      map.set(key, { ...e, url: key });
    }
  }
  return [...map.values()];
}

/** Chemins publics exclus du sitemap (restent indexables via canonical / maillage). */
const SITEMAP_EXCLUDED_LOW_VALUE_PATHS = new Set<string>([
  '/mentions-legales',
  '/politique-confidentialite',
  '/cgv',
]);

/**
 * Préfixes exclus du sitemap : toute URL commençant par l'un de ces préfixes
 * est filtrée (ex. /cours/* — canonical redirigé vers les fiches catalogue).
 */
const SITEMAP_EXCLUDED_PREFIXES = ['/cours/', '/mes-outils-ia-btp', '/mes-outils-ia'] as const;

/** Pages noindex exclues du sitemap. */
const SITEMAP_NOINDEX_PATHS = new Set<string>([
  '/communaute-formateurs',
  '/formations/plateforme',
  '/mes-outils-ia-btp',
  '/mes-outils-ia',
]);

/** Sources 308 (cannibalisation) — ne plus pousser dans le sitemap. */
const SITEMAP_REDIRECTED_CANNIBAL_PATHS = new Set<string>([
  '/formation-ia-btp-paris',
  '/formation-claude-ai-batiment',
  '/formation-claude-ai-travaux-publics',
  '/formation-ia-charpentier-menuisier-btp',
  '/formation-ia-conducteur-de-travaux-btp',
  '/formation-ia-dirigeant-btp',
  '/formations/ia-pme-btp',
  '/prendre-rendez-vous',
  '/formation-ia',
  '/formation-ia/faq',
  '/formation-ia-artisans-btp',
  '/formation-ia/platrerie-cloisons-faux-plafonds',
  '/expert-ia-btp',
  // `/formation-ia-construction` : page 200 distincte (angle secteur construction / EG / MOE / BET) — réintégrée au sitemap via landings métier.
  '/blog/formation-ia-cctp-analyse-dce-btp',
  '/formations/ia-btp-morangis',
  '/formations/ia-btp-longjumeau',
  '/formation-ia-solier-revetements',
  '/formation-ia-conducteur-engins-tp',
  '/formation-ia-entreprise-batiment-paris',
]);

/**
 * Sitemap App Router — `/sitemap.xml` (MetadataRoute.Sitemap).
 * `lastModified` : date de contenu réelle (carte git générée au build, date article,
 * Supabase, tuto, mtime) — jamais `new Date()` / date de build runtime.
 * Pas de `priority` ni `changeFrequency` (Google les ignore).
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = normUrl(SITE_CONFIG.url);

  const tier1Static: MetadataRoute.Sitemap = SITEMAP_TIER1_STATIC_PATHS.map((path) => ({
    url: path === '/' ? baseUrl : `${baseUrl}${path}`,
    lastModified: resolveSitemapLastModified(path),
  }));

  /** Hub formateurs, parcours métiers, intra… (source `SITEMAP_CORE_STATIC_PATHS`, dédupliqué avec tier1). */
  const coreStatic: MetadataRoute.Sitemap = SITEMAP_CORE_STATIC_PATHS.map((path) => ({
    url: path === '/' ? baseUrl : `${baseUrl}${path}`,
    lastModified: resolveSitemapLastModified(path),
  }));

  const formationCatalogPriority: MetadataRoute.Sitemap = SITEMAP_FORMATION_CATALOG_PATHS.map(
    (path) => ({
      url: `${baseUrl}${path}`,
      lastModified: resolveSitemapLastModified(path),
    }),
  );

  const formationCatalog: MetadataRoute.Sitemap = getSitemapCatalogueFormationPaths()
    .filter((path) => !(SITEMAP_FORMATION_CATALOG_PATHS as readonly string[]).includes(path))
    .map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified: resolveSitemapLastModified(path),
    }));

  const iaTaskPages: MetadataRoute.Sitemap = getSitemapIaTaskPaths().map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: resolveSitemapLastModified(path),
  }));

  const deptLandings: MetadataRoute.Sitemap = getSitemapDepartementPaths().map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: resolveSitemapLastModified(path),
  }));

  const metroLandings: MetadataRoute.Sitemap = getSitemapMetroFormationPaths().map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: resolveSitemapLastModified(path),
  }));

  const metierLandings: MetadataRoute.Sitemap = getSitemapMetierLandingPaths().map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: resolveSitemapLastModified(path),
  }));

  const formateurProfiles: MetadataRoute.Sitemap = getSitemapFormateurProfilePaths().map(
    (path) => ({
      url: `${baseUrl}${path}`,
      lastModified: resolveSitemapLastModified(path),
    }),
  );

  const blogEntries = buildBlogSitemapEntries(baseUrl);
  const additional = getAdditionalMarketingRoutes(baseUrl);
  const compliance = getComplianceSitemapRoutes(baseUrl);

  const tutosRessources: MetadataRoute.Sitemap = TUTOS.map((tuto) => ({
    url: `${baseUrl}/ressources/${tuto.slug}`,
    lastModified: resolveSitemapLastModified(`/ressources/${tuto.slug}`, {
      tutoUpdatedAt: tuto.updatedAt,
    }),
  }));

  const appelsOffresHubs: MetadataRoute.Sitemap = getSitemapAppelsOffresHubPaths().map(
    (path) => ({
      url: `${baseUrl}${path}`,
      lastModified: resolveSitemapLastModified(path),
    }),
  );

  let appelsOffresAvis: MetadataRoute.Sitemap = [];
  try {
    const indexables = await listAvis({ indexableOnly: true, limit: 2000 });
    appelsOffresAvis = indexables.map((a) => {
      const path = aoPathAvis(avisPublicId(a));
      return {
        url: `${baseUrl}${path}`,
        lastModified: resolveSitemapLastModified(path, {
          supabaseUpdatedAt: a.maj_le || a.date_publication,
        }),
      };
    });
  } catch {
    appelsOffresAvis = [];
  }

  const merged = dedupeByUrl([
    ...tier1Static,
    ...coreStatic,
    ...formationCatalogPriority,
    ...formationCatalog,
    ...iaTaskPages,
    ...metierLandings,
    ...formateurProfiles,
    ...deptLandings,
    ...metroLandings,
    ...appelsOffresHubs,
    ...appelsOffresAvis,
    ...blogEntries,
    ...additional,
    ...compliance,
    ...tutosRessources,
  ]);

  return merged.filter((e) => {
    const pathOnly = normUrl(e.url.replace(baseUrl, '') || '/');
    if (GSC_EXCLUDED_SITEMAP_PATHS.has(pathOnly)) return false;
    if (SITEMAP_EXCLUDED_LOW_VALUE_PATHS.has(pathOnly)) return false;
    if (SITEMAP_NOINDEX_PATHS.has(pathOnly)) return false;
    if (SITEMAP_REDIRECTED_CANNIBAL_PATHS.has(pathOnly)) return false;
    if (SITEMAP_EXCLUDED_PREFIXES.some((pfx) => pathOnly.startsWith(pfx))) return false;
    // Pagination blog principale : jamais poussée dans le sitemap
    if (/^\/blog\/page\/\d+$/.test(pathOnly)) return false;
    // Pagination catégories blog (page ≥ 2)
    if (/^\/blog\/categorie\/[^/]+\/\d+$/.test(pathOnly)) return false;
    // Fichiers statiques / ancres : jamais dans le sitemap HTML
    if (pathOnly.includes('#')) return false;
    if (/\.(txt|pdf)$/i.test(pathOnly)) {
      if (
        pathOnly === '/guides/guide-claude-btp-conducteur-de-travaux.pdf' ||
        pathOnly === '/guides/guide-chatgpt-btp-conducteur-de-travaux.pdf'
      ) {
        return true;
      }
      return false;
    }
    return true;
  });
}
