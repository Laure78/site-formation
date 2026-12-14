/**
 * Décodage léger d’entités HTML (BOAMP / TED / DECP) — sans DOM ni dépendance.
 * Gère &amp; &quot; &lt; &gt; &#39; &#039; et les entités numériques décimales / hex.
 */

const NAMED_ENTITIES: Record<string, string> = {
  amp: '&',
  quot: '"',
  lt: '<',
  gt: '>',
};

const ENTITY_RE = /&(#(?:x[0-9a-f]+|\d+)|[a-z]+);/gi;

function decodeOnce(input: string): string {
  return input.replace(ENTITY_RE, (match, entity: string) => {
    if (entity[0] === '#') {
      const raw = entity.slice(1);
      const code =
        raw[0] === 'x' || raw[0] === 'X'
          ? Number.parseInt(raw.slice(1), 16)
          : Number.parseInt(raw, 10);
      if (!Number.isFinite(code) || code < 0 || code > 0x10ffff) return match;
      try {
        return String.fromCodePoint(code);
      } catch {
        return match;
      }
    }
    const named = NAMED_ENTITIES[entity.toLowerCase()];
    return named ?? match;
  });
}

/** Décode les entités HTML courantes ; idempotent si le texte est déjà propre. */
export function decodeHtmlEntities(input: string): string {
  if (!input || !input.includes('&')) return input;
  // Jusqu’à 3 passes : couvre le double encodage (&amp;#039; → &#039; → ')
  let out = input;
  for (let i = 0; i < 3; i++) {
    const next = decodeOnce(out);
    if (next === out) break;
    out = next;
  }
  return out;
}

export function decodeHtmlEntitiesOrNull(
  input: string | null | undefined
): string | null {
  if (input == null) return null;
  return decodeHtmlEntities(input);
}
