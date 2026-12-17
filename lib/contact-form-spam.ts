/**
 * Antispam formulaire contact (côté serveur).
 * Réponse silencieuse côté action : même message de succès pour ne pas entraîner les bots.
 */

/** Liens explicites uniquement (évite les faux positifs type « v2.0 » ou emails). */
const URL_PATTERN =
  /(?:https?:\/\/|www\.)[^\s<>"'()]+|\b[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z]{2,24}){1,3}(?:\/[^\s<>"'()]*)?/gi;

const ALLOWED_MENTION_HOSTS = new Set([
  'laureolivie.fr',
  'www.laureolivie.fr',
  'calendly.com',
  'constructys.fr',
  'www.constructys.fr',
  'opco-atlas.fr',
  'www.opco-atlas.fr',
]);

/** Domaines / TLD typiques des campagnes spam (hors sites OFC légitimes). */
const SUSPICIOUS_HOST_PATTERN =
  /\b(?:exampletest|bit\.ly|tinyurl|t\.co|goo\.gl|ow\.ly|is\.gd|cutt\.ly|rebrand\.ly|blogspot|wordpress\.com|wixsite|weebly|godaddysites)\b/i;

/**
 * Domaines e-mail connus pour de la prospection commerciale via le formulaire
 * (pas des demandes de formation). Blocage dur.
 */
const BLOCKED_EMAIL_DOMAINS = new Set([
  'easycontactsolution.fr',
]);

const PROMO_PHRASE_PATTERNS: RegExp[] = [
  /\bwe invite you\b/i,
  /\bgrab this chance\b/i,
  /\bready to be with you\b/i,
  /\bclick here\b/i,
  /\bvisit (?:our|my) (?:website|site|page)\b/i,
  /\bmake money\b/i,
  /\bfree trial\b/i,
  /\bact now\b/i,
  /\blimited (?:time|offer)\b/i,
  /\bearn \$?\d+/i,
  /\bseo (?:service|services|ranking)\b/i,
  /\bbacklinks?\b/i,
  /\bcrypto(?:currency)?\b/i,
  /\bcasino\b/i,
  /\bpills?\b/i,
  /\bviagra\b/i,
  /\bcialis\b/i,
  /<<<|>>>/,
  /->\s*https?:\/\//i,
  // Prospection B2B / génération de leads (FR) — ex. Easy Contact Solution
  /\b(?:\d+\s+)?leads?\s+(?:test\s+)?gratuits?\b/i,
  /\bleads?\s+test\b/i,
  /\bg[eé]n[eé]ration\s+de\s+leads?\b/i,
  /\bfichiers?\s+(?:b2b|de\s+d[eé]cideurs)\b/i,
  /\bsans\s+engagement\b.*\bleads?\b|\bleads?\b.*\bsans\s+engagement\b/i,
  /\bdirection\s+commerciale\s*\/\s*partenariats\b/i,
  /\bmettre\s+en\s+relation\s+avec\s+votre\s+direction\b/i,
];

const ENGLISH_STOPWORDS = new Set([
  'the',
  'and',
  'you',
  'your',
  'we',
  'our',
  'are',
  'is',
  'this',
  'that',
  'with',
  'for',
  'from',
  'have',
  'will',
  'can',
  'please',
  'sincerely',
  'invite',
  'chance',
  'ready',
  'open',
  'click',
  'here',
  'website',
  'offer',
]);

const FRENCH_HINTS = new Set([
  'formation',
  'devis',
  'équipe',
  'equipe',
  'besoin',
  'entreprise',
  'chantier',
  'bonjour',
  'merci',
  'souhaite',
  'souhaitons',
  'session',
  'intra',
  'inter',
  'participants',
  'opco',
  'constructys',
  'btp',
  'paris',
  'ile',
  'île',
  'france',
  'nous',
  'notre',
  'vos',
  'votre',
  'pour',
  'avec',
  'dans',
  'une',
  'des',
  'les',
  'sur',
]);

/** Fenêtre anti-bot : trop rapide ou horodatage absurde. */
export const CONTACT_SPAM_MIN_SUBMIT_MS = 4_000;
export const CONTACT_SPAM_MAX_SUBMIT_MS = 24 * 60 * 60_000;

export type ContactSpamInput = {
  name: string;
  email: string;
  company: string;
  message: string;
  phone?: string;
  participants?: string;
  website?: string;
  /** Second honeypot éventuel. */
  fax?: string;
  formStartedAt?: number;
};

export type ContactSpamVerdict = {
  isSpam: boolean;
  /** Code interne pour logs uniquement — ne jamais exposer au client. */
  reason: string;
  score: number;
};

function countMatches(text: string, patterns: RegExp[]): number {
  let n = 0;
  for (const re of patterns) {
    if (re.test(text)) n += 1;
  }
  return n;
}

function normalizeHostCandidate(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, 'www.')
    .replace(/[.,;:!?)]+$/, '')
    .split('/')[0]
    ?.split('?')[0] ?? '';
}

function extractUrls(text: string): string[] {
  const matches = text.match(URL_PATTERN) ?? [];
  const out: string[] = [];
  for (const raw of matches) {
    const trimmed = raw.trim();
    // Ignorer les fragments type email (déjà captés après @)
    if (/^[^\s@]+@[^\s@]+$/.test(trimmed)) continue;
    const host = normalizeHostCandidate(trimmed);
    if (!host || !host.includes('.')) continue;
    const hostNoWww = host.replace(/^www\./, '');
    if (ALLOWED_MENTION_HOSTS.has(host) || ALLOWED_MENTION_HOSTS.has(hostNoWww)) continue;
    // Domaine nu : exiger un TLD « web » courant pour limiter les faux positifs
    if (!/^https?:\/\//i.test(trimmed) && !/^www\./i.test(trimmed)) {
      if (!/\.(?:com|net|org|info|biz|xyz|site|online|top|club|icu|cfd|sbs|shop|store|click|link|live|app|io|co|uk|us|ru|cn|tk|ml|ga|cf|gq)(?:\/|$)/i.test(trimmed)) {
        continue;
      }
    }
    out.push(trimmed);
  }
  return out;
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/[^a-z0-9àâäéèêëïîôùûüç]+/i)
    .filter((w) => w.length >= 2);
}

function englishBiasScore(message: string): number {
  const tokens = tokenize(message);
  if (tokens.length < 6) return 0;
  let en = 0;
  let fr = 0;
  for (const t of tokens) {
    if (ENGLISH_STOPWORDS.has(t)) en += 1;
    if (FRENCH_HINTS.has(t)) fr += 1;
  }
  if (en >= 4 && en > fr * 2) return 3;
  if (en >= 3 && fr === 0) return 2;
  return 0;
}

function participantsLookSpam(raw: string | undefined): boolean {
  if (!raw?.trim()) return false;
  const n = Number.parseInt(raw.trim().replace(/\s/g, ''), 10);
  if (!Number.isFinite(n)) return false;
  // Formulaire UI : max 50 ; 73 = signal spam typique
  return n > 50 || n < 0;
}

function phoneLooksForeignSpam(phone: string | undefined): boolean {
  if (!phone?.trim()) return false;
  const digits = phone.replace(/[^\d+]/g, '');
  // Indicatif US/CA (+1) ou autre hors FR/UE proche, sans 0/33 français
  if (/^\+1\d{10,}$/.test(digits)) return true;
  if (/^\+(?!33)\d{10,}$/.test(digits) && !digits.startsWith('+32') && !digits.startsWith('+41')) {
    // Soft : beaucoup de vrais prospects FR ; on ne bloque que +1 et numéros très longs non FR
    return /^\+1/.test(digits);
  }
  return false;
}

/**
 * Évalue un envoi contact. Score ≥ 4 → spam (seuil calibré sur le spam EY / exampletest).
 */
function emailDomain(email: string): string {
  const at = email.lastIndexOf('@');
  if (at < 0) return '';
  return email
    .slice(at + 1)
    .trim()
    .toLowerCase()
    .replace(/\.+$/, '');
}

export function assessContactFormSpam(input: ContactSpamInput): ContactSpamVerdict {
  let score = 0;
  const reasons: string[] = [];

  if (input.website?.trim()) {
    return { isSpam: true, reason: 'honeypot_website', score: 10 };
  }
  if (input.fax?.trim()) {
    return { isSpam: true, reason: 'honeypot_fax', score: 10 };
  }

  const domain = emailDomain(input.email);
  if (domain && BLOCKED_EMAIL_DOMAINS.has(domain)) {
    return { isSpam: true, reason: 'blocked_email_domain', score: 10 };
  }

  const now = Date.now();
  if (input.formStartedAt == null || !Number.isFinite(input.formStartedAt)) {
    score += 2;
    reasons.push('missing_started_at');
  } else {
    const elapsed = now - input.formStartedAt;
    if (elapsed < CONTACT_SPAM_MIN_SUBMIT_MS) {
      return { isSpam: true, reason: 'too_fast', score: 10 };
    }
    if (elapsed > CONTACT_SPAM_MAX_SUBMIT_MS || elapsed < 0) {
      score += 3;
      reasons.push('absurd_started_at');
    }
  }

  const message = input.message?.trim() ?? '';
  const urls = extractUrls(message);
  if (urls.length >= 1) {
    score += 4;
    reasons.push('url_in_message');
  }
  if (urls.length >= 2) {
    score += 2;
    reasons.push('multiple_urls');
  }
  if (SUSPICIOUS_HOST_PATTERN.test(message)) {
    score += 3;
    reasons.push('suspicious_host');
  }

  const promoHits = countMatches(message, PROMO_PHRASE_PATTERNS);
  if (promoHits >= 1) {
    score += 3 + Math.min(promoHits - 1, 2);
    reasons.push(`promo_phrases:${promoHits}`);
  }

  const enBias = englishBiasScore(message);
  if (enBias > 0) {
    score += enBias;
    reasons.push(`english_bias:${enBias}`);
  }

  if (participantsLookSpam(input.participants)) {
    score += 2;
    reasons.push('participants_out_of_range');
  }

  if (phoneLooksForeignSpam(input.phone)) {
    score += 2;
    reasons.push('foreign_phone');
  }

  // Nom / email très décorrélés + message spam : signal faible additionnel
  const localPart = input.email.split('@')[0]?.toLowerCase() ?? '';
  const nameCompact = input.name.toLowerCase().replace(/[^a-z]/g, '');
  if (
    nameCompact.length >= 4 &&
    localPart.length >= 4 &&
    !localPart.includes(nameCompact.slice(0, 4)) &&
    !nameCompact.includes(localPart.slice(0, 4)) &&
    score >= 3
  ) {
    score += 1;
    reasons.push('name_email_mismatch');
  }

  const isSpam = score >= 4;
  return {
    isSpam,
    reason: reasons.join('|') || 'clean',
    score,
  };
}
