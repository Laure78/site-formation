import type { EmailMode } from '@/lib/email/mode';

function maskRecipient(email: string): string {
  const [local, domain] = email.split('@');
  if (!local || !domain) return '•••';
  const visible = local.length <= 2 ? local[0] : local.slice(0, 2);
  return `${visible}•••@${domain}`;
}

export type OrgEmailHistoryEntry = {
  at: string;
  toMasked: string;
  subject: string;
  mode: EmailMode;
  ok: boolean;
  providerAccepted: boolean;
};

const MAX_ENTRIES = 200;
const history: OrgEmailHistoryEntry[] = [];

/** Enregistre un envoi sans e-mail complet, jeton ni corps. */
export function recordOrgEmailSend(params: {
  to: string;
  subject: string;
  mode: EmailMode;
  ok: boolean;
  providerAccepted: boolean;
}): void {
  history.unshift({
    at: new Date().toISOString(),
    toMasked: maskRecipient(params.to),
    subject: params.subject.slice(0, 180),
    mode: params.mode,
    ok: params.ok,
    providerAccepted: params.providerAccepted,
  });
  if (history.length > MAX_ENTRIES) history.length = MAX_ENTRIES;
}

export function listOrgEmailHistory(): OrgEmailHistoryEntry[] {
  return [...history];
}

export function resetOrgEmailHistoryForTests(): void {
  history.length = 0;
}
