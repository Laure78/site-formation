import type { ReactNode } from 'react';

type EnBrefProps = {
  text?: string;
  children?: ReactNode;
  className?: string;
  id?: string;
};

/**
 * @deprecated Bloc « En bref » retiré du site (règle supprimer-en-bref).
 * Conservé pour ne pas casser les imports ; ne rend plus rien.
 */
export function EnBref(_props: EnBrefProps) {
  return null;
}
