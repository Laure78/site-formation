import { unzipSync, strFromU8 } from 'fflate';
import mammoth from 'mammoth';
import { anonymizeSupportLabel, type LmsSupportItem } from '@/lib/lms-supports-display';

export type SupportPreview =
  | { kind: 'pdf' }
  | { kind: 'html'; html: string }
  | { kind: 'table'; sheetName: string; rows: string[][] }
  | { kind: 'archive'; files: { name: string; size: number }[] }
  | { kind: 'none'; message: string };

function sanitizePreviewHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/<iframe[\s\S]*?>[\s\S]*?<\/iframe>/gi, '')
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/javascript:/gi, '');
}

function decodeXml(value: string): string {
  return value
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex: string) =>
      String.fromCodePoint(Number.parseInt(hex, 16))
    )
    .replace(/&#(\d+);/g, (_, dec: string) => String.fromCodePoint(Number(dec)))
    .replace(/&amp;/g, '&');
}

function parseSharedStrings(xml: string): string[] {
  const out: string[] = [];
  const siRe = /<si\b[^>]*>([\s\S]*?)<\/si>/g;
  let m: RegExpExecArray | null;
  while ((m = siRe.exec(xml))) {
    const texts = [...m[1].matchAll(/<t\b[^>]*>([\s\S]*?)<\/t>/g)].map((t) => decodeXml(t[1]));
    out.push(texts.join(''));
  }
  return out;
}

function colIndex(cellRef: string): number {
  const letters = cellRef.replace(/[0-9]/g, '');
  let n = 0;
  for (const ch of letters) n = n * 26 + (ch.charCodeAt(0) - 64);
  return Math.max(0, n - 1);
}

function parseSheetRows(xml: string, shared: string[], maxRows = 80, maxCols = 12): string[][] {
  const rows: string[][] = [];
  const rowRe = /<row\b[^>]*>([\s\S]*?)<\/row>/g;
  let rowMatch: RegExpExecArray | null;
  while ((rowMatch = rowRe.exec(xml)) && rows.length < maxRows) {
    const cells: string[] = [];
    const cellRe = /<c\b([^>]*)>([\s\S]*?)<\/c>/g;
    let cellMatch: RegExpExecArray | null;
    while ((cellMatch = cellRe.exec(rowMatch[1]))) {
      const attrs = cellMatch[1];
      const inner = cellMatch[2];
      const ref = /r="([A-Z]+[0-9]+)"/.exec(attrs)?.[1] ?? '';
      const type = /t="([^"]+)"/.exec(attrs)?.[1] ?? '';
      const idx = ref ? colIndex(ref) : cells.length;
      if (idx >= maxCols) continue;
      let value = '';
      if (type === 's') {
        const v = /<v\b[^>]*>([\s\S]*?)<\/v>/.exec(inner)?.[1] ?? '';
        value = shared[Number(v)] ?? '';
      } else if (type === 'inlineStr') {
        value = decodeXml(/<t\b[^>]*>([\s\S]*?)<\/t>/.exec(inner)?.[1] ?? '');
      } else {
        value = decodeXml(/<v\b[^>]*>([\s\S]*?)<\/v>/.exec(inner)?.[1] ?? '');
      }
      while (cells.length < idx) cells.push('');
      cells[idx] = value;
    }
    if (cells.some((c) => c.trim())) rows.push(cells);
  }
  return rows;
}

function previewXlsx(buffer: Buffer): SupportPreview {
  const files = unzipSync(new Uint8Array(buffer));
  const sharedXml = files['xl/sharedStrings.xml']
    ? strFromU8(files['xl/sharedStrings.xml'])
    : '';
  const shared = sharedXml ? parseSharedStrings(sharedXml) : [];
  const sheetName =
    Object.keys(files).find((k) => /^xl\/worksheets\/sheet1\.xml$/i.test(k)) ??
    Object.keys(files).find((k) => /^xl\/worksheets\/sheet\d+\.xml$/i.test(k));
  if (!sheetName || !files[sheetName]) {
    return { kind: 'none', message: 'Aperçu Excel indisponible. Téléchargez le fichier.' };
  }
  const rows = parseSheetRows(strFromU8(files[sheetName]), shared);
  if (rows.length === 0) {
    return { kind: 'none', message: 'Feuille vide. Téléchargez le fichier pour l’ouvrir.' };
  }
  return { kind: 'table', sheetName: 'Feuille 1', rows };
}

function previewArchive(buffer: Buffer): SupportPreview {
  const files = unzipSync(new Uint8Array(buffer));
  const list = Object.entries(files)
    .filter(([name]) => !name.endsWith('/'))
    .map(([name, data]) => ({ name: anonymizeSupportLabel(name), size: data.byteLength }))
    .sort((a, b) => a.name.localeCompare(b.name, 'fr'));
  return { kind: 'archive', files: list.slice(0, 200) };
}

export async function buildSupportPreview(
  item: LmsSupportItem,
  buffer: Buffer
): Promise<SupportPreview> {
  try {
    if (item.ext === 'pdf') return { kind: 'pdf' };
    if (item.ext === 'docx') {
      const result = await mammoth.convertToHtml({ buffer });
      const html = sanitizePreviewHtml(result.value?.trim() ?? '');
      if (!html) {
        return { kind: 'none', message: 'Aperçu Word indisponible. Téléchargez le fichier.' };
      }
      return { kind: 'html', html };
    }
    if (item.ext === 'xlsx' || item.ext === 'xls') {
      if (item.ext === 'xls') {
        return { kind: 'none', message: 'Aperçu .xls indisponible. Téléchargez le fichier.' };
      }
      return previewXlsx(buffer);
    }
    if (item.ext === 'zip' || item.ext === 'plugin') {
      return previewArchive(buffer);
    }
    return { kind: 'none', message: 'Aperçu indisponible pour ce type de fichier.' };
  } catch {
    return { kind: 'none', message: 'Impossible de prévisualiser ce fichier. Téléchargez-le.' };
  }
}
