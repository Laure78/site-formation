import { NextResponse, type NextRequest } from 'next/server';
import {
  MES_OUTILS_IA_PRIVACY_HEADERS,
  isMesOutilsIaPath,
} from '@/lib/mes-outils-ia/paths';
import { requestHeadersWithPathname } from '@/lib/middleware/pathname-header';

function applyPrivacyHeaders(response: NextResponse): NextResponse {
  for (const [key, value] of Object.entries(MES_OUTILS_IA_PRIVACY_HEADERS)) {
    response.headers.set(key, value);
  }
  return response;
}

/**
 * Page partageable `/mes-outils-ia-btp` : accessible sans compte,
 * mais non indexée (noindex, nofollow, no-store).
 * L’ancien chemin `/mes-outils-ia` reste couvert pendant la redirection 301.
 */
export function applyMesOutilsIaPrivacyHeaders(
  request: NextRequest
): NextResponse | null {
  if (!isMesOutilsIaPath(request.nextUrl.pathname)) return null;

  return applyPrivacyHeaders(
    NextResponse.next({
      request: { headers: requestHeadersWithPathname(request) },
    })
  );
}
