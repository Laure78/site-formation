import { NextRequest, NextResponse } from 'next/server';
import { updateSession } from '@/lib/supabase/middleware';
import { isMiddlewareBypassPath, redirectApexToWww } from '@/lib/middleware/canonical-host';
import { nextWithPathname, withPathnameHeader } from '@/lib/middleware/pathname-header';
import { needsSupabaseSession } from '@/lib/middleware/public-marketing-paths';
import { blockDevApiInProduction, enforceAdminAccess } from '@/lib/middleware/admin-guard';
import { applyMesOutilsIaPrivacyHeaders } from '@/lib/middleware/mes-outils-ia-guard';
import { MES_OUTILS_IA_LEGACY_PATH, MES_OUTILS_IA_PATH } from '@/lib/mes-outils-ia/paths';
import { isFormationPathPublished } from '@/lib/formation-catalogue-visibility';
import { LINKS } from '@/lib/internal-links';
import { formationsCatalogueHasNonIndexableQuery } from '@/lib/catalogue-filter-url';

export async function middleware(request: NextRequest) {
  const apexRedirect = redirectApexToWww(request);
  if (apexRedirect) return apexRedirect;

  const { pathname } = request.nextUrl;

  // Sitemap / robots : sortie immédiate (évite 5xx / latence middleware sur crawl Google)
  if (pathname === '/sitemap.xml' || pathname === '/robots.txt') {
    return NextResponse.next();
  }

  if (!isFormationPathPublished(pathname)) {
    return NextResponse.redirect(new URL(LINKS.formations, request.url));
  }

  const devBlock = blockDevApiInProduction(request);
  if (devBlock) return devBlock;

  if (pathname.startsWith('/admin') || pathname.startsWith('/api/admin')) {
    const adminGuard = await enforceAdminAccess(request);
    if (adminGuard) return adminGuard;
  }

  if (
    pathname === MES_OUTILS_IA_LEGACY_PATH ||
    pathname.startsWith(`${MES_OUTILS_IA_LEGACY_PATH}/`)
  ) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(MES_OUTILS_IA_LEGACY_PATH, MES_OUTILS_IA_PATH);
    return NextResponse.redirect(url, 308);
  }

  if (pathname === MES_OUTILS_IA_PATH || pathname.startsWith(`${MES_OUTILS_IA_PATH}/`)) {
    const outilsPrivacy = applyMesOutilsIaPrivacyHeaders(request);
    if (outilsPrivacy) return outilsPrivacy;
  }

  if (isMiddlewareBypassPath(pathname)) {
    return nextWithPathname(request);
  }

  if (!needsSupabaseSession(pathname)) {
    // Hub AO : query string → rewrite vers page dynamique (garde l’URL publique).
    // Sans params, /appels-offres reste ISR (pas de searchParams dans page.tsx).
    if (
      (pathname === '/appels-offres' || pathname === '/appels-offres/') &&
      [...request.nextUrl.searchParams.keys()].length > 0
    ) {
      const rewriteUrl = request.nextUrl.clone();
      rewriteUrl.pathname = '/appels-offres/filtre';
      return withPathnameHeader(request, NextResponse.rewrite(rewriteUrl));
    }

    const response = nextWithPathname(request);
    if (
      pathname === '/formations' &&
      formationsCatalogueHasNonIndexableQuery(request.nextUrl.searchParams)
    ) {
      response.headers.set('X-Robots-Tag', 'noindex, follow');
    }
    return response;
  }

  return withPathnameHeader(request, await updateSession(request));
}

export const config = {
  matcher: [
    /*
     * Toutes les routes sauf assets Next.js et fichiers image du dossier public.
     * L'apex → www s'applique avant le bypass Supabase ; /api/ et /_next/ ne passent pas par updateSession.
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff2?|ttf|eot|css|js|map)$).*)',
  ],
};
