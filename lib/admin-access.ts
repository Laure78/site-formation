import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { getProfile, isAccountActive, type Profile, type UserRole } from '@/lib/auth';
import { sanitizeInternalPath } from '@/lib/sanitize-internal-path';

export { sanitizeInternalPath };

/**
 * Fallback liste blanche si ADMIN_ALLOWED_EMAILS est absent.
 * Ne suffit jamais seul : le rôle `admin` en base est toujours exigé (voir canAccessAdmin).
 */
const DEFAULT_ADMIN_LOGIN_EMAILS = [
  'contact@laureolivie.fr',
  'recrutement@laureolivie.fr',
] as const;

/** Emails autorisés à accéder à /admin (liste blanche, défense en profondeur). */
export function parseAllowedAdminEmails(
  envValue: string | undefined = process.env.ADMIN_ALLOWED_EMAILS
): Set<string> {
  const fromEnv = envValue?.trim();
  // Toujours inclure les emails fondatrice en secours (en plus de la liste env).
  const raw = fromEnv
    ? `${fromEnv},${DEFAULT_ADMIN_LOGIN_EMAILS.join(',')}`
    : DEFAULT_ADMIN_LOGIN_EMAILS.join(',');
  return new Set(
    raw
      .split(',')
      .map((e) => e.trim().toLowerCase())
      .filter(Boolean)
  );
}

export function isAllowedAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  // Relit l’env à chaque appel (évite un Set figé au chargement du module / build).
  return parseAllowedAdminEmails().has(email.trim().toLowerCase());
}

/**
 * Accès administration OFC : rôle `admin` en base + e-mail liste blanche + compte actif.
 * Le rôle `formateur` n’ouvre pas /admin (espace dédié /espace-formateurs).
 * Cumul de rôles : uniquement si le compte porte explicitement le rôle `admin`.
 */
export function canAccessAdmin(
  profile: Pick<Profile, 'role' | 'account_status'> | null | undefined,
  email: string | null | undefined
): boolean {
  if (!profile?.role || profile.role !== 'admin') return false;
  if (!isAccountActive(profile.account_status)) return false;
  return isAllowedAdminEmail(email);
}

/** Chemins réservés à l’admin (redirection post-login). */
export function isAdminOnlyPath(pathname: string): boolean {
  return pathname === '/admin' || pathname.startsWith('/admin/') || pathname.startsWith('/api/admin');
}

export function isExtranetFormateursPath(pathname: string): boolean {
  return (
    pathname === '/espace-formateurs' ||
    (pathname.startsWith('/espace-formateurs/') &&
      pathname !== '/espace-formateurs/connexion')
  );
}

export function isEspaceApprenantPath(pathname: string): boolean {
  return (
    pathname === '/espace-apprenant' ||
    pathname.startsWith('/espace-apprenant/') ||
    pathname === '/mon-espace' ||
    pathname.startsWith('/mon-espace/')
  );
}

/** Portail de connexion — fige la destination si `next` est absent ou refusé. */
export type PostAuthPortal = 'apprenant' | 'formateur' | 'admin';

function fallbackForPortal(
  portal: PostAuthPortal | undefined,
  adminOk: boolean,
  extranetOk: boolean
): string | null {
  if (!portal) return null;
  if (portal === 'apprenant') return '/espace-apprenant';
  if (portal === 'formateur') {
    if (extranetOk || adminOk) return '/espace-formateurs';
    return '/espace-formateurs/connexion?error=Accès+extranet+non+autorisé+pour+ce+compte.';
  }
  if (portal === 'admin') {
    if (adminOk) return '/admin';
    if (extranetOk) return '/espace-formateurs';
    return '/espace-apprenant?admin=denied';
  }
  return null;
}

/**
 * Destination après connexion / callback OAuth.
 * N’honore `next` vers /admin que si l’utilisateur a réellement les droits.
 */
export function resolvePostAuthPath(
  nextRaw: string | null | undefined,
  profile: Pick<Profile, 'role'> | null | undefined,
  email: string | null | undefined,
  options?: { hasExtranetTrainer?: boolean; portal?: PostAuthPortal }
): string {
  const safeNext = sanitizeInternalPath(nextRaw);
  const adminOk = canAccessAdmin(profile, email);
  const extranetOk = options?.hasExtranetTrainer === true;
  const portal = options?.portal;

  if (safeNext) {
    const pathname = safeNext.split('?')[0] ?? safeNext;
    if (isAdminOnlyPath(pathname)) {
      if (adminOk) return safeNext;
    } else if (isExtranetFormateursPath(pathname)) {
      if (extranetOk || adminOk) return safeNext;
    } else if (isEspaceApprenantPath(pathname)) {
      return safeNext;
    } else {
      return safeNext;
    }
  }

  const portalFallback = fallbackForPortal(
    portal,
    adminOk,
    extranetOk || profile?.role === 'formateur'
  );
  if (portalFallback) return portalFallback;

  if (extranetOk || profile?.role === 'formateur') return '/espace-formateurs';
  return adminOk ? '/admin' : '/espace-apprenant';
}

export type AdminAccessDeniedReason = 'unauthenticated' | 'forbidden';

export type AdminAccessResult =
  | { ok: true; userId: string; profile: Profile; email: string }
  | { ok: false; reason: AdminAccessDeniedReason };

/**
 * Lit le profil de façon fiable pour les décisions d’accès admin.
 * Préfère le service role (évite faux négatif RLS / .single() silencieux).
 */
export async function getProfileForAccessCheck(userId: string): Promise<Profile | null> {
  if (process.env.SUPABASE_SERVICE_ROLE_KEY) {
    try {
      const admin = createAdminClient();
      const { data, error } = await admin
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();
      if (!error && data) return data as Profile;
    } catch {
      // fallback client session ci-dessous
    }
  }
  return getProfile(userId);
}

/** Vérifie session + droits admin (server components, actions, routes API). */
export async function requireAdminAccess(): Promise<AdminAccessResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) {
    return { ok: false, reason: 'unauthenticated' };
  }

  const profile = await getProfileForAccessCheck(user.id);
  if (!canAccessAdmin(profile, user.email)) {
    return { ok: false, reason: 'forbidden' };
  }

  return { ok: true, userId: user.id, profile: profile!, email: user.email };
}

/**
 * Accès section Organisation (`/admin/mon-espace`) :
 * uniquement le rôle `admin` + email allowlist — les formateurs sont exclus.
 */
export function canAccessOrganisation(
  profile: Pick<Profile, 'role' | 'account_status'> | null | undefined,
  email: string | null | undefined
): boolean {
  if (!profile?.role || profile.role !== 'admin') return false;
  if (!isAccountActive(profile.account_status)) return false;
  return isAllowedAdminEmail(email);
}

export async function requireOrganisationAdminAccess(): Promise<AdminAccessResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) {
    return { ok: false, reason: 'unauthenticated' };
  }

  const profile = await getProfileForAccessCheck(user.id);
  if (!canAccessOrganisation(profile, user.email)) {
    return { ok: false, reason: 'forbidden' };
  }

  return { ok: true, userId: user.id, profile: profile!, email: user.email };
}

export function adminAccessDeniedMessage(reason: AdminAccessDeniedReason): string {
  if (reason === 'unauthenticated') return 'Non authentifié';
  return 'Accès réservé aux administrateurs autorisés';
}

/** Pour affichage admin : masque partiellement l’email. */
export function maskEmail(email: string): string {
  const [local, domain] = email.split('@');
  if (!local || !domain) return '•••';
  const visible = local.length <= 2 ? local[0] : local.slice(0, 2);
  return `${visible}•••@${domain}`;
}

export type { UserRole };
