'use client';

import {
  Children,
  createElement,
  isValidElement,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';

type RevealTag =
  | 'div'
  | 'section'
  | 'article'
  | 'li'
  | 'ul'
  | 'ol'
  | 'span'
  | 'aside'
  | 'header'
  | 'footer'
  | 'figure';

const EASE_REVEAL: [number, number, number, number] = [0.22, 1, 0.36, 1];
const DEFAULT_DISTANCE = 12;
const DEFAULT_DURATION = 0.35;

/**
 * `delay` historique = millisecondes (ex. `delay={80}`).
 * Valeurs ≤ 5 sont traitées comme des secondes (API Framer Motion).
 */
function normalizeDelaySeconds(delay: number | undefined): number {
  if (delay == null || delay === 0) return 0;
  return delay <= 5 ? delay : delay / 1000;
}

export type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Élément HTML enveloppant (défaut : `div`). */
  as?: RevealTag;
  /**
   * Délai avant transition.
   * — Historique : millisecondes (`80` → 0,08 s).
   * — Ou secondes si ≤ 5 (`0.08`).
   */
  delay?: number;
  /**
   * Décalage stagger transmis aux enfants motion (secondes).
   * Utile si ce Reveal enveloppe une grille de `motion` enfants.
   */
  stagger?: number;
  /** Décalage vertical initial en px (transform uniquement). Défaut : 24. */
  distance?: number;
  /** @deprecated Préférer `viewport.amount` via amount — conservé pour compat. */
  threshold?: number;
  /** Portion visible pour déclencher (0–1). Défaut : 0.2. */
  amount?: number;
  rootMargin?: string;
} & Omit<HTMLAttributes<HTMLElement>, 'children' | 'className' | 'onDrag' | 'onDragStart' | 'onDragEnd'>;

export type RevealGroupProps = {
  children: ReactNode;
  className?: string;
  /** Écart entre chaque enfant (ms) — API historique. */
  staggerMs?: number;
  /** Écart entre chaque enfant (secondes) — API refonte. */
  stagger?: number;
  distance?: number;
  threshold?: number;
  amount?: number;
  rootMargin?: string;
  as?: RevealTag;
  /** Élément HTML de chaque enfant (ex. `li` dans un `ul`). */
  itemAs?: RevealTag;
};

const motionTags = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  li: motion.li,
  ul: motion.ul,
  ol: motion.ol,
  span: motion.span,
  aside: motion.aside,
  header: motion.header,
  footer: motion.footer,
  figure: motion.figure,
} as const;

/**
 * Apparition au défilement (translation légère, contenu déjà visible).
 *
 * - `once: true`, `amount: 0.2`
 * - `prefers-reduced-motion` → pas d’animation, contenu visible
 * - Pas d’opacity 0 : le hero reste lisible sans attendre JavaScript
 */
export function Reveal({
  children,
  className = '',
  as = 'div',
  delay = 0,
  stagger,
  distance = DEFAULT_DISTANCE,
  threshold,
  amount = 0.2,
  rootMargin,
  style,
  ...rest
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  // Union des tags : un seul type d’appel (sinon `as="li"` casse le typecheck Next).
  const MotionTag = (motionTags[as] ?? motion.div) as typeof motion.div;
  const delaySec = normalizeDelaySeconds(delay);
  const viewportAmount = threshold ?? amount;

  if (prefersReducedMotion) {
    return createElement(
      as,
      {
        className: className.trim() || undefined,
        style,
        ...rest,
      },
      children,
    );
  }

  const transition = {
    duration: DEFAULT_DURATION,
    ease: EASE_REVEAL,
    delay: delaySec,
    ...(stagger != null
      ? {
          staggerChildren: stagger,
        }
      : null),
  };

  const motionProps = {
    className: className.trim() || undefined,
    style,
    initial: { opacity: 1, y: Math.min(distance, 12) },
    whileInView: { opacity: 1, y: 0 },
    viewport: {
      once: true,
      amount: viewportAmount,
      ...(rootMargin ? { margin: rootMargin } : null),
    },
    transition,
    ...rest,
  } as HTMLMotionProps<'div'>;

  return <MotionTag {...motionProps}>{children}</MotionTag>;
}

/** Enveloppe chaque enfant direct dans un `<Reveal>` avec stagger progressif. */
export function RevealGroup({
  children,
  className = '',
  staggerMs,
  stagger,
  distance = DEFAULT_DISTANCE,
  threshold,
  amount,
  rootMargin,
  as = 'div',
  itemAs,
}: RevealGroupProps) {
  const items = Children.toArray(children).filter(Boolean);
  const childAs = itemAs ?? as;
  const stepSec =
    stagger != null ? stagger : staggerMs != null ? staggerMs / 1000 : 0.06;

  return createElement(
    as,
    { className: className.trim() || undefined, 'data-reveal-group': true },
    items.map((child, index) => {
      const key = isValidElement(child) && child.key != null ? String(child.key) : index;
      return (
        <Reveal
          key={key}
          as={childAs}
          delay={stepSec * index}
          distance={distance}
          threshold={threshold}
          amount={amount}
          rootMargin={rootMargin}
        >
          {child}
        </Reveal>
      );
    }),
  );
}
