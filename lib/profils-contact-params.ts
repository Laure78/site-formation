/**
 * Validation des query params contact / profil — sans catalogue ni cas clients.
 */
import { CONTACT_SUBJECT_VALUES, type ContactSubjectValue } from '@/lib/contact-form-validation';
import {
  isProfilIaBtpId,
  PROFIL_CARD_TITLE,
  PROFIL_CONTACT_ROLE_LABEL,
  type ProfilIaBtpId,
} from '@/lib/profils-ids';

const SRC_PATTERN = /^[a-z0-9][a-z0-9._-]{0,79}$/i;
const FORMATION_MAX = 200;

export function sanitizeContactSrc(value: string | null | undefined): string | null {
  const trimmed = value?.trim() ?? '';
  if (!trimmed || !SRC_PATTERN.test(trimmed)) return null;
  return trimmed;
}

export function sanitizeContactObjet(value: string | null | undefined): ContactSubjectValue | null {
  const trimmed = value?.trim() ?? '';
  if (!trimmed) return null;
  return CONTACT_SUBJECT_VALUES.includes(trimmed as ContactSubjectValue)
    ? (trimmed as ContactSubjectValue)
    : null;
}

export function sanitizeContactProfile(value: string | null | undefined): ProfilIaBtpId | null {
  const trimmed = value?.trim() ?? '';
  return isProfilIaBtpId(trimmed) ? trimmed : null;
}

function stripUnsafeText(value: string): string {
  return value.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export function sanitizeContactDate(value: string | null | undefined): string | null {
  const trimmed = value?.trim() ?? '';
  if (!ISO_DATE.test(trimmed)) return null;
  return trimmed;
}

export function sanitizeContactFormation(value: string | null | undefined): string | null {
  const trimmed = stripUnsafeText(value ?? '');
  if (!trimmed || trimmed.length > FORMATION_MAX) return null;
  return trimmed;
}

export function sanitizeContactMetier(value: string | null | undefined): string | null {
  const trimmed = stripUnsafeText(value ?? '');
  if (!trimmed || trimmed.length > 120) return null;
  return trimmed;
}

export function profilContactRoleLabel(profile: ProfilIaBtpId): string {
  return PROFIL_CONTACT_ROLE_LABEL[profile];
}

export function profilContactPrefillMessage(profile: ProfilIaBtpId): string {
  return `Demande liée au profil : ${PROFIL_CARD_TITLE[profile]}. Merci de préciser le nombre de participants, le format (session collective ou intra) et la période envisagée.`;
}
