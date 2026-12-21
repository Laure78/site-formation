/**
 * Nettoyage HTML d’aperçu (Word → HTML). Allowlist de balises, pas de script.
 * Les aperçus sont ensuite injectés via dangerouslySetInnerHTML.
 */

const ALLOWED_TAGS = new Set([
  'p',
  'br',
  'strong',
  'b',
  'em',
  'i',
  'u',
  'ul',
  'ol',
  'li',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'table',
  'thead',
  'tbody',
  'tr',
  'th',
  'td',
  'blockquote',
  'pre',
  'code',
  'span',
  'div',
  'a',
  'img',
  'hr',
  'sup',
  'sub',
]);

const VOID_TAGS = new Set(['br', 'hr', 'img']);

function decodeBasicEntities(value: string): string {
  return value
    .replace(/&nbsp;/gi, ' ')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&amp;/gi, '&');
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function safeUrl(raw: string, allowDataImage: boolean): string | null {
  const value = decodeBasicEntities(raw).trim();
  if (!value) return null;
  const lower = value.toLowerCase();
  if (lower.startsWith('javascript:') || lower.startsWith('vbscript:') || lower.startsWith('data:text')) {
    return null;
  }
  if (allowDataImage && /^data:image\/(png|jpeg|jpg|gif|webp);base64,/i.test(value)) {
    return value;
  }
  if (value.startsWith('/') && !value.startsWith('//')) return value;
  if (/^https?:\/\//i.test(value)) return value;
  if (value.startsWith('#')) return value;
  return null;
}

function sanitizeAttributes(tag: string, rawAttrs: string): string {
  const attrs: string[] = [];
  const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(rawAttrs))) {
    const name = m[1].toLowerCase();
    const value = m[3] ?? m[4] ?? m[5] ?? '';
    if (name.startsWith('on') || name === 'style' || name === 'srcdoc' || name === 'formaction') {
      continue;
    }
    if (tag === 'a' && name === 'href') {
      const href = safeUrl(value, false);
      if (href) {
        attrs.push(`href="${escapeAttr(href)}"`);
        attrs.push('rel="noopener noreferrer"');
      }
      continue;
    }
    if (tag === 'img' && name === 'src') {
      const src = safeUrl(value, true);
      if (src) attrs.push(`src="${escapeAttr(src)}"`);
      continue;
    }
    if (tag === 'img' && (name === 'alt' || name === 'width' || name === 'height')) {
      attrs.push(`${name}="${escapeAttr(value)}"`);
      continue;
    }
    if ((tag === 'td' || tag === 'th') && (name === 'colspan' || name === 'rowspan')) {
      if (/^\d{1,3}$/.test(value)) attrs.push(`${name}="${value}"`);
    }
  }
  return attrs.length ? ` ${attrs.join(' ')}` : '';
}

export function sanitizePreviewHtml(html: string): string {
  const withoutDangerousBlocks = html
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, '')
    .replace(/<iframe[\s\S]*?>[\s\S]*?<\/iframe>/gi, '')
    .replace(/<object[\s\S]*?>[\s\S]*?<\/object>/gi, '')
    .replace(/<embed[\s\S]*?>/gi, '')
    .replace(/<svg[\s\S]*?>[\s\S]*?<\/svg>/gi, '')
    .replace(/<math[\s\S]*?>[\s\S]*?<\/math>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '');

  return withoutDangerousBlocks.replace(
    /<\/?([a-zA-Z][a-zA-Z0-9]*)\b([^>]*)\/?>/g,
    (full, rawTag: string, rawAttrs: string) => {
      const tag = rawTag.toLowerCase();
      const closing = full.startsWith('</');
      if (!ALLOWED_TAGS.has(tag)) return '';
      if (closing) return VOID_TAGS.has(tag) ? '' : `</${tag}>`;
      const selfClosing = VOID_TAGS.has(tag) || full.endsWith('/>');
      const attrs = sanitizeAttributes(tag, rawAttrs ?? '');
      return selfClosing ? `<${tag}${attrs} />` : `<${tag}${attrs}>`;
    }
  );
}
