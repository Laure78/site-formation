import 'server-only';
import { createCipheriv, createDecipheriv, createHash, randomBytes, timingSafeEqual } from 'node:crypto';

function pepper(): string {
  return (
    process.env.BOOKING_TOKEN_SECRET?.trim() ||
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
    'dev-booking-pepper-change-me'
  );
}

function aesKey(): Buffer {
  return createHash('sha256').update(`booking-aes:${pepper()}`).digest();
}

export function hashManageToken(token: string): string {
  return createHash('sha256').update(`${pepper()}:${token}`).digest('hex');
}

export function generateManageToken(): string {
  return randomBytes(32).toString('base64url');
}

export function tokensEqual(a: string, b: string): boolean {
  const ha = Buffer.from(hashManageToken(a));
  const hb = Buffer.from(hashManageToken(b));
  if (ha.length !== hb.length) return false;
  return timingSafeEqual(ha, hb);
}

export function encryptSecret(plain: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', aesKey(), iv);
  const enc = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `v1.${iv.toString('base64url')}.${tag.toString('base64url')}.${enc.toString('base64url')}`;
}

export function decryptSecret(payload: string): string {
  const [ver, ivB64, tagB64, dataB64] = payload.split('.');
  if (ver !== 'v1' || !ivB64 || !tagB64 || !dataB64) {
    throw new Error('Jeton chiffré invalide');
  }
  const decipher = createDecipheriv('aes-256-gcm', aesKey(), Buffer.from(ivB64, 'base64url'));
  decipher.setAuthTag(Buffer.from(tagB64, 'base64url'));
  return Buffer.concat([
    decipher.update(Buffer.from(dataB64, 'base64url')),
    decipher.final(),
  ]).toString('utf8');
}

export function googleEventIdForAppointment(appointmentId: string): string {
  return `ofc${appointmentId.replace(/-/g, '').toLowerCase()}`;
}

export function newMeetRequestId(): string {
  return `meet-${randomBytes(12).toString('hex')}`;
}
