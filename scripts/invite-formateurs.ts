/**
 * Invite des formateurs extranet (rôle formateur, dossier « À compléter », validation OFC « En attente »).
 * Idempotent : ne crée pas de doublon si l’e-mail existe déjà ; n’envoie une invitation
 * Auth (lien sécurisé, sans mot de passe) que si le compte Auth est absent.
 *
 * Prérequis .env.local : NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
 * Optionnel : NEXT_PUBLIC_SITE_URL (redirect après acceptation)
 *
 * Usage :
 *   npx tsx --env-file=.env.local scripts/invite-formateurs.ts
 *   INVITE_LOUIS_EMAIL=louis@… npx tsx --env-file=.env.local scripts/invite-formateurs.ts
 *   npx tsx --env-file=.env.local scripts/invite-formateurs.ts --louis-email=louis@…
 *
 * Validité du lien : celle configurée côté Supabase Auth (viser 7 jours dans le dashboard
 * Authentication → Providers / Email → Invite token expiry).
 */
import { createClient } from '@supabase/supabase-js';

type Invitee = {
  firstName: string;
  lastName: string;
  email: string;
};

function parseLouisEmail(argv: string[]): string | null {
  const flag = argv.find((a) => a.startsWith('--louis-email='));
  if (flag) return flag.slice('--louis-email='.length).trim().toLowerCase() || null;
  const env = process.env.INVITE_LOUIS_EMAIL?.trim().toLowerCase();
  return env || null;
}

const christopheEmail =
  process.env.INVITE_CHRISTOPHE_EMAIL?.trim().toLowerCase() || 'chrisdelgery@gmail.com';

const louisEmail = parseLouisEmail(process.argv.slice(2));

if (!louisEmail || !louisEmail.includes('@')) {
  console.error(
    '❌ E-mail de Louis NDAM requis : INVITE_LOUIS_EMAIL=… ou --louis-email=louis@…'
  );
  process.exit(1);
}

const INVITEES: Invitee[] = [
  { firstName: 'Christophe', lastName: 'DELGERY', email: christopheEmail },
  { firstName: 'Louis', lastName: 'NDAM', email: louisEmail },
];

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://www.laureolivie.fr';

if (!url || !key) {
  console.error('❌ NEXT_PUBLIC_SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY requis.');
  process.exit(1);
}

const admin = createClient(url, key, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function findUserByEmail(email: string) {
  let page = 1;
  for (;;) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 200 });
    if (error) throw error;
    const found = data.users.find((u) => u.email?.toLowerCase() === email.toLowerCase());
    if (found) return found;
    if (data.users.length < 200) return null;
    page += 1;
    if (page > 50) return null;
  }
}

async function ensureAuthInvite(invitee: Invitee) {
  const existing = await findUserByEmail(invitee.email);
  if (existing) {
    return { user: existing, invited: false as const };
  }

  const fullName = `${invitee.firstName} ${invitee.lastName}`;
  const { data, error } = await admin.auth.admin.inviteUserByEmail(invitee.email, {
    data: {
      full_name: fullName,
      first_name: invitee.firstName,
      last_name: invitee.lastName,
    },
    redirectTo: `${siteUrl}/espace-formateurs/connexion`,
  });
  if (error) throw error;
  if (!data.user) throw new Error('Invitation Auth sans utilisateur renvoyé.');
  return { user: data.user, invited: true as const };
}

async function ensureProfile(
  userId: string,
  invitee: Invitee
): Promise<{ created: boolean; role: string }> {
  const fullName = `${invitee.firstName} ${invitee.lastName}`;
  const { data: existing, error: selErr } = await admin
    .from('profiles')
    .select('id, role, email')
    .eq('id', userId)
    .maybeSingle();
  if (selErr) throw selErr;

  if (!existing) {
    const { error } = await admin.from('profiles').insert({
      id: userId,
      email: invitee.email,
      full_name: fullName,
      role: 'formateur',
      updated_at: new Date().toISOString(),
    });
    if (error) throw error;
    return { created: true, role: 'formateur' };
  }

  if (existing.role === 'admin') {
    return { created: false, role: 'admin' };
  }

  const { error } = await admin
    .from('profiles')
    .update({
      role: 'formateur',
      email: invitee.email,
      full_name: fullName,
      updated_at: new Date().toISOString(),
    })
    .eq('id', userId);
  if (error) throw error;
  return { created: false, role: 'formateur' };
}

async function ensureExtranetTrainer(userId: string, invitee: Invitee) {
  const { data: row, error: selErr } = await admin
    .from('extranet_trainers')
    .select('id, user_id, status, admin_validation_status')
    .eq('email', invitee.email)
    .maybeSingle();
  if (selErr) throw selErr;

  const payload = {
    email: invitee.email,
    user_id: userId,
    first_name: invitee.firstName,
    last_name: invitee.lastName,
    status: 'onboarding' as const, // « À compléter »
    admin_validation_status: 'pending' as const, // « En attente »
    updated_at: new Date().toISOString(),
  };

  if (!row) {
    const { data, error } = await admin
      .from('extranet_trainers')
      .insert({
        ...payload,
        invited_at: new Date().toISOString(),
        activated_at: new Date().toISOString(),
      })
      .select('id')
      .single();
    if (error) throw error;

    await admin.from('extranet_audit_log').insert({
      trainer_id: data.id,
      actor_id: userId,
      action: 'trainer_invited',
      details: {
        email: invitee.email,
        source: 'invite-formateurs.ts',
      },
    });
    return { created: true, id: data.id };
  }

  const { error } = await admin
    .from('extranet_trainers')
    .update({
      ...payload,
      user_id: row.user_id ?? userId,
      activated_at: new Date().toISOString(),
    })
    .eq('id', row.id);
  if (error) throw error;
  return { created: false, id: row.id };
}

async function main() {
  console.log('\n—— Invitation formateurs extranet ——\n');

  for (const invitee of INVITEES) {
    console.log(`—— ${invitee.firstName} ${invitee.lastName} <${invitee.email}> ——`);

    const auth = await ensureAuthInvite(invitee);
    if (auth.invited) {
      console.log('✅ Invitation Auth envoyée (lien sécurisé, sans mot de passe généré).');
    } else {
      console.log(`ℹ️  Compte Auth déjà présent : ${auth.user.id} — pas de nouvel e-mail.`);
    }

    const profile = await ensureProfile(auth.user.id, invitee);
    if (profile.role === 'admin') {
      console.log('ℹ️  Profil admin conservé.');
    } else if (profile.created) {
      console.log('✅ Profil créé — rôle formateur');
    } else {
      console.log('✅ Profil OK — rôle formateur');
    }

    const extranet = await ensureExtranetTrainer(auth.user.id, invitee);
    if (extranet.created) {
      console.log(`✅ Dossier extranet créé (${extranet.id}) — À compléter / En attente`);
    } else {
      console.log(
        `✅ Dossier extranet mis à jour (${extranet.id}) — statut À compléter, validation En attente`
      );
    }
  }

  console.log('\nConnexion formateur : /espace-formateurs/connexion');
  console.log('Landing après connexion : /espace-formateurs/interventions\n');
}

main().catch((err) => {
  console.error('❌', err instanceof Error ? err.message : err);
  process.exit(1);
});
