/**
 * Contrôle du type réel d’un fichier (magic bytes), indépendant de l’extension
 * et du Content-Type déclaré par le navigateur.
 */

const JPEG = [0xff, 0xd8, 0xff];
const PNG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const GIF87 = [0x47, 0x49, 0x46, 0x38, 0x37, 0x61];
const GIF89 = [0x47, 0x49, 0x46, 0x38, 0x39, 0x61];
const PDF = [0x25, 0x50, 0x44, 0x46]; // %PDF
const ZIP = [0x50, 0x4b]; // docx = zip
const OLE = [0xd0, 0xcf, 0x11, 0xe0]; // .doc
const RIFF = [0x52, 0x49, 0x46, 0x46];
const WEBM = [0x1a, 0x45, 0xdf, 0xa3];

function startsWith(buf: Uint8Array, sig: number[], offset = 0): boolean {
  if (buf.length < offset + sig.length) return false;
  return sig.every((b, i) => buf[offset + i] === b);
}

function asciiAt(buf: Uint8Array, offset: number, text: string): boolean {
  if (buf.length < offset + text.length) return false;
  for (let i = 0; i < text.length; i++) {
    if (buf[offset + i] !== text.charCodeAt(i)) return false;
  }
  return true;
}

function looksLikeHtmlOrSvg(buf: Uint8Array): boolean {
  const head = new TextDecoder('utf-8', { fatal: false })
    .decode(buf.slice(0, 256))
    .trim()
    .toLowerCase();
  return (
    head.startsWith('<!doctype html') ||
    head.startsWith('<html') ||
    head.startsWith('<svg') ||
    head.startsWith('<?xml') ||
    head.includes('<script')
  );
}

function isProbablyText(buf: Uint8Array): boolean {
  const sample = buf.slice(0, 512);
  if (sample.length === 0) return false;
  let suspicious = 0;
  for (const b of sample) {
    if (b === 0) return false;
    if (b < 0x09 || (b > 0x0d && b < 0x20)) suspicious += 1;
  }
  return suspicious / sample.length < 0.05;
}

function isMp4(buf: Uint8Array): boolean {
  return asciiAt(buf, 4, 'ftyp');
}

function isWebp(buf: Uint8Array): boolean {
  return startsWith(buf, RIFF) && asciiAt(buf, 8, 'WEBP');
}

export function fileMatchesDeclaredType(ext: string, bytes: ArrayBuffer | Uint8Array): boolean {
  const buf = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  if (buf.length < 4) return false;
  if (looksLikeHtmlOrSvg(buf)) return false;

  switch (ext) {
    case 'jpg':
    case 'jpeg':
      return startsWith(buf, JPEG);
    case 'png':
      return startsWith(buf, PNG);
    case 'gif':
      return startsWith(buf, GIF87) || startsWith(buf, GIF89);
    case 'webp':
      return isWebp(buf);
    case 'pdf':
      return startsWith(buf, PDF);
    case 'docx':
    case 'xlsx':
    case 'pptx':
    case 'zip':
      return startsWith(buf, ZIP);
    case 'doc':
      return startsWith(buf, OLE);
    case 'txt':
    case 'csv':
      return isProbablyText(buf);
    case 'mp4':
      return isMp4(buf);
    case 'webm':
      return startsWith(buf, WEBM);
    case 'mp3':
      return asciiAt(buf, 0, 'ID3') || (buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0);
    case 'wav':
      return startsWith(buf, RIFF) && asciiAt(buf, 8, 'WAVE');
    case 'ogg':
      return asciiAt(buf, 0, 'OggS');
    default:
      return false;
  }
}
