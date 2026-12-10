/**
 * Extraction CPV depuis les payloads BOAMP / TED / DECP.
 * BOAMP : pas de champ CPV de premier niveau — parsing du JSON eForms dans `donnees`.
 */

/** CPV principal + liste depuis le champ texte `donnees` (JSON eForms BOAMP). */
export function extractCpvFromBoampDonnees(donnees: unknown): {
  principal: string | null;
  all: string[];
} {
  if (!donnees) return { principal: null, all: [] };
  const blob =
    typeof donnees === 'string'
      ? donnees
      : JSON.stringify(donnees);

  // Ordre fréquent eForms : "@listName":"cpv","#text":"45000000"
  const withListName = [
    ...blob.matchAll(/"@listName"\s*:\s*"cpv"\s*,\s*"#text"\s*:\s*"(\d{8})"/gi),
    ...blob.matchAll(/"#text"\s*:\s*"(\d{8})"\s*,\s*"@listName"\s*:\s*"cpv"/gi),
  ].map((m) => m[1]);

  // Fallback : codes suivis d'une clé de contrôle CPV (45000000-7)
  const withCheck = [...blob.matchAll(/\b(45\d{6}|71\d{6})-\d\b/g)].map((m) => m[1]);

  const all = [...new Set([...withListName, ...withCheck])];
  if (all.length === 0) return { principal: null, all: [] };

  // Préférer le CPV dans MainCommodityClassification si présent
  const mainMatch = blob.match(
    /MainCommodityClassification[\s\S]{0,400}?"(?:@listName"\s*:\s*"cpv"\s*,\s*)?"#text"\s*:\s*"(\d{8})"/i
  );
  const principal = mainMatch?.[1] && all.includes(mainMatch[1]) ? mainMatch[1] : all[0];
  return { principal, all };
}

export function normalizeCpvCode(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const digits = String(raw).replace(/\D/g, '');
  if (digits.length < 2) return null;
  return digits.slice(0, 8).padEnd(8, '0').slice(0, 8);
}

export function pickPrincipalCpv(codes: Array<string | null | undefined>): string | null {
  const normalized = codes
    .map((c) => normalizeCpvCode(c))
    .filter((c): c is string => Boolean(c));
  if (normalized.length === 0) return null;
  const preferred = normalized.find((c) => c.startsWith('45') || c.startsWith('71'));
  return preferred ?? normalized[0];
}
