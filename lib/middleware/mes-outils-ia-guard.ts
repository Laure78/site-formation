import { createServerClient } from '@supabase/ssr';
import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { NextResponse, type NextRequest } from 'next/server';
import { canAccessOrganisation } from '@/lib/admin-access';
import type { UserRole } from '@/lib/auth';
import {
  MES_OUTILS_IA_LOGIN_HREF,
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

function loginRedirect(request: NextRequest): NextResponse {
  const loginUrl = new URL(MES_OUTILS_IA_LOGIN_HREF, request.url);
  return applyPrivacyHeaders(NextResponse.redirect(loginUrl));
}

async function resolveRole(
  userId: string,
  sessionClient: ReturnType<typeof createServerClient>
): Promise<UserRole> {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (serviceKey && url) {
    try {
      const admin = createSupabaseClient(url, serviceKey, {
        auth: { autoRefreshToken: false, persistSession: false },
      });
      const { data } = await admin.from('profiles').select('role').eq('id', userId).maybeSingle();
      if (data?.role) return data.role as UserRole;
    } catch {
      // fallback session client
    }
  }

  const { data: profile } = await sessionClient
    .from('profiles')
    .select('role')
    .eq('id', userId)
    .maybeSingle();
  return (profile?.role ?? 'apprenant') as UserRole;
}

/**
 * Protège `/mes-outils-ia` : session + compte propriétaire (rôle admin + allowlist).
 * Les formateurs, apprenants et visiteurs sont refusés.
 */
export async function enforceMesOutilsIaOwnerAccess(
  request: NextRequest
): Promise<NextResponse | null> {
  if (!isMesOutilsIaPath(request.nextUrl.pathname)) return null;

  const response = applyPrivacyHeaders(
    NextResponse.next({
      request: { headers: requestHeadersWithPathname(request) },
    })
  );

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) {
    return loginRedirect(request);
  }

  const role = await resolveRole(user.id, supabase);
  if (!canAccessOrganisation({ role }, user.email)) {
    const deniedUrl = request.nextUrl.clone();
    deniedUrl.pathname = role === 'formateur' ? '/admin' : '/espace-apprenant';
    deniedUrl.search = '';
    deniedUrl.searchParams.set('outils', 'denied');
    return applyPrivacyHeaders(NextResponse.redirect(deniedUrl));
  }

  return response;
}
