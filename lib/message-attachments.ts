/** Références internes des pièces jointes messagerie (bucket privé). */

export const MESSAGE_ATTACHMENTS_BUCKET = 'message-attachments';
export const MESSAGE_ATTACHMENT_REF_PREFIX = 'msgatt:';

const REF_RE =
  /^msgatt:([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\/([A-Za-z0-9._-]+)$/i;

export function buildMessageAttachmentRef(userId: string, objectName: string): string {
  return `${MESSAGE_ATTACHMENT_REF_PREFIX}${userId}/${objectName}`;
}

export function parseMessageAttachmentRef(
  raw: string
): { userId: string; objectName: string; path: string } | null {
  const m = REF_RE.exec(raw.trim());
  if (!m) return null;
  return { userId: m[1], objectName: m[2], path: `${m[1]}/${m[2]}` };
}

export function isPrivateMessageAttachmentRef(raw: string | null | undefined): boolean {
  return typeof raw === 'string' && parseMessageAttachmentRef(raw) !== null;
}

export function messageAttachmentDownloadPath(attachmentId: string): string {
  return `/api/messages/fichier/${attachmentId}`;
}
