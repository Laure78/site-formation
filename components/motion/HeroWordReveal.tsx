'use client';

import { motion, useReducedMotion } from 'framer-motion';

type HeroWordRevealProps = {
  text: string;
  /** Délai de base (secondes) avant le premier mot. */
  delay?: number;
  /** Décalage entre chaque mot (secondes). Défaut : 0,06 s. */
  stagger?: number;
  className?: string;
  /** Classe appliquée aux mots (ex. accent bleu). */
  wordClassName?: string;
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Animation d’entrée mot par mot — opacity + translateY uniquement (pas de CLS).
 * Remplace l’ancienne animation CSS `ofc-hero-word-enter`.
 */
export function HeroWordReveal({
  text,
  delay = 0,
  stagger = 0.06,
  className = '',
  wordClassName = '',
}: HeroWordRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.trim().split(/\s+/).filter(Boolean);

  if (prefersReducedMotion) {
    return (
      <span className={className || undefined}>
        {words.map((word, index) => (
          <span key={`${index}-${word}`} className={wordClassName || undefined}>
            {word}
            {index < words.length - 1 ? '\u00a0' : null}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span className={className || undefined}>
      {words.map((word, index) => (
        <span
          key={`${index}-${word}`}
          className="inline-block overflow-hidden align-bottom"
          style={{ marginInlineEnd: index < words.length - 1 ? '0.28em' : undefined }}
        >
          <motion.span
            className={`inline-block ${wordClassName}`.trim()}
            initial={{ opacity: 0, y: '0.35em' }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              ease: EASE,
              delay: delay + index * stagger,
            }}
          >
            {word}
          </motion.span>
          {/* Espace texte pour crawlers / lecteurs d’écran (le margin CSS seul ne suffit pas). */}
          {index < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </span>
  );
}
