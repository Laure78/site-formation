export const SIMULATEUR_PARTICIPANTS_MAX_SAISIE = 200;

export type ParseParticipantsReason =
  | 'vide'
  | 'non_entier'
  | 'negatif'
  | 'zero'
  | 'excessif';

export type ParseParticipantsResult =
  | { ok: true; value: number }
  | { ok: false; reason: ParseParticipantsReason };

export function parseParticipants(raw: unknown): ParseParticipantsResult {
  if (raw == null) return { ok: false, reason: 'vide' };
  if (typeof raw === 'string' && raw.trim() === '') return { ok: false, reason: 'vide' };

  const asNumber =
    typeof raw === 'number'
      ? raw
      : typeof raw === 'string'
        ? Number(raw.trim().replace(',', '.'))
        : Number.NaN;

  if (!Number.isFinite(asNumber)) return { ok: false, reason: 'vide' };
  if (!Number.isInteger(asNumber)) return { ok: false, reason: 'non_entier' };
  if (asNumber < 0) return { ok: false, reason: 'negatif' };
  if (asNumber === 0) return { ok: false, reason: 'zero' };
  if (asNumber > SIMULATEUR_PARTICIPANTS_MAX_SAISIE) return { ok: false, reason: 'excessif' };
  return { ok: true, value: asNumber };
}

export function messageParticipantsInvalides(reason: ParseParticipantsReason): string {
  switch (reason) {
    case 'vide':
      return 'Indiquez un nombre entier de participants.';
    case 'non_entier':
      return 'Le nombre de participants doit être un entier.';
    case 'negatif':
      return 'Le nombre de participants ne peut pas être négatif.';
    case 'zero':
      return 'Indiquez au moins 1 participant.';
    case 'excessif':
      return 'Pour un effectif aussi important, le budget se précise sur devis.';
    default:
      return 'Nombre de participants invalide.';
  }
}
