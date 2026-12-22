import { NextRequest, NextResponse } from 'next/server';
import { updateSession } from '@/lib/supabase/middleware';
import { isMiddlewareBypassPath, redirectApexToWww } from '@/lib/middleware/canonical-host';
import { nextWithPathname, withPathnameHeader } from '@/lib/middleware/pathname-header';
import { needsSupabaseSession } from '@/lib/middleware/public-marketing-paths';
import { blockDevApiInProduction, enforceAdminAccess } from '@/lib/middleware/admin-guard';
import { isFormationPathPublished } from '@/lib/formation-catalogue-visibility';
import { LINKS } from '@/lib/internal-links';
import { formationsCatalogueHasNonIndexableQuery } from '@/lib/catalogue-filter-url';
import { isPublicCourseSiteFile } from '@/lib/course-files-public';

const PRIVATE_COURSE_FILE =
  /^\/formations\/.+\.(pdf|docx?|xlsx?|pptx?|odt|ods|txt|md|csv|zip|epub|pages|html)$/i;

export async function middleware(request: NextRequest) {
  const apexRedirect = redirectApexToWww(request);
  if (apexRedirect) return apexRedirect;

  const { pathname } = request.nextUrl;

  // Sitemap / robots : sortie immédiate (évite 5xx / latence middleware sur crawl Google)
  if (pathname === '/sitemap.xml' || pathname === '/robots.txt') {
    return NextResponse.next();
  }

  // Anciennes URL de supports : plus de fichier statique public.
  if (PRIVATE_COURSE_FILE.test(pathname) && !isPublicCourseSiteFile(pathname)) {
    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = `/api/course-files/${pathname.slice('/formations/'.length)}`;
    return NextResponse.rewrite(rewriteUrl);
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
