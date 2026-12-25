/** Identifiants de profil — module léger, utilisable côté client. */
export const PROFIL_IA_BTP_IDS = [
  'dirigeant-pme-btp',
  'responsable-formation',
  'conducteur-travaux',
  'moe-amo',
] as const;

export type ProfilIaBtpId = (typeof PROFIL_IA_BTP_IDS)[number];

export function isProfilIaBtpId(value: string | null | undefined): value is ProfilIaBtpId {
  return Boolean(value && (PROFIL_IA_BTP_IDS as readonly string[]).includes(value));
}

export const PROFIL_CONTACT_ROLE_LABEL: Record<ProfilIaBtpId, string> = {
  'dirigeant-pme-btp': 'Dirigeant de PME BTP',
  'responsable-formation': 'RH / responsable formation',
  'conducteur-travaux': 'Conducteur de travaux / chargé d’affaires',
  'moe-amo': 'Maîtrise d’œuvre / AMO bâtiment',
};

export const PROFIL_CARD_TITLE: Record<ProfilIaBtpId, string> = {
  'dirigeant-pme-btp': 'Dirigeant de PME BTP',
  'responsable-formation': 'RH et responsable formation',
  'conducteur-travaux': 'Conducteur de travaux et chargé d’affaires',
  'moe-amo': 'Maîtrise d’œuvre et AMO',
};
