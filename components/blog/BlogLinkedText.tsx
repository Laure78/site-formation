import Link from 'next/link';
import type { ReactNode } from 'react';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';

const INTERNAL_MD_LINK = /\[([^\]]+)\]\((\/[^)\s]+)\)/g;

/** Paragraphe blog : liens internes `[texte](/chemin)` rendus avec next/link, même onglet. */
export function BlogLinkedText({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  const re = new RegExp(INTERNAL_MD_LINK.source, 'g');

  while ((match = re.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    nodes.push(
      <Link key={`${match[2]}-${match.index}`} href={match[2]} className={OFC_LINK}>
        {match[1]}
      </Link>,
    );
    lastIndex = match.index + match[0].length;
  }

  if (nodes.length === 0) return text;
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}
