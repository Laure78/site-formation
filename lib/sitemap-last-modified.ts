import { execSync } from 'node:child_process';
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { getAllArticles, type BlogArticle } from '@/lib/blog';

const ROOT = process.cwd();
const gitCache = new Map<string, Date>();
const mtimeCache = new Map<string, Date>();

/** Repli stable si git et mtime indisponibles — évite la date de build (`new Date()`). */
export const SITEMAP_CONTENT_FALLBACK = new Date('2026-04-01');

let generatedDates: Record<string, string> | null = null;

function loadGeneratedDates(): Record<string, string> {
  if (generatedDates) return generatedDates;
  try {
    const raw = readFileSync(path.join(ROOT, 'lib/sitemap-dates.generated.json'), 'utf8');
    generatedDates = JSON.parse(raw) as Record<string, string>;
  } catch {
    generatedDates = {};
  }
  return generatedDates;
}

function normRoutePath(routePath: string): string {
  if (!routePath || routePath === '/') return '/';
  return routePath.startsWith('/') ? routePath.replace(/\/$/, '') || '/' : `/${routePath}`.replace(/\/$/, '');
}

/** mtime filesystem d’un fichier source (utile en prod sans historique git). */
export function getFileMtimeLastModified(relativePath: string): Date | null {
  const key = relativePath.replace(/\\/g, '/');
  if (mtimeCache.has(key)) return mtimeCache.get(key)!;

  const abs = path.join(ROOT, key);
  if (!existsSync(abs)) return null;

  try {
    const d = statSync(abs).mtime;
    mtimeCache.set(key, d);
    return d;
  } catch {
    return null;
  }
}

/** Dernière modification git d'un fichier source (cache en mémoire). */
export function getGitContentLastModified(relativePath: string): Date | null {
  const key = relativePath.replace(/\\/g, '/');
  if (gitCache.has(key)) return gitCache.get(key)!;

  const abs = path.join(ROOT, key);
  if (!existsSync(abs)) return null;

  try {
    const iso = execSync(`git log -1 --format=%cI -- ${JSON.stringify(key)}`, {
      encoding: 'utf8',
      stdio: ['pipe', 'pipe', 'ignore'],
      cwd: ROOT,
    }).trim();
    if (!iso) return null;
    const d = new Date(iso);
    gitCache.set(key, d);
    return d;
  } catch {
    return null;
  }
}

/**
 * Date de contenu d’un fichier source :
 * 1) carte générée au build (git) · 2) git runtime · 3) mtime · 4) null
 * Jamais `new Date()` (date de build).
 */
export function getSourceContentLastModified(relativePath: string): Date | null {
  const key = relativePath.replace(/\\/g, '/');
  const generated = loadGeneratedDates()[key];
  if (generated) {
    const d = new Date(generated);
    if (!Number.isNaN(d.getTime())) return d;
  }
  return getGitContentLastModified(key) ?? getFileMtimeLastModified(key);
}

function maxDate(...dates: (Date | null | undefined)[]): Date {
  const valid = dates.filter((d): d is Date => d instanceof Date && !Number.isNaN(d.getTime()));
  if (!valid.length) return SITEMAP_CONTENT_FALLBACK;
  return new Date(Math.max(...valid.map((d) => d.getTime())));
}

function fromGitFiles(...relativePaths: string[]): Date {
  return maxDate(...relativePaths.map(getSourceContentLastModified));
}

let latestBlogContentDate: Date | null = null;

/** Dernière date de contenu blog (dateModified si présent, sinon date de publication). */
export function getLatestBlogContentDate(): Date {
  if (latestBlogContentDate) return latestBlogContentDate;
  let max = 0;
  for (const article of getAllArticles()) {
    const t = getBlogArticleLastModified(article).getTime();
    if (!Number.isNaN(t) && t > max) max = t;
  }
  latestBlogContentDate = max > 0 ? new Date(max) : SITEMAP_CONTENT_FALLBACK;
  return latestBlogContentDate;
}

function generatedArticleSourcePath(slug: string): string | null {
  const rel = `content/generated/article-${slug}.json`;
  return existsSync(path.join(ROOT, rel)) ? rel : null;
}

export function getBlogArticleLastModified(article: BlogArticle): Date {
  const fromMeta = new Date(article.dateModified ?? article.date);
  const gen = generatedArticleSourcePath(article.slug);
  if (!gen) return fromMeta;
  return maxDate(fromMeta, getSourceContentLastModified(gen));
}

const ROUTE_SOURCE_FILES: Record<string, readonly string[]> = {
  '/': ['app/page.tsx', 'lib/profils-ia-btp.ts', 'components/profils/ProfileSelector.tsx'],
  '/formations': ['app/formations/page.tsx', 'src/data/formations.ts'],
  '/parcours-metiers': ['app/parcours-metiers/page.tsx', 'lib/parcours-metiers-orientation.ts'],
  '/a-propos': ['app/a-propos/page.tsx'],
  '/avis-clients': ['app/avis-clients/page.tsx', 'data/googleReviews.ts'],
  '/contact': ['app/contact/page.tsx'],
  '/financement-formation': [
    'app/financement-formation/page.tsx',
    'lib/financement-formation-page-config.ts',
    'lib/site-config.ts',
    'components/financement/formation/FinancementFormationPageView.tsx',
    'lib/photos.ts',
    'components/financement/formation/FinancementBaremesSections.tsx',
    'components/financement/formation/OpcoFranceCompetencesEmbed.tsx',
    'lib/financement-formation-baremes.ts',
  ],
  '/retours-formations': [
    'app/retours-formations/page.tsx',
    'lib/retours-formations.ts',
    'components/retours-formations/RetoursFormationsHubPageContent.tsx',
    'lib/retours-formations-schema.ts',
  ],
  '/retours-formations/estp-edubim-2026': [
    'app/retours-formations/[slug]/page.tsx',
    'lib/retours-formations.ts',
    'lib/retours-formations-edubim-content.ts',
    'components/retours-formations/RetoursFormationsEstpLandingPage.tsx',
    'lib/retours-formations-schema.ts',
  ],
  '/financement-constructys-formation-ia-btp': ['app/financement-constructys-formation-ia-btp/page.tsx'],
  '/llms.txt': ['public/llms.txt', 'lib/llms-txt-content.ts', 'lib/references.ts'],
  '/claude-ai-btp': ['app/claude-ai-btp/page.tsx'],
  '/formation-ia-btp': ['app/formation-ia-btp/page.tsx', 'lib/formation-ia-btp-pillar-faq.ts'],
  '/barometre-ia-btp-ile-de-france': [
    'app/barometre-ia-btp-ile-de-france/page.tsx',
    'data/barometre-2026.json',
    'lib/barometre-2026-faq.ts',
  ],
  '/formation-chatgpt-btp': ['app/formation-chatgpt-btp/page.tsx', 'lib/formation-chatgpt-btp-landing.ts'],
  '/formation-ia-conducteur-de-travaux': [
    'app/formation-ia-conducteur-de-travaux/page.tsx',
    'lib/formation-ia-conducteur-de-travaux-b1-content.ts',
    'lib/formation-ia-conducteur-de-travaux-landing.ts',
    'lib/profils-ia-btp.ts',
  ],
  '/formation-ia-rh-responsable-formation-btp': [
    'app/formation-ia-rh-responsable-formation-btp/page.tsx',
    'lib/formation-ia-rh-responsable-formation-btp-config.ts',
    'lib/profils-ia-btp.ts',
  ],
  '/formation-ia-conducteur-de-travaux-btp': [
    'app/formation-ia-conducteur-de-travaux-btp/page.tsx',
    'lib/formation-ia-conducteur-de-travaux-btp-landing.ts',
  ],
  '/formations/ia-appels-offre-btp': [
    'app/formations/ia-appels-offre-btp/page.tsx',
    'lib/formation-ia-appels-offres-btp-landing.ts',
    'src/data/formations.ts',
  ],
  '/formations/maitriser-claude-ai-btp': ['app/formations/maitriser-claude-ai-btp/page.tsx', 'lib/formations/maitriser-claude-ai-btp-landing.ts'],
  '/formation-ia-btp-paris': [
    'app/formation-ia-btp-paris/page.tsx',
    'lib/formation-ia-btp-paris-landing.ts',
    'lib/departement-pages/paris-75.ts',
  ],
  '/outils/cas-usage-ia-btp': ['app/outils/cas-usage-ia-btp/page.tsx'],
  '/outils-ia-btp': ['app/outils-ia-btp/page.tsx'],
  '/formation-ia-btp-ile-de-france': [
    'app/formation-ia-btp-ile-de-france/page.tsx',
    'lib/departement-pages/index.ts',
    'lib/geo-landing-config.ts',
    'components/formation-geo/GeoFormationLandingPage.tsx',
  ],
  '/formation-ia-btp-nantes': [
    'app/formation-ia-btp-nantes/page.tsx',
    'lib/geo-landing-config.ts',
    'lib/metro-formation-pages-config.ts',
    'components/formation-geo/GeoFormationLandingPage.tsx',
  ],
  '/formation-ia-btp-rennes': [
    'app/formation-ia-btp-rennes/page.tsx',
    'lib/geo-landing-config.ts',
    'lib/metro-formation-pages-config.ts',
    'components/formation-geo/GeoFormationLandingPage.tsx',
  ],
  '/formation-ia-btp-bordeaux': [
    'app/formation-ia-btp-bordeaux/page.tsx',
    'lib/geo-landing-config.ts',
    'lib/metro-formation-pages-config.ts',
    'components/formation-geo/GeoFormationLandingPage.tsx',
  ],
  '/formation-ia-btp-lyon': [
    'app/formation-ia-btp-lyon/page.tsx',
    'lib/geo-landing-config.ts',
    'lib/metro-formation-pages-config.ts',
    'components/formation-geo/GeoFormationLandingPage.tsx',
  ],
  '/formation-ia-paris': ['app/formation-ia-paris/page.tsx'],
  '/formation-ia-btp-seine-et-marne-77': [
    'app/formation-ia-btp-seine-et-marne-77/page.tsx',
    'lib/departement-pages/seine-et-marne-77.ts',
  ],
  '/formation-ia-btp-yvelines-78': [
    'app/formation-ia-btp-yvelines-78/page.tsx',
    'lib/departement-pages/yvelines-78.ts',
  ],
  '/formation-ia-btp-essonne-91': [
    'app/formation-ia-btp-essonne-91/page.tsx',
    'lib/departement-pages/essonne-91.ts',
  ],
  '/formation-ia-btp-hauts-de-seine-92': [
    'app/formation-ia-btp-hauts-de-seine-92/page.tsx',
    'lib/departement-pages/hauts-de-seine-92.ts',
  ],
  '/formation-ia-btp-seine-saint-denis-93': [
    'app/formation-ia-btp-seine-saint-denis-93/page.tsx',
    'lib/departement-pages/seine-saint-denis-93.ts',
  ],
  '/formation-ia-btp-val-de-marne-94': [
    'app/formation-ia-btp-val-de-marne-94/page.tsx',
    'lib/departement-pages/val-de-marne-94.ts',
  ],
  '/formation-ia-btp-val-doise-95': [
    'app/formation-ia-btp-val-doise-95/page.tsx',
    'lib/departement-pages/val-doise-95.ts',
  ],
  '/formations/ia-btp-morangis': ['app/formations/ia-btp-morangis/page.tsx', 'lib/formation-cities.ts'],
  '/formations/ia-btp-longjumeau': ['app/formations/ia-btp-longjumeau/page.tsx', 'lib/formation-cities.ts'],
  '/formation-ia-metreur-economiste-construction': [
    'app/formation-ia-metreur-economiste-construction/page.tsx',
    'lib/formation-ia-metreur-economiste-construction-landing.ts',
  ],
  '/formation-ia-bureau-etudes-btp': [
    'app/formation-ia-bureau-etudes-btp/page.tsx',
    'lib/formation-ia-bureau-etudes-btp-landing.ts',
  ],
  '/formation-ia-chef-chantier-tp': [
    'app/formation-ia-chef-chantier-tp/page.tsx',
    'lib/formation-ia-chef-chantier-tp-landing.ts',
  ],
  '/formation-ia-geometre-tp': [
    'app/formation-ia-geometre-tp/page.tsx',
    'lib/formation-ia-metier-eight-rich.ts',
  ],
  '/formation-ia-qse-prevention-btp': [
    'app/formation-ia-qse-prevention-btp/page.tsx',
    'lib/formation-ia-qse-prevention-btp-landing.ts',
  ],
  '/formation-ia-achats-approvisionnement-btp': [
    'app/formation-ia-achats-approvisionnement-btp/page.tsx',
    'lib/formation-ia-achats-approvisionnement-btp-landing.ts',
  ],
  '/formation-ia-genie-climatique-btp': [
    'app/formation-ia-genie-climatique-btp/page.tsx',
    'lib/formation-ia-genie-climatique-btp-landing.ts',
  ],
  '/formation-ia-metallerie-serrurerie-btp': [
    'app/formation-ia-metallerie-serrurerie-btp/page.tsx',
    'lib/formation-ia-metallerie-serrurerie-btp-landing.ts',
  ],
  '/formation-ia-isolation-btp': [
    'app/formation-ia-isolation-btp/page.tsx',
    'lib/formation-ia-isolation-btp-landing.ts',
  ],
  '/formation-ia-menuisier-btp': [
    'app/formation-ia-menuisier-btp/page.tsx',
    'lib/formation-ia-menuisier-btp-landing.ts',
  ],
  '/formation-ia-carreleur-btp': [
    'app/formation-ia-carreleur-btp/page.tsx',
    'lib/formation-ia-metier-eight-rich.ts',
  ],
  '/formation-ia-plaquiste-btp': [
    'app/formation-ia-plaquiste-btp/page.tsx',
    'lib/formation-ia-metier-eight-rich.ts',
  ],
  '/formation-ia-dirigeant-btp': ['app/formation-ia-dirigeant-btp/page.tsx'],
  '/formation-ia-assistante-administrative-btp': [
    'app/formation-ia-assistante-administrative-btp/page.tsx',
  ],
  '/formation-ia-assistante-travaux': ['app/formation-ia-assistante-travaux/page.tsx'],
  '/cas-clients': [
    'app/cas-clients/page.tsx',
    'components/cas-clients/CasClientsHubContent.tsx',
    'components/cas-clients/CasClientsFilterGrid.tsx',
    'components/cas-clients/CasClientHubCard.tsx',
    'lib/cas-clients.ts',
    'lib/cas-clients-hub-presentation.ts',
    'lib/etudes-de-cas-hub.ts',
  ],
  '/etudes-de-cas/ffb-csfe': ['app/etudes-de-cas/ffb-csfe/page.tsx'],
  '/etudes-de-cas/compte-rendu-vocal-chantier-btp': [
    'app/etudes-de-cas/compte-rendu-vocal-chantier-btp/page.tsx',
  ],
  '/formations/ia-etudes-prix-chiffrage-btp': [
    'app/formations/ia-etudes-prix-chiffrage-btp/page.tsx',
    'lib/formation-ia-etudes-prix-chiffrage-btp-content.ts',
  ],
  '/expert-ia-btp': ['app/expert-ia-btp/page.tsx'],
  '/formateur-ia-btp': ['app/formateur-ia-btp/page.tsx'],
  '/prendre-rdv': ['app/prendre-rdv/page.tsx'],
  '/diagnostic-ia-btp': ['app/diagnostic-ia-btp/page.tsx'],
  '/checklist-ia-btp': ['app/checklist-ia-btp/page.tsx'],
  '/skills-claude-btp': [
    'app/skills-claude-btp/page.tsx',
    'lib/skills-claude-btp-content.ts',
    'public/skills',
    'public/images/ressources/miniatures/miniature-skills-claude-btp.jpg',
  ],
  '/formation-ia-intra-entreprise-btp': [
    'app/formation-ia-intra-entreprise-btp/page.tsx',
    'content/blog/formation-ia-intra-entreprise-btp.mdx',
  ],
  '/ressources/creer-skill-chatgpt-claude-btp': [
    'app/ressources/creer-skill-chatgpt-claude-btp/page.tsx',
    'content/blog/creer-skill-chatgpt-claude-btp.mdx',
    'public/ressources/pdf/carrousel-creer-skill-chatgpt-claude-btp.pdf',
  ],
  '/skills-chatgpt-btp': [
    'app/skills-chatgpt-btp/page.tsx',
    'lib/skills-chatgpt-btp-content.ts',
    'public/skills/chatgpt',
    'public/ressources/pdf/tutoriel-skills-chatgpt-btp-laure-olivie.pdf',
    'public/images/tutoriel-skills-chatgpt-btp-laure-olivie.webp',
  ],
  '/communaute-formateurs': ['app/communaute-formateurs/page.tsx'],
  '/formateurs': [
    'app/formateurs/page.tsx',
    'lib/formateurs/catalogue-formateurs-profiles.ts',
    'lib/formateurs/confirmed-profiles.ts',
  ],
  '/formation-ia-travaux-publics': ['app/formation-ia-travaux-publics/page.tsx'],
  '/ressources': ['app/ressources/page.tsx', 'lib/tutos/index.ts'],
  '/ressources/tutos': ['app/ressources/tutos/page.tsx', 'lib/tutos/index.ts'],
  '/ressources/ia-btp': ['app/ressources/ia-btp/page.tsx'],
  '/ressources/ia-btp/10-cas-usage-concrets': ['app/ressources/ia-btp/10-cas-usage-concrets/page.tsx'],
  '/ressources/guide-conducteur-de-travaux': ['app/ressources/guide-conducteur-de-travaux/page.tsx'],
  '/prompts-ia-conducteur-travaux': [
    'app/prompts-ia-conducteur-travaux/page.tsx',
    'lib/prompts-ia-conducteur-travaux-content.ts',
  ],
  '/ressources/guide-maitrise-oeuvre-ia': ['app/ressources/guide-maitrise-oeuvre-ia/page.tsx'],
  '/ressources/guide-assistants-travaux-ofc': ['app/ressources/guide-assistants-travaux-ofc/page.tsx'],
  '/ressources/bibliotheque-prompts-btp-par-metier': [
    'app/ressources/bibliotheque-prompts-btp-par-metier/page.tsx',
  ],
  '/ressources/guide-claude-btp-ofc': ['app/ressources/guide-claude-btp-ofc/page.tsx'],
  '/ressources/guide-claude-btp': [
    'app/ressources/guide-claude-btp/page.tsx',
    'public/guides/guide-claude-btp-conducteur-de-travaux.pdf',
  ],
  '/ressources/guide-chatgpt-btp': [
    'app/ressources/guide-chatgpt-btp/page.tsx',
    'public/guides/guide-chatgpt-btp-conducteur-de-travaux.pdf',
  ],
  '/ressources/guide-ia-btp': [
    'app/ressources/guide-ia-btp/page.tsx',
    'lib/guide-ia-btp.ts',
    'public/guides/guide-ia-btp-laure-olivie.pdf',
  ],
  '/guides/guide-claude-btp-conducteur-de-travaux.pdf': [
    'public/guides/guide-claude-btp-conducteur-de-travaux.pdf',
  ],
  '/guides/guide-chatgpt-btp-conducteur-de-travaux.pdf': [
    'public/guides/guide-chatgpt-btp-conducteur-de-travaux.pdf',
  ],
  '/guides/guide-ia-btp-laure-olivie.pdf': [
    'public/guides/guide-ia-btp-laure-olivie.pdf',
  ],
  '/ressources/charte-ia-btp': [
    'app/ressources/charte-ia-btp/page.tsx',
    'public/ressources/pdf/charte-ia-pme-batiment.pdf',
  ],
  '/ressources/guide-dirigeant-btp-ofc': ['app/ressources/guide-dirigeant-btp-ofc/page.tsx'],
  '/ressources/guide-chef-de-chantier-ofc': [
    'app/ressources/guide-chef-de-chantier-ofc/page.tsx',
    'public/ressources/pdf/guide-chef-de-chantier-ofc.pdf',
  ],
  '/ressources/guide-rh-btp-ia-ofc': ['app/ressources/guide-rh-btp-ia-ofc/page.tsx'],
  '/ressources/guide-charge-affaires-ofc': [
    'app/ressources/guide-charge-affaires-ofc/page.tsx',
    'public/ressources/pdf/guide-charge-affaires-ofc.pdf',
  ],
  '/ressources/guide-repondre-ao-btp-ofc-2026': [
    'app/ressources/guide-repondre-ao-btp-ofc-2026/page.tsx',
    'lib/data/guide-repondre-ao-btp-ofc-2026.ts',
    'public/ressources/pdf/guide-repondre-ao-btp-ofc-2026.pdf',
    'public/images/ressources/guide-ao/guide-ao-claude-01-nouveau-projet.webp',
    'public/images/ressources/guide-ao/guide-ao-claude-02-instructions-projet.webp',
    'public/images/ressources/guide-ao/guide-ao-claude-03-pieces-dce.webp',
    'public/images/ressources/guide-ao/guide-ao-claude-04-reponse-prompt-1-sourcee.webp',
    'public/images/ressources/guide-ao/guide-ao-chatgpt-01-nouveau-projet.webp',
    'public/images/ressources/guide-ao/guide-ao-chatgpt-02-instructions-projet.webp',
    'public/images/ressources/guide-ao/guide-ao-chatgpt-03-sources-dce.webp',
    'public/images/ressources/guide-ao/guide-ao-chatgpt-04-reponse-prompt-2-dpgf-cctp.webp',
  ],
  '/ressources/tuto-skill-pic': [
    'app/ressources/tuto-skill-pic/page.tsx',
    'lib/tuto-skill-pic-content.ts',
  ],
  '/ia-devis-batiment': ['app/ia-devis-batiment/page.tsx'],
  '/ia-analyse-dce-btp': ['app/ia-analyse-dce-btp/page.tsx'],
  '/ia-redaction-cctp': ['app/ia-redaction-cctp/page.tsx'],
  '/ia-analyse-offres-moe': ['app/ia-analyse-offres-moe/page.tsx'],
  '/ia-dpgf-quantitatifs': ['app/ia-dpgf-quantitatifs/page.tsx'],
  '/blog/ia-donnees-chantier-rgpd': ['content/blog/ia-donnees-chantier-rgpd.mdx'],
  '/blog/ia-fiabilite-btp-verifier-chatgpt-claude': [
    'content/blog/ia-fiabilite-btp-verifier-chatgpt-claude.mdx',
  ],
  '/blog/ia-memoire-technique-devis': ['content/blog/ia-memoire-technique-devis.mdx'],
  '/blog/financer-formation-ia-constructys': [
    'content/blog/financer-formation-ia-constructys.mdx',
  ],
  '/blog/constructys-2027-plafonds-reste-a-charge': [
    'content/blog/constructys-2027-plafonds-reste-a-charge.mdx',
  ],
  '/blog/ia-cctp-plans-execution': ['content/blog/ia-cctp-plans-execution.mdx'],
  '/blog/ia-comparer-devis-offres': ['content/blog/ia-comparer-devis-offres.mdx'],
  '/blog/ia-courriers-mails-chantier': ['content/blog/ia-courriers-mails-chantier.mdx'],
  '/blog/ia-dtu-reglementation': ['content/blog/ia-dtu-reglementation.mdx'],
  '/blog/ia-excel-btp': ['content/blog/ia-excel-btp.mdx'],
  '/blog/ia-relances-devis-factures-btp': ['content/blog/ia-relances-devis-factures-btp.mdx'],
  '/blog/ia-recherche-boite-mail': ['content/blog/ia-recherche-boite-mail.mdx'],
  '/blog/formation-ia-inter-intra-btp': ['content/blog/formation-ia-inter-intra-btp.mdx'],
  '/blog/ia-btp-par-ou-commencer': ['content/blog/ia-btp-par-ou-commencer.mdx'],
  '/blog/ia-batiment-dirigeants-equipes': ['content/blog/ia-batiment-dirigeants-equipes.mdx'],
  '/simulateur-cout-formation-ia-btp': [
    'app/simulateur-cout-formation-ia-btp/page.tsx',
    'lib/simulateur-cout/copy.ts',
    'lib/simulateur-cout/catalogue.ts',
  ],
  '/simulateur-roi-formation-ia-btp': [
    'app/simulateur-roi-formation-ia-btp/page.tsx',
    'lib/simulateur-roi/copy.ts',
  ],
  '/blog/ia-tableau-de-bord-echeances-btp': [
    'content/blog/ia-tableau-de-bord-echeances-btp.mdx',
  ],
  '/blog/ia-rapport-intervention-doe': ['content/blog/ia-rapport-intervention-doe.mdx'],
  '/blog/ia-memoire-technique-appel-offres-guide-2026': [
    'content/blog/ia-memoire-technique-appel-offres-guide-2026.mdx',
  ],
  '/blog/rapport-journalier-chantier-photos-ia': [
    'content/blog/rapport-journalier-chantier-photos-ia.mdx',
  ],
  '/blog/ia-travaux-modificatifs-acquereurs': [
    'content/blog/ia-travaux-modificatifs-acquereurs.mdx',
  ],
  '/ia-compte-rendu-chantier': ['app/ia-compte-rendu-chantier/page.tsx'],
  '/formation-ia-marche-public-travaux': [
    'app/formation-ia-marche-public-travaux/page.tsx',
    'lib/formation-ia-marche-public-config.ts',
  ],
  '/formation-ia-marche-public-etancheite': [
    'app/formation-ia-marche-public-etancheite/page.tsx',
    'lib/formation-ia-marche-public-config.ts',
  ],
  '/formations/ia-batiment-travaux-publics': [
    'app/formations/ia-batiment-travaux-publics/page.tsx',
    'src/data/formations.ts',
  ],
  '/formations/ia-conduite-travaux-suivi-chantier': [
    'app/formations/ia-conduite-travaux-suivi-chantier/page.tsx',
    'lib/formations-catalogue-display.ts',
  ],
  '/formations/agents-ia-autonomes-btp': [
    'app/formations/agents-ia-autonomes-btp/page.tsx',
    'data/formations.ts',
    'lib/catalogue-formation-page-content.ts',
  ],
  '/formations/automatiser-ses-taches-ia-btp': [
    'app/formations/automatiser-ses-taches-ia-btp/page.tsx',
    'data/formations.ts',
    'lib/catalogue-formation-page-content.ts',
    'lib/formation-automatiser-ses-taches-ia-btp-content.ts',
  ],
  '/mentions-legales': ['app/mentions-legales/page.tsx'],
  '/politique-confidentialite': ['app/politique-confidentialite/page.tsx'],
  '/conditions-utilisation-plugin': ['app/conditions-utilisation-plugin/page.tsx'],
  '/cgv': ['app/cgv/page.tsx'],
  '/reglement-interieur': ['app/reglement-interieur/page.tsx'],
  '/livret-accueil-stagiaire': ['app/livret-accueil-stagiaire/page.tsx'],
  '/informations-reglementaires': ['app/informations-reglementaires/page.tsx'],
  '/reclamations': ['app/reclamations/page.tsx'],
  '/annuaire-handicap': ['app/annuaire-handicap/page.tsx'],
  '/install-pwa': ['app/install-pwa/page.tsx'],
  '/bework': ['app/bework/page.tsx', 'lib/bework-photos.ts', 'lib/bework-programmes.ts'],
  '/formations/plateforme': ['app/formations/plateforme/page.tsx', 'lib/external-site-urls.ts'],
};

/**
 * Résout la date de dernière modification réelle d'une route publique.
 * Priorité : date explicite > date article > git sur fichiers source > repli stable.
 */
export function resolveSitemapLastModified(
  routePath: string,
  opts?: {
    explicit?: Date;
    article?: BlogArticle;
    tutoUpdatedAt?: string;
    supabaseUpdatedAt?: string | null;
  }
): Date {
  if (opts?.explicit) return opts.explicit;
  if (opts?.article) return getBlogArticleLastModified(opts.article);
  if (opts?.tutoUpdatedAt) return new Date(opts.tutoUpdatedAt);
  if (opts?.supabaseUpdatedAt) return new Date(opts.supabaseUpdatedAt);

  const p = normRoutePath(routePath);

  if (p === '/blog' || p.startsWith('/blog/page/') || p.startsWith('/blog/categorie/')) {
    return getLatestBlogContentDate();
  }

  const mapped = ROUTE_SOURCE_FILES[p];
  if (mapped) return fromGitFiles(...mapped);

  if (p.startsWith('/formateurs/')) {
    return fromGitFiles(
      'app/formateurs/[slug]/page.tsx',
      'lib/formateurs/catalogue-formateurs-profiles.ts',
      'lib/formateurs/confirmed-profiles.ts',
    );
  }

  if (p.startsWith('/formations/')) {
    const slug = p.slice('/formations/'.length);
    return fromGitFiles(`app/formations/${slug}/page.tsx`, 'src/data/formations.ts');
  }

  if (p.startsWith('/formation-ia-') && !p.startsWith('/formation-ia-btp-')) {
    const segment = p.slice('/formation-ia-'.length);
    const pageCandidates = [
      `app/formation-ia-${segment}/page.tsx`,
      `app/formation-ia-${segment}-btp/page.tsx`,
    ];
    return fromGitFiles(
      ...pageCandidates,
      'lib/formation-ia-metier-btp-config.ts',
      'lib/formation-ia-metier-eight-rich.ts',
      'lib/formation-ia-metier-dynamic-registry.ts',
    );
  }

  if (p.startsWith('/formation-ia-btp-')) {
    return fromGitFiles(`app${p}/page.tsx`, 'lib/formation-ia-btp-departements-config.ts');
  }

  if (p.startsWith('/formation-ia/')) {
    return fromGitFiles('lib/gsc-redirects-2026.ts', 'next.config.ts');
  }

  if (p.startsWith('/ressources/')) {
    const slug = p.slice('/ressources/'.length);
    return fromGitFiles(`app/ressources/${slug}/page.tsx`, 'lib/tutos/index.ts');
  }

  if (p.startsWith('/cours/')) {
    return fromGitFiles('app/cours/[slug]/page.tsx');
  }

  const genericPage = `app${p}/page.tsx`;
  const contentDate = getSourceContentLastModified(genericPage);
  if (contentDate) return contentDate;

  return SITEMAP_CONTENT_FALLBACK;
}
