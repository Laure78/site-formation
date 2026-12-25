export type GeneratorTool = 'claude' | 'chatgpt' | 'both';

export type SkillGeneratorAnswers = {
  tool: GeneratorTool;
  metier: string;
  activite: string;
  skillName: string;
  task: string;
  documents: string;
  steps: string;
  rules: string;
  errors: string;
  outputFormat: string;
  requiredSections: string;
  checks: string;
  extra: string;
};

export const GENERATOR_EXAMPLES: Record<string, Partial<SkillGeneratorAnswers>> = {
  'Analyse de CCTP': {
    skillName: 'Analyse de CCTP',
    task: 'Analyser un CCTP et extraire les exigences, prescriptions et points à vérifier.',
    documents: 'CCTP, DPGF si disponible',
    steps: 'Lire le CCTP\nRepérer les exigences\nLister les prescriptions produit\nSignaler les points à confirmer',
    rules: 'Ne pas inventer une exigence absente du CCTP',
    errors: 'Confondre une préconisation et une obligation',
    outputFormat: 'Fiche d’analyse structurée',
    requiredSections: 'Exigences\nPrescriptions\nPoints de vigilance\nQuestions',
    checks: 'Chaque exigence doit renvoyer à un passage du CCTP',
  },
  'Compte rendu de chantier': {
    skillName: 'Compte rendu de chantier',
    task: 'Transformer des notes de réunion en compte rendu et tableau de suivi.',
    documents: 'Notes de réunion, CR précédent',
    steps: 'Identifier le chantier\nClasser par lot\nExtraire décisions et actions\nSignaler les manques',
    rules: 'Ne jamais inventer un responsable ou une date',
    errors: 'Transformer un retard annoncé en pénalité',
    outputFormat: 'Compte rendu et tableau Lot / Action / Responsable / Échéance / Statut',
    requiredSections: 'Informations générales\nDécisions\nActions\nPoints à confirmer',
    checks: 'Validation humaine avant diffusion',
  },
  'Mémoire technique': {
    skillName: 'Mémoire technique',
    task: 'Structurer un mémoire technique à partir du règlement de consultation.',
    documents: 'RC, CCTP, références de l’entreprise',
    steps: 'Lire les critères\nConstruire le plan\nRédiger à partir des éléments fournis',
    rules: 'Ne pas inventer une référence chantier',
    errors: 'Répondre à côté des critères du RC',
    outputFormat: 'Mémoire technique structuré',
    requiredSections: 'Compréhension du besoin\nMoyens\nMéthode\nRéférences',
    checks: 'Chaque critère du RC doit être traité',
  },
  'Relance de devis': {
    skillName: 'Relance de devis',
    task: 'Préparer une relance de devis courtoise et factuelle.',
    documents: 'Devis envoyé, date d’envoi, échanges précédents',
    steps: 'Rappeler le devis\nProposer un point\nNe pas inventer une remise',
    rules: 'Ne pas modifier le prix sans consigne',
    errors: 'Relancer avec une information absente du dossier',
    outputFormat: 'E-mail de relance',
    requiredSections: 'Objet\nRappel\nProposition d’échange',
    checks: 'Le montant cité doit être celui du devis',
  },
  'Contrôle DOE': {
    skillName: 'Contrôle DOE',
    task: 'Suivre les pièces DOE reçues et manquantes par lot.',
    documents: 'Liste des lots, pièces déjà reçues',
    steps: 'Lister les pièces attendues\nPointer les manques\nPréparer les relances',
    rules: 'Ne pas déclarer une pièce reçue sans justificatif',
    errors: 'Certifier la conformité réglementaire du DOE',
    outputFormat: 'Tableau de suivi DOE',
    requiredSections: 'Lot\nPièce\nStatut\nRelance',
    checks: 'Chaque manque doit être identifiable',
  },
  'Suivi des réserves': {
    skillName: 'Suivi des réserves',
    task: 'Suivre les réserves et leurs levées.',
    documents: 'Liste de réserves, retours entreprises',
    steps: 'Classer par lot\nMettre à jour les statuts\nPréparer les relances',
    rules: 'Ne pas lever une réserve sans constat',
    errors: 'Attribuer une réserve sans élément',
    outputFormat: 'Tableau de suivi des réserves',
    requiredSections: 'Lot\nRéserve\nResponsable\nStatut',
    checks: 'Les statuts doivent venir des retours fournis',
  },
};

export function emptyGeneratorAnswers(): SkillGeneratorAnswers {
  return {
    tool: 'both',
    metier: '',
    activite: '',
    skillName: '',
    task: '',
    documents: '',
    steps: '',
    rules: '',
    errors: '',
    outputFormat: '',
    requiredSections: '',
    checks: '',
    extra: '',
  };
}

export function technicalSkillName(name: string): string {
  const slug = name
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  return slug || 'skill-btp';
}

function yamlQuote(value: string): string {
  return JSON.stringify(value);
}

function requiredMissing(answers: SkillGeneratorAnswers): string[] {
  const missing: string[] = [];
  if (!answers.metier.trim()) missing.push('métier');
  if (!answers.skillName.trim()) missing.push('nom du Skill');
  if (!answers.task.trim()) missing.push('tâche');
  if (!answers.outputFormat.trim()) missing.push('format souhaité');
  return missing;
}

export function validateGeneratorAnswers(answers: SkillGeneratorAnswers): string[] {
  return requiredMissing(answers);
}

function block(title: string, value: string): string {
  return `## ${title}\n\n${value.trim() || 'À préciser par l’utilisateur.'}\n`;
}

export function buildPlatformInstructions(
  answers: SkillGeneratorAnswers,
  platform: 'claude' | 'chatgpt',
): string {
  const tool = platform === 'claude' ? 'Claude' : 'ChatGPT';
  return [
    `# ${answers.skillName.trim()} — instructions ${tool}`,
    '',
    block('Nom', answers.skillName),
    block('Description', `${answers.task} Métier : ${answers.metier}. ${answers.activite}`.trim()),
    block('Objectif', answers.task),
    block(
      'Déclenchement',
      `Utiliser cette méthode lorsque l’utilisateur demande : ${answers.task}`,
    ),
    block('Données nécessaires', answers.documents),
    block('Méthode', answers.steps),
    block('Règles métier', `${answers.rules}\n\nErreurs à éviter :\n${answers.errors}`),
    block('Format de sortie', `${answers.outputFormat}\n\nRubriques obligatoires :\n${answers.requiredSections}`),
    block('Contrôles', answers.checks),
    block(
      'Limites',
      `${answers.extra}\n\nBrouillon à valider. Ces instructions ne constituent pas une installation automatique dans ${tool}.`,
    ),
  ].join('\n');
}

export function buildSkillMarkdown(answers: SkillGeneratorAnswers): string {
  const name = technicalSkillName(answers.skillName);
  const description = `${answers.task} Utiliser lorsque l’utilisateur demande cette tâche pour un professionnel ${answers.metier}.`.slice(
    0,
    1024,
  );
  return [
    '---',
    `name: ${yamlQuote(name)}`,
    `description: ${yamlQuote(description)}`,
    '---',
    '',
    buildPlatformInstructions(answers, 'claude'),
  ].join('\n');
}
