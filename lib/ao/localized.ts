/**
 * Extractions multilingues TED / BOAMP.
 * TED `notice-title` est souvent `Record<lang, string>` (pas string[]).
 * Attention : `"France…"[0] === "F"` — ne jamais indexer une string comme un tableau.
 */

function entryToText(raw: unknown): string | null {
  if (typeof raw === 'string') {
    const t = raw.trim();
    // Évite le piège `"France…"[0] === "F"` et les codes langue isolés.
    return t.length >= 3 ? t : null;
  }
  if (Array.isArray(raw) && raw[0] != null) {
    const t = String(raw[0]).trim();
    return t.length >= 3 ? t : null;
  }
  return null;
}

const LANG_PREFER = [
  'fra',
  'FRA',
  'fr',
  'FR',
  'F',
  'eng',
  'ENG',
  'en',
  'EN',
] as const;

/** Choisit un libellé localisé (français prioritaire). */
export function pickLocalized(
  value: Record<string, string | string[]> | string | undefined | null,
): string | null {
  if (value == null) return null;
  if (typeof value === 'string') return entryToText(value);

  for (const key of LANG_PREFER) {
    if (key in value) {
      const text = entryToText(value[key]);
      if (text) return text;
    }
  }

  for (const raw of Object.values(value)) {
    const text = entryToText(raw);
    if (text) return text;
  }
  return null;
}

/**
 * TED préfixe souvent le titre : « France – {libellé CPV} – {objet} ».
 * On n’affiche que l’objet, plus lisible dans les listes et les fiches.
 */
export function stripTedCountryCpvPrefix(titre: string): string {
  const raw = titre.replace(/\s+/g, ' ').trim();
  const parts = raw.split(/\s+[-–—]\s+/);
  if (parts.length >= 3 && /^france$/i.test(parts[0] || '')) {
    const rest = parts.slice(2).join(' – ').trim();
    if (rest.length >= 8) return rest;
  }
  return raw;
}

/** Titre affichable — secours si la BDD contient encore un titre TED cassé (« F »). */
export function displayAvisTitre(input: {
  titre: string | null | undefined;
  acheteur?: string | null;
  source?: string | null;
  id_source?: string | null;
  resume?: string | null;
}): string {
  const titre = (input.titre || '').trim();
  if (titre.length >= 3) return stripTedCountryCpvPrefix(titre);

  const resume = (input.resume || '').trim();
  // Ancien résumé généré : « Avis de travaux : F Acheteur : … »
  const fromResume = resume.match(
    /^Avis de [^:]+:\s*(.+?)(?:\s+Acheteur\s*:|$)/i,
  );
  if (fromResume?.[1] && fromResume[1].trim().length >= 3) {
    return stripTedCountryCpvPrefix(fromResume[1].trim());
  }

  if (input.acheteur?.trim()) {
    return `Marché — ${input.acheteur.trim()}`;
  }

  const src = (input.source || 'avis').toUpperCase();
  const id = input.id_source?.trim();
  return id ? `Avis ${src} ${id}` : `Avis ${src}`;
}
