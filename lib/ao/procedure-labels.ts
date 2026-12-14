/** Libellés FR des codes procedure-type TED (BT-105). */
const PROCEDURE_TYPE_FR: Record<string, string> = {
  open: "Procédure ouverte",
  restricted: "Procédure restreinte",
  "competitive-dialogue": "Dialogue compétitif",
  "innovation-partnership": "Partenariat d'innovation",
  "negotiated-with-prior-call": "Procédure négociée avec mise en concurrence",
  "negotiated-without-prior-call": "Procédure négociée sans mise en concurrence",
  "neg-w-call": "Procédure négociée avec mise en concurrence",
  "neg-wo-call": "Procédure négociée sans mise en concurrence",
  "competitive-tendering": "Mise en concurrence",
  "oth-single": "Autre procédure",
  other: "Autre procédure",
};

export function procedureTypeLabelFr(
  raw: string | string[] | null | undefined
): string | null {
  const code = Array.isArray(raw) ? raw[0] : raw;
  if (!code) return null;
  const key = String(code).trim().toLowerCase();
  if (!key) return null;
  return PROCEDURE_TYPE_FR[key] || String(code).trim();
}
