export type InvitationStoredStatus = 'pending' | 'accepted' | 'expired' | 'revoked';

export type InvitationDisplayStatus =
  | 'pending'
  | 'accepted'
  | 'expired'
  | 'revoked'
  | 'send_failed';

/**
 * Distingue une invitation encore valide d’une invitation dont la date est passée,
 * même si le statut stocké n’a pas encore été basculé.
 */
export function invitationDisplayStatus(params: {
  status: InvitationStoredStatus | string;
  expiresAt: string;
  deliveryFailed?: boolean;
  now?: Date;
}): InvitationDisplayStatus {
  if (params.status === 'accepted') return 'accepted';
  if (params.status === 'revoked') return 'revoked';
  const expires = new Date(params.expiresAt);
  const now = params.now ?? new Date();
  if (params.status === 'expired' || expires.getTime() <= now.getTime()) {
    return 'expired';
  }
  if (params.deliveryFailed) return 'send_failed';
  return 'pending';
}

export function invitationDisplayLabel(status: InvitationDisplayStatus): string {
  switch (status) {
    case 'pending':
      return 'En attente';
    case 'accepted':
      return 'Acceptée';
    case 'expired':
      return 'Expirée';
    case 'revoked':
      return 'Révoquée';
    case 'send_failed':
      return 'Échec d’envoi';
    default:
      return 'Inconnu';
  }
}

/** Pagination serveur des listes d’invitations. */
export const INVITATION_PAGE_SIZE = 25;

export function invitationPageRange(pageRaw: string | undefined): {
  page: number;
  from: number;
  to: number;
} {
  const parsed = Number.parseInt(pageRaw ?? '1', 10);
  const page = Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
  const from = (page - 1) * INVITATION_PAGE_SIZE;
  return { page, from, to: from + INVITATION_PAGE_SIZE - 1 };
}
