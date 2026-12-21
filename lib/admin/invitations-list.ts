import { createAdminClient } from '@/lib/supabase/admin';
import {
  INVITATION_PAGE_SIZE,
  invitationDisplayStatus,
  type InvitationDisplayStatus,
} from '@/lib/invitation-status';
import { maskEmail } from '@/lib/admin-access';

export type InvitationCenterTab =
  | 'toutes'
  | 'formateurs'
  | 'apprenants'
  | 'en-attente'
  | 'acceptees'
  | 'expirees'
  | 'revoquees'
  | 'echecs';

export type InvitationCenterRow = {
  id: string;
  source: 'apprenant' | 'formateur';
  name: string;
  email: string;
  emailMasked: string;
  roleLabel: string;
  company: string;
  formation: string;
  sessionLabel: string;
  createdAt: string;
  lastSentAt: string | null;
  sentCount: number | null;
  expiresAt: string;
  displayStatus: InvitationDisplayStatus;
  deliveryLabel: string;
  trainerId: string | null;
  formationId: string | null;
  firstName: string | null;
  lastName: string | null;
};

export type InvitationCenterResult =
  | {
      ok: true;
      rows: InvitationCenterRow[];
      total: number;
      page: number;
      pageSize: number;
    }
  | { ok: false; error: 'unavailable' };

function matchesTab(row: InvitationCenterRow, tab: InvitationCenterTab): boolean {
  if (tab === 'toutes') return true;
  if (tab === 'formateurs') return row.source === 'formateur';
  if (tab === 'apprenants') return row.source === 'apprenant';
  if (tab === 'en-attente') return row.displayStatus === 'pending';
  if (tab === 'acceptees') return row.displayStatus === 'accepted';
  if (tab === 'expirees') return row.displayStatus === 'expired';
  if (tab === 'revoquees') return row.displayStatus === 'revoked';
  if (tab === 'echecs') return row.displayStatus === 'send_failed';
  return true;
}

function matchesQuery(row: InvitationCenterRow, q: string): boolean {
  if (!q) return true;
  const hay = `${row.name} ${row.email} ${row.formation} ${row.roleLabel}`.toLowerCase();
  return hay.includes(q);
}

function learnerDeliveryLabel(lastSentAt: string | null): string {
  if (!lastSentAt) return 'Envoi non confirmé';
  return 'Accepté par le prestataire ou simulé — livraison non prouvée';
}

/**
 * Charge les invitations apprenants et formateurs.
 * Les tables sont lues par lots sous le plafond API (1 000), puis filtrées.
 * En cas d’erreur : indisponible, jamais une liste vide silencieuse.
 */
export async function loadInvitationCenter(params: {
  tab: InvitationCenterTab;
  q: string;
  page: number;
}): Promise<InvitationCenterResult> {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return { ok: false, error: 'unavailable' };
  }

  const admin = createAdminClient();
  const learnerRows: InvitationCenterRow[] = [];
  const trainerRows: InvitationCenterRow[] = [];

  const { data: courses, error: coursesError } = await admin.from('courses').select('id, title');
  if (coursesError) return { ok: false, error: 'unavailable' };
  const courseTitle = Object.fromEntries((courses ?? []).map((c) => [c.id, c.title]));

  for (let from = 0; from < 5000; from += 1000) {
    const { data, error } = await admin
      .from('invitations')
      .select(
        'id, email, first_name, last_name, formation_id, status, sent_count, expires_at, created_at, last_sent_at'
      )
      .order('created_at', { ascending: false })
      .range(from, from + 999);
    if (error) return { ok: false, error: 'unavailable' };
    const batch = data ?? [];
    for (const inv of batch) {
      const name = [inv.first_name, inv.last_name].filter(Boolean).join(' ') || '—';
      const displayStatus = invitationDisplayStatus({
        status: inv.status,
        expiresAt: inv.expires_at,
        deliveryFailed: inv.status === 'pending' && !inv.last_sent_at,
      });
      learnerRows.push({
        id: inv.id,
        source: 'apprenant',
        name,
        email: inv.email,
        emailMasked: maskEmail(inv.email),
        roleLabel: 'Apprenant',
        company: '—',
        formation: inv.formation_id ? courseTitle[inv.formation_id] ?? '—' : '—',
        sessionLabel: '—',
        createdAt: inv.created_at,
        lastSentAt: inv.last_sent_at ?? null,
        sentCount: inv.sent_count ?? null,
        expiresAt: inv.expires_at,
        displayStatus,
        deliveryLabel: learnerDeliveryLabel(inv.last_sent_at ?? null),
        trainerId: null,
        formationId: inv.formation_id,
        firstName: inv.first_name,
        lastName: inv.last_name,
      });
    }
    if (batch.length < 1000) break;
  }

  const { data: trainers, error: trainersError } = await admin
    .from('extranet_trainers')
    .select('id, email, first_name, last_name');
  if (trainersError) return { ok: false, error: 'unavailable' };
  const trainerById = Object.fromEntries((trainers ?? []).map((t) => [t.id, t]));

  const { data: trainerInvites, error: trainerInvError } = await admin
    .from('extranet_trainer_invitations')
    .select('id, trainer_id, email, expires_at, accepted_at, revoked_at, created_at')
    .order('created_at', { ascending: false })
    .range(0, 999);
  if (trainerInvError) return { ok: false, error: 'unavailable' };

  for (const inv of trainerInvites ?? []) {
    const trainer = trainerById[inv.trainer_id];
    const stored = inv.accepted_at ? 'accepted' : inv.revoked_at ? 'revoked' : 'pending';
    const displayStatus = invitationDisplayStatus({
      status: stored,
      expiresAt: inv.expires_at,
    });
    const email = String(inv.email);
    trainerRows.push({
      id: inv.id,
      source: 'formateur',
      name: [trainer?.first_name, trainer?.last_name].filter(Boolean).join(' ') || '—',
      email,
      emailMasked: maskEmail(email),
      roleLabel: 'Formateur',
      company: '—',
      formation: '—',
      sessionLabel: '—',
      createdAt: inv.created_at,
      lastSentAt: inv.created_at,
      sentCount: null,
      expiresAt: inv.expires_at,
      displayStatus,
      deliveryLabel: 'Préparé — livraison non prouvée',
      trainerId: inv.trainer_id,
      formationId: null,
      firstName: trainer?.first_name ?? null,
      lastName: trainer?.last_name ?? null,
    });
  }

  const q = params.q.trim().toLowerCase();
  const merged = [...learnerRows, ...trainerRows]
    .filter((row) => matchesTab(row, params.tab) && matchesQuery(row, q))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const page = params.page > 0 ? params.page : 1;
  const start = (page - 1) * INVITATION_PAGE_SIZE;
  return {
    ok: true,
    rows: merged.slice(start, start + INVITATION_PAGE_SIZE),
    total: merged.length,
    page,
    pageSize: INVITATION_PAGE_SIZE,
  };
}
