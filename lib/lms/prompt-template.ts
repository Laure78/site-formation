/** Variables métier reconnues dans un prompt IA BTP. */
export const PROMPT_VARIABLE_PATTERN = /\[([^[\]]{1,80})\]/g;

export const DEFAULT_PROMPT_VARIABLES = [
  'Nom du chantier',
  'Adresse du chantier',
  'Entreprise',
  'Lot concerné',
  'Date',
  'Document à analyser',
  'Destinataire',
] as const;

export function extractPromptVariables(prompt: string): string[] {
  const found: string[] = [];
  const seen = new Set<string>();
  const re = new RegExp(PROMPT_VARIABLE_PATTERN.source, 'g');
  let m: RegExpExecArray | null;
  while ((m = re.exec(prompt))) {
    const name = m[1].trim();
    if (!name || seen.has(name)) continue;
    seen.add(name);
    found.push(name);
  }
  return found;
}

export function applyPromptVariables(
  prompt: string,
  values: Record<string, string>
): string {
  return prompt.replace(PROMPT_VARIABLE_PATTERN, (full, raw: string) => {
    const key = raw.trim();
    const value = values[key];
    if (value == null || value === '') return full;
    return value;
  });
}

export const PROMPT_CATEGORIES = [
  'Analyse DCE',
  'Synthèse CCTP',
  'Analyse CCAP',
  'Mémoire technique',
  'DPGF',
  'Devis',
  'Chiffrage',
  'Compte rendu de chantier',
  'Planning',
  'PPSPS',
  'DOE',
  'Réserves',
  'Maîtrise d’œuvre',
  'Fonctions support',
  'Recrutement',
  'Prospection',
  'Automatisation',
  'Agents IA',
  'Développement web assisté par IA',
] as const;

export const PROMPT_TOOLS = ['ChatGPT', 'Claude', 'Gemini'] as const;
