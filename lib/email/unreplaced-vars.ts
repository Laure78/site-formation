const UNREPLACED_PATTERNS: RegExp[] = [
  /\{\{\s*[\w.]+\s*\}\}/,
  /\[(?:Prénom|Nom|Intitulé|date et heure|Date|Formation)\]/i,
  /\bundefined\b/,
  /\bnull\b/,
];

/** Détecte une variable non remplacée ou une valeur fantôme dans un e-mail prêt à partir. */
export function findUnreplacedEmailVars(content: string): string[] {
  const hits: string[] = [];
  for (const pattern of UNREPLACED_PATTERNS) {
    const match = content.match(pattern);
    if (match?.[0]) hits.push(match[0]);
  }
  return hits;
}

export function assertEmailReadyToSend(parts: {
  subject: string;
  html: string;
  text: string;
}): void {
  const blob = `${parts.subject}\n${parts.html}\n${parts.text}`;
  const hits = findUnreplacedEmailVars(blob);
  if (hits.length > 0) {
    throw new Error('E-mail bloqué : variable non remplacée.');
  }
}
