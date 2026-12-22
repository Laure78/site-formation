import { createAdminClient } from '@/lib/supabase/admin';
import { LINKS } from '@/lib/internal-links';

export type AdminActionItem = {
  id: string;
  priority: 'haute' | 'normale';
  due: string | null;
  sessionId: string | null;
  sessionLabel: string;
  personLabel: string;
  label: string;
  href: string;
};

export async function loadAdminActionsQueue(): Promise<{
  available: boolean;
  items: AdminActionItem[];
}> {
  try {
    const admin = createAdminClient();
    const { data: sessions, error } = await admin
      .from('training_sessions')
      .select(
        'id, name, reference, starts_on, status, location_city, location_address, primary_trainer_id'
      )
      .is('archived_at', null)
      .neq('status', 'annulee')
      .neq('status', 'cloturee')
      .order('starts_on', { ascending: true })
      .limit(80);
    if (error) return { available: false, items: [] };

    const items: AdminActionItem[] = [];
    for (const session of sessions ?? []) {
      const label = session.name || session.reference || 'Session';
      const hrefBase = `${LINKS.adminSessions}/${session.id}`;

      if (!session.primary_trainer_id) {
        items.push({
          id: `${session.id}-trainer`,
          priority: 'haute',
          due: session.starts_on,
          sessionId: session.id,
          sessionLabel: label,
          personLabel: 'Formateur',
          label: 'Affecter un formateur',
          href: `${hrefBase}?tab=formateur`,
        });
      }
      if (!session.location_city && !session.location_address) {
        items.push({
          id: `${session.id}-lieu`,
          priority: 'normale',
          due: session.starts_on,
          sessionId: session.id,
          sessionLabel: label,
          personLabel: '—',
          label: 'Compléter le lieu de la session',
          href: `${hrefBase}?tab=planning`,
        });
      }

      const { count: partCount } = await admin
        .from('training_session_participants')
        .select('id', { count: 'exact', head: true })
        .eq('session_id', session.id)
        .neq('status', 'annule');
      if ((partCount ?? 0) === 0) {
        items.push({
          id: `${session.id}-parts`,
          priority: 'haute',
          due: session.starts_on,
          sessionId: session.id,
          sessionLabel: label,
          personLabel: 'Participants',
          label: 'Inviter des participants',
          href: `${hrefBase}?tab=participants`,
        });
      }

      const { count: docCount } = await admin
        .from('training_session_documents')
        .select('id', { count: 'exact', head: true })
        .eq('session_id', session.id);
      if ((docCount ?? 0) === 0) {
        items.push({
          id: `${session.id}-docs`,
          priority: 'normale',
          due: session.starts_on,
          sessionId: session.id,
          sessionLabel: label,
          personLabel: '—',
          label: 'Vérifier les documents de session',
          href: `${hrefBase}?tab=documents`,
        });
      }

      if (session.status === 'terminee') {
        items.push({
          id: `${session.id}-close`,
          priority: 'haute',
          due: session.starts_on,
          sessionId: session.id,
          sessionLabel: label,
          personLabel: '—',
          label: 'Clôturer la session',
          href: `${hrefBase}?tab=suivi`,
        });
      }
    }

    const { count: pendingInvites } = await admin
      .from('invitations')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'pending');
    if ((pendingInvites ?? 0) > 0) {
      items.unshift({
        id: 'invites-pending',
        priority: 'haute',
        due: null,
        sessionId: null,
        sessionLabel: 'Invitations',
        personLabel: `${pendingInvites} en attente`,
        label: 'Relancer une invitation',
        href: LINKS.adminInvitations,
      });
    }

    return { available: true, items };
  } catch {
    return { available: false, items: [] };
  }
}
