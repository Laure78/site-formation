'use server';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { getProfileForAccessCheck, resolvePostAuthPath, type PostAuthPortal } from '@/lib/admin-access';
import { userHasExtranetTrainer } from '@/lib/extranet-formateurs/access';
import { sanitizeInternalPath } from '@/lib/sanitize-internal-path';
import { checkRateLimit } from '@/lib/rate-limit';
import { mfaChallengePath, sessionNeedsMfaChallenge } from '@/lib/mfa';

function mapAuthError(message: string): string {
  const m = message.toLowerCase();
  if (m.includes('invalid login') || m.includes('invalid credentials')) {
    return 'Email ou mot de passe incorrect.';
  }
  if (m.includes('email not confirmed')) {
    return 'Compte non confirmé. Vérifiez vos emails ou contactez le formateur.';
  }
  if (m.includes('too many requests') || m.includes('rate limit')) {
    return 'Trop de tentatives. Réessayez dans quelques minutes.';
  }
  return 'Connexion impossible. Vérifiez vos identifiants ou réessayez.';
}

/** Détermine la redirection après connexion (sans exposer la liste blanche côté client). */
function parsePortal(raw: string | null | undefined): PostAuthPortal | undefined {
  if (raw === 'apprenant' || raw === 'formateur' || raw === 'admin') return raw;
  return undefined;
}

/**
 * La query de la page de connexion fait foi.
 * Un `useSearchParams` client périmé ne doit pas forcer le portail apprenant.
 */
function intentFromReferer(
  referer: string | null,
  nextRaw: string | null,
  portalRaw?: string | null
): { nextRaw: string | null; portalRaw: string | null | undefined } {
  if (!referer) return { nextRaw, portalRaw };
  try {
    const url = new URL(referer);
    if (url.pathname === '/auth/connexion') {
      return {
        nextRaw: url.searchParams.get('next'),
        portalRaw: url.searchParams.get('portal'),
      };
    }
    if (url.pathname === '/acces-admin') {
      return { nextRaw: nextRaw ?? '/admin', portalRaw: 'admin' };
    }
    if (url.pathname === '/espace-formateurs/connexion') {
      return {
        nextRaw: url.searchParams.get('next') ?? nextRaw,
        portalRaw: 'formateur',
      };
    }
  } catch {
    return { nextRaw, portalRaw };
  }
  return { nextRaw, portalRaw };
}

export async function resolvePostLoginRedirect(
  nextRaw: string | null,
  portalRaw?: string | null
): Promise<string> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return '/auth/connexion';

  const profile = await getProfileForAccessCheck(user.id);
  const hasExtranetTrainer = await userHasExtranetTrainer(user.email, user.id);
  const headerStore = await headers();
  const intent = intentFromReferer(headerStore.get('referer'), nextRaw, portalRaw);
  const destination = resolvePostAuthPath(intent.nextRaw, profile, user.email, {
    hasExtranetTrainer,
    portal: parsePortal(intent.portalRaw),
  });
  if (await sessionNeedsMfaChallenge(supabase)) {
    return mfaChallengePath(destination);
  }
  return destination;
}

/**
 * Connexion email/mot de passe côté serveur (cookies de session posés correctement),
 * puis redirection. Évite le « Connexion… » bloqué du flux 100 % client.
 */
export async function loginWithPassword(
  email: string,
  password: string,
  nextRaw: string | null,
  portalRaw?: string | null
): Promise<{ error: string }> {
  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail || !password) {
    return { error: 'Email et mot de passe requis.' };
  }

  const headerStore = await headers();
  const forwarded = headerStore.get('x-forwarded-for');
  const ip = forwarded?.split(',')[0]?.trim() || headerStore.get('x-real-ip') || 'unknown';
  const rl = checkRateLimit(`login:${ip}:${normalizedEmail}`, 10, 15 * 60_000);
  if (!rl.ok) {
    return { error: 'Trop de tentatives. Réessayez dans quelques minutes.' };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: normalizedEmail,
    password,
  });

  if (error) {
    return { error: mapAuthError(error.message) };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Connexion impossible. Réessayez.' };
  }

  const profile = await getProfileForAccessCheck(user.id);
  if (profile?.account_status === 'invited') {
    await supabase.auth.signOut();
    return {
      error:
        'Première connexion : ouvrez le lien d’invitation reçu par email pour créer votre mot de passe. Aucun mot de passe provisoire n’est fourni.',
    };
  }
  if (profile?.account_status === 'disabled') {
    await supabase.auth.signOut();
    return { error: 'Ce compte est suspendu. Contactez OFC Création d’Entreprise.' };
  }
  const hasExtranetTrainer = await userHasExtranetTrainer(user.email, user.id);
  const intent = intentFromReferer(headerStore.get('referer'), nextRaw, portalRaw);
  const destination = resolvePostAuthPath(intent.nextRaw, profile, user.email, {
    hasExtranetTrainer,
    portal: parsePortal(intent.portalRaw),
  });
  const safe =
    sanitizeInternalPath(destination) ??
    (destination.startsWith('/') ? destination : '/espace-apprenant');

  if (await sessionNeedsMfaChallenge(supabase)) {
    redirect(mfaChallengePath(safe));
  }

  redirect(safe);
}
