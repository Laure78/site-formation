import { extractYouTubeVideoId } from '@/lib/lms/youtube';

export const LESSON_BLOCK_TYPES = [
  'heading',
  'richtext',
  'callout',
  'separator',
  'accordion',
  'table',
  'link',
  'button',
  'pdf',
  'download',
  'filelist',
  'image',
  'gallery',
  'youtube',
  'youtube_live',
  'video',
  'audio',
  'slides',
  'html',
  'linkedin',
  'code',
  'form',
  'visio',
  'quiz',
  'exercise',
  'assignment',
  'checklist',
  'prompt',
] as const;

export type LessonBlockType = (typeof LESSON_BLOCK_TYPES)[number];

export type LessonBlock = {
  id: string;
  type: LessonBlockType;
  hidden?: boolean;
  data: Record<string, unknown>;
};

export const BLOCK_CATALOG: {
  type: LessonBlockType;
  label: string;
  description: string;
  category: 'structure' | 'documents' | 'media' | 'integrations' | 'pedagogie';
  primary?: boolean;
}[] = [
  { type: 'heading', label: 'Titre', description: 'Titre ou sous-titre de section', category: 'structure', primary: true },
  { type: 'richtext', label: 'Texte', description: 'Paragraphes, listes, liens', category: 'structure', primary: true },
  { type: 'image', label: 'Image', description: 'Illustration avec texte alternatif', category: 'media', primary: true },
  { type: 'link', label: 'Lien', description: 'Lien externe, bouton ou carte', category: 'documents', primary: true },
  { type: 'pdf', label: 'Visionneuse PDF', description: 'PDF consultable dans la leçon', category: 'documents', primary: true },
  { type: 'download', label: 'Téléchargement', description: 'Fichier à télécharger', category: 'documents', primary: true },
  { type: 'youtube', label: 'Vidéo YouTube', description: 'Lecteur YouTube responsive 16:9', category: 'media', primary: true },
  { type: 'prompt', label: 'Prompt IA', description: 'Prompt BTP personnalisable', category: 'pedagogie', primary: true },
  { type: 'callout', label: 'Encadré', description: 'À retenir, vigilance, exemple BTP', category: 'structure' },
  { type: 'separator', label: 'Séparateur', description: 'Ligne ou espacement', category: 'structure' },
  { type: 'accordion', label: 'Accordéon', description: 'Questions / réponses dépliables', category: 'structure' },
  { type: 'table', label: 'Tableau', description: 'Tableau éditable responsive', category: 'structure' },
  { type: 'button', label: 'Bouton', description: 'Bouton vers une URL', category: 'documents' },
  { type: 'filelist', label: 'Lot de documents', description: 'Plusieurs fichiers groupés', category: 'documents' },
  { type: 'gallery', label: 'Galerie', description: 'Plusieurs images', category: 'media' },
  { type: 'youtube_live', label: 'YouTube Live', description: 'Direct, statut manuel', category: 'media' },
  { type: 'video', label: 'Vidéo hébergée', description: 'Fichier vidéo ou URL directe', category: 'media' },
  { type: 'audio', label: 'Audio', description: 'Fichier audio et transcription', category: 'media' },
  { type: 'slides', label: 'Google Slides', description: 'Présentation intégrée si accessible', category: 'media' },
  { type: 'html', label: 'HTML', description: 'HTML nettoyé, réservé admin', category: 'integrations' },
  { type: 'linkedin', label: 'Publication LinkedIn', description: 'Carte + lien, sans scraping', category: 'integrations' },
  { type: 'code', label: 'Code', description: 'Bloc de code non exécuté', category: 'integrations' },
  { type: 'form', label: 'Questionnaire', description: 'Tally, Google Forms, Microsoft Forms', category: 'integrations' },
  { type: 'visio', label: 'Visioconférence', description: 'Zoom, Teams ou Meet', category: 'integrations' },
  { type: 'quiz', label: 'Quiz', description: 'Questions corrigées côté serveur', category: 'pedagogie' },
  { type: 'exercise', label: 'Exercice', description: 'Consigne et correction', category: 'pedagogie' },
  { type: 'assignment', label: 'Dépôt de travail', description: 'Fichier déposé par l’apprenant', category: 'pedagogie' },
  { type: 'checklist', label: 'Checklist', description: 'Tâches à cocher', category: 'pedagogie' },
];

export function isLessonBlockType(value: unknown): value is LessonBlockType {
  return typeof value === 'string' && (LESSON_BLOCK_TYPES as readonly string[]).includes(value);
}

export function newBlockId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return `blk_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function createEmptyBlock(type: LessonBlockType): LessonBlock {
  const id = newBlockId();
  switch (type) {
    case 'heading':
      return { id, type, data: { text: 'Nouveau titre', level: 2, align: 'left' } };
    case 'richtext':
      return { id, type, data: { html: '<p>Saisissez le texte de la leçon.</p>' } };
    case 'callout':
      return { id, type, data: { variant: 'retenir', title: 'À retenir', body: '' } };
    case 'separator':
      return { id, type, data: { style: 'line', spacing: 'md' } };
    case 'accordion':
      return { id, type, data: { items: [{ title: 'Question', body: 'Réponse', open: false }] } };
    case 'table':
      return { id, type, data: { headers: ['Colonne 1', 'Colonne 2'], rows: [['', '']] } };
    case 'link':
      return { id, type, data: { url: '', title: 'Consulter la ressource', description: '', display: 'button', buttonLabel: 'Ouvrir' } };
    case 'button':
      return { id, type, data: { url: '', label: 'Continuer', newTab: true, align: 'left' } };
    case 'pdf':
      return { id, type, data: { url: '', title: 'Document PDF', allowDownload: true } };
    case 'download':
      return { id, type, data: { url: '', label: 'Télécharger le support', description: '', fileName: '' } };
    case 'filelist':
      return { id, type, data: { title: 'Documents', files: [] } };
    case 'image':
      return { id, type, data: { url: '', alt: '', caption: '', align: 'center' } };
    case 'gallery':
      return { id, type, data: { images: [] } };
    case 'youtube':
      return { id, type, data: { url: '', title: '', description: '' } };
    case 'youtube_live':
      return { id, type, data: { url: '', title: '', description: '', startsAt: '', status: 'programme', replayUrl: '' } };
    case 'video':
      return { id, type, data: { url: '', title: '' } };
    case 'audio':
      return { id, type, data: { url: '', title: '', transcript: '', allowDownload: true } };
    case 'slides':
      return { id, type, data: { url: '', title: 'Présentation' } };
    case 'html':
      return { id, type, data: { html: '' } };
    case 'linkedin':
      return { id, type, data: { url: '', title: '', description: '' } };
    case 'code':
      return { id, type, data: { language: 'text', code: '', allowDownload: false } };
    case 'form':
      return { id, type, data: { url: '', title: 'Questionnaire', description: '', buttonLabel: 'Ouvrir le questionnaire', provider: 'google' } };
    case 'visio':
      return { id, type, data: { url: '', title: 'Visioconférence', provider: 'meet', startsAt: '', instructions: '' } };
    case 'quiz':
      return {
        id,
        type,
        data: {
          title: 'Quiz',
          passPercent: 70,
          questions: [{ id: newBlockId(), prompt: 'Question', options: ['Réponse A', 'Réponse B'], correctIndex: 0, explanation: '' }],
        },
      };
    case 'exercise':
      return { id, type, data: { title: 'Exercice', objective: '', duration: '', instructions: '', expected: '', correction: '' } };
    case 'assignment':
      return { id, type, data: { title: 'Dépôt de travail', instructions: '', dueAt: '' } };
    case 'checklist':
      return { id, type, data: { title: 'Checklist', items: [{ id: newBlockId(), label: 'Tâche 1' }] } };
    case 'prompt':
      return {
        id,
        type,
        data: {
          title: 'Prompt IA',
          category: 'Analyse DCE',
          metier: 'Conducteur de travaux',
          level: 'intermediaire',
          objective: '',
          tool: 'ChatGPT',
          documents: '',
          instructions: '',
          prompt: '',
          expected: '',
          example: '',
          vigilance: 'Ne jamais coller de données confidentielles. Relire et valider humainement le résultat.',
          tools: ['ChatGPT', 'Claude'],
        },
      };
    default:
      return { id, type: 'richtext', data: { html: '' } };
  }
}

export function parseBlocks(raw: unknown): LessonBlock[] {
  if (!Array.isArray(raw)) return [];
  const out: LessonBlock[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const rec = item as Record<string, unknown>;
    if (!isLessonBlockType(rec.type)) continue;
    const id = typeof rec.id === 'string' && rec.id ? rec.id : newBlockId();
    const data = rec.data && typeof rec.data === 'object' && !Array.isArray(rec.data)
      ? (rec.data as Record<string, unknown>)
      : {};
    out.push({ id, type: rec.type, hidden: Boolean(rec.hidden), data });
  }
  return out;
}

/** Retire les corrigés avant envoi au navigateur apprenant. */
export function stripBlocksForLearner(blocks: LessonBlock[]): LessonBlock[] {
  return blocks
    .filter((b) => !b.hidden)
    .map((block) => {
      if (block.type === 'exercise') {
        const data = { ...block.data };
        delete data.correction;
        delete data.expected;
        return { ...block, data };
      }
      if (block.type !== 'quiz') return block;
      const questions = Array.isArray(block.data.questions) ? block.data.questions : [];
      return {
        ...block,
        data: {
          ...block.data,
          questions: questions.map((q) => {
            if (!q || typeof q !== 'object') return q;
            const rec = { ...(q as Record<string, unknown>) };
            delete rec.correctIndex;
            delete rec.explanation;
            return rec;
          }),
        },
      };
    });
}

export function youtubeIdFromBlock(block: LessonBlock): string | null {
  if (block.type !== 'youtube' && block.type !== 'youtube_live') return null;
  return extractYouTubeVideoId(String(block.data.url ?? ''));
}

export function slugifyGoogleSlides(url: string): string | null {
  try {
    const u = new URL(url);
    if (!u.hostname.includes('docs.google.com')) return null;
    const parts = u.pathname.split('/').filter(Boolean);
    const d = parts.indexOf('d');
    if (d >= 0 && parts[d + 1]) return parts[d + 1];
    const e = parts.indexOf('e');
    if (parts.includes('presentation') && e >= 0 && parts[e + 1]) return parts[e + 1];
  } catch {
    return null;
  }
  return null;
}

export function isAllowedExternalUrl(raw: string): boolean {
  const value = raw.trim();
  if (!value) return false;
  if (value.startsWith('/') && !value.startsWith('//')) return true;
  try {
    const u = new URL(value);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}
