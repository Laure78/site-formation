'use client';

import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  useInView,
} from 'framer-motion';
import { METHODE_SECTION } from '@/data/methode';
import styles from './AccueilMethodeSection.module.css';

function MethodeStep({
  step,
  index,
  total,
  reduceMotion,
}: {
  step: (typeof METHODE_SECTION.steps)[number];
  index: number;
  total: number;
  reduceMotion: boolean | null;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { amount: 0.55, once: false });
  const active = reduceMotion || inView;
  const isLast = index === total - 1;

  return (
    <motion.li
      ref={ref}
      className={`${styles.step} ${isLast ? styles.stepLast : ''} ${active ? styles.stepActive : styles.stepMuted}`}
      animate={
        reduceMotion
          ? { opacity: 1 }
          : { opacity: active ? 1 : 0.4 }
      }
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.rail}>
        <span className={styles.dot} aria-hidden>
          {step.id}
        </span>
      </div>
      <div className={styles.card}>
        <p className={styles.stepIndex}>Étape {step.id}</p>
        <h3 className={styles.stepTitle}>{step.title}</h3>
        <p className={styles.stepBody}>{step.body}</p>
      </div>
    </motion.li>
  );
}

/** Frise méthode — ligne qui se remplit au scroll, dernière étape en fond bleu. */
export function AccueilMethodeSection() {
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 0.7', 'end 0.35'],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      className={styles.section}
      id="accueil-methode"
      aria-labelledby="accueil-methode-heading"
    >
      <div className={styles.inner}>
        <p className={styles.eyebrow}>{METHODE_SECTION.eyebrow}</p>
        <h2 id="accueil-methode-heading" className={styles.title}>
          {METHODE_SECTION.title}
        </h2>

        <div ref={trackRef} className={styles.track}>
          <div className={styles.lineTrack} aria-hidden>
            <div className={styles.lineBase} />
            {reduceMotion ? (
              <div className={`${styles.lineFill} ${styles.lineFillFull}`} />
            ) : (
              <motion.div className={styles.lineFill} style={{ scaleY, originY: 0 }} />
            )}
          </div>

          <ol className={styles.steps}>
            {METHODE_SECTION.steps.map((step, index) => (
              <MethodeStep
                key={step.id}
                step={step}
                index={index}
                total={METHODE_SECTION.steps.length}
                reduceMotion={reduceMotion}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
