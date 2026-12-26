'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react';
import { Check, Pause, Play, Search } from 'lucide-react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import styles from './AnimationDocumentsBTP.module.css';

const SCENE_MS = 8000;
const LOOP_MS = 24000;
const TYPE_END = 1800;
const CARD_IN_END = 2500;
const FILL_END = 4500;
const REVIEW_END = 7300;

const SCENES = [
  {
    request: 'Rédige le compte rendu de chantier',
    cardTitle: 'Compte rendu de chantier',
    waiting: 'Rédaction en cours',
    done: 'Relu par le conducteur de travaux',
  },
  {
    request: 'Analyse ce DCE',
    cardTitle: 'Synthèse du DCE',
    waiting: 'Analyse en cours',
    done: 'Vérifié par le chargé d’affaires',
  },
  {
    request: 'Prépare la trame du CCTP',
    cardTitle: 'CCTP, lot menuiseries',
    waiting: 'Rédaction en cours',
    done: 'Relu par le maître d’œuvre',
  },
] as const;

const BADGE_SIZER = 'Relu par le conducteur de travaux';

type DecorKind = 'lines' | 'table' | 'checks';

type DecorCard = {
  title: string;
  kind: DecorKind;
};

const COLUMNS: DecorCard[][] = [
  [
    { title: 'Compte rendu de chantier', kind: 'lines' },
    { title: 'Devis', kind: 'table' },
    { title: 'DCE', kind: 'lines' },
    { title: 'CCTP', kind: 'checks' },
  ],
  [
    { title: 'Mémoire technique', kind: 'lines' },
    { title: 'Planning', kind: 'table' },
    { title: 'DOE', kind: 'checks' },
    { title: 'PPSPS', kind: 'lines' },
  ],
  [
    { title: 'CCTP', kind: 'table' },
    { title: 'Compte rendu de chantier', kind: 'checks' },
    { title: 'Planning', kind: 'lines' },
    { title: 'DCE', kind: 'table' },
  ],
];

function subscribeNoop() {
  return () => {};
}

function useIsClient() {
  return useSyncExternalStore(subscribeNoop, () => true, () => false);
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function easeOut(value: number) {
  return 1 - (1 - value) ** 2;
}

function DecorDocument({ card }: { card: DecorCard }) {
  return (
    <article className={styles.decorCard}>
      <p className={styles.decorTitle}>{card.title}</p>
      {card.kind === 'lines' ? (
        <>
          <span className={`${styles.line} ${styles.lineMid}`} />
          <span className={`${styles.line} ${styles.lineShort}`} />
          <span className={`${styles.line} ${styles.lineMid}`} />
        </>
      ) : null}
      {card.kind === 'table' ? (
        <div className={styles.table}>
          <span className={`${styles.cell} ${styles.cellHead}`} />
          <span className={`${styles.cell} ${styles.cellHead}`} />
          <span className={`${styles.cell} ${styles.cellHead}`} />
          <span className={styles.cell} />
          <span className={styles.cell} />
          <span className={styles.cell} />
          <span className={styles.cell} />
          <span className={styles.cell} />
          <span className={styles.cell} />
        </div>
      ) : null}
      {card.kind === 'checks' ? (
        <>
          <div className={styles.checkRow}>
            <span className={`${styles.box} ${styles.boxOn}`} />
            <span className={styles.checkLine} />
          </div>
          <div className={styles.checkRow}>
            <span className={styles.box} />
            <span className={styles.checkLine} />
          </div>
          <div className={styles.checkRow}>
            <span className={`${styles.box} ${styles.boxOn}`} />
            <span className={styles.checkLine} />
          </div>
        </>
      ) : null}
    </article>
  );
}

function ColumnTrack({
  cards,
  reverse,
  third,
}: {
  cards: DecorCard[];
  reverse?: boolean;
  third?: boolean;
}) {
  const loop = [...cards, ...cards];
  return (
    <div className={`${styles.col}${third ? ` ${styles.colThird}` : ''}`}>
      <div className={`${styles.track} ${reverse ? styles.trackDown : styles.trackUp}`}>
        {loop.map((card, index) => (
          <DecorDocument key={`${card.title}-${index}`} card={card} />
        ))}
      </div>
    </div>
  );
}

export function AnimationDocumentsBTP() {
  const reducedMotion = usePrefersReducedMotion();
  const isClient = useIsClient();
  const rootRef = useRef<HTMLDivElement>(null);
  const elapsedRef = useRef(0);
  const lastTsRef = useRef<number | null>(null);
  const rafRef = useRef<number>(0);
  const [elapsed, setElapsed] = useState(0);
  const [inView, setInView] = useState(false);
  const [tabActive, setTabActive] = useState(true);
  const [userPaused, setUserPaused] = useState(false);

  const live = isClient && !reducedMotion;
  const playing = live && inView && tabActive && !userPaused;

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(Boolean(entry?.isIntersecting && (entry.intersectionRatio ?? 0) >= 0.28));
      },
      { threshold: [0, 0.28, 0.5, 0.75] },
    );
    observer.observe(node);

    const onVisibility = () => {
      setTabActive(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  useEffect(() => {
    if (!live) {
      elapsedRef.current = 0;
      lastTsRef.current = null;
      return;
    }

    if (!playing) {
      lastTsRef.current = null;
      return;
    }

    const tick = (now: number) => {
      if (lastTsRef.current != null) {
        elapsedRef.current = (elapsedRef.current + (now - lastTsRef.current)) % LOOP_MS;
      }
      lastTsRef.current = now;
      setElapsed(elapsedRef.current);
      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafRef.current);
      lastTsRef.current = null;
    };
  }, [live, playing]);

  const sceneIndex = live ? Math.floor(elapsed / SCENE_MS) % SCENES.length : 0;
  const t = live ? elapsed % SCENE_MS : REVIEW_END - 200;
  const scene = SCENES[sceneIndex];

  const typedCount =
    !live || t >= TYPE_END ? scene.request.length : Math.floor((t / TYPE_END) * scene.request.length);
  const typed = scene.request.slice(0, typedCount);
  const typing = live && t < TYPE_END;

  const appear = live ? easeOut(clamp01((t - TYPE_END) / (CARD_IN_END - TYPE_END))) : 1;
  const fade = live ? 1 - easeOut(clamp01((t - REVIEW_END) / (SCENE_MS - REVIEW_END))) : 1;
  const cardOpacity = live && t < TYPE_END ? 0 : appear * fade;
  const cardScale = 0.85 + 0.15 * (live && t < TYPE_END ? 0 : appear);

  const fillBase = live ? clamp01((t - CARD_IN_END) / (FILL_END - CARD_IN_END)) : 1;
  const lineFills = [0, 0.18, 0.36, 0.54].map((delay) =>
    live && t < CARD_IN_END ? 0 : easeOut(clamp01((fillBase - delay) / 0.46)),
  );

  const showWaiting = live && t >= CARD_IN_END && t < FILL_END;
  const showDone = !live || (t >= FILL_END && t < SCENE_MS);
  const badgeOpacity =
    !live ? 1 : t < CARD_IN_END ? 0 : t >= REVIEW_END ? fade : appear > 0.4 ? 1 : appear;
  const searchOpacity = live && t >= REVIEW_END ? fade : 1;

  const heroCardStyle: CSSProperties | undefined = live
    ? { opacity: cardOpacity, transform: `scale(${cardScale})` }
    : undefined;
  const badgeStyle: CSSProperties | undefined = live ? { opacity: badgeOpacity } : undefined;
  const searchTextStyle: CSSProperties | undefined = live ? { opacity: searchOpacity } : undefined;

  const frameClass = [
    styles.frame,
    live ? styles.live : '',
    live && !playing ? styles.paused : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={styles.root}>
      <div ref={rootRef} className={frameClass}>
        <div className={styles.stage} aria-hidden="true">
          <div className={styles.columns}>
            <ColumnTrack cards={COLUMNS[0]} />
            <ColumnTrack cards={COLUMNS[1]} reverse />
            <ColumnTrack cards={COLUMNS[2]} third />
          </div>
          <div className={styles.fadeTop} />
          <div className={styles.fadeBottom} />
          <div className={styles.foreground}>
            <article className={styles.heroCard} style={heroCardStyle}>
              <p className={styles.heroTitle}>{scene.cardTitle}</p>
              <div className={styles.heroLines}>
                {lineFills.map((fill, index) => (
                  <span
                    key={index}
                    className={styles.heroLine}
                    style={{
                      width: index === 1 || index === 3 ? '68%' : '100%',
                      transform: live ? `scaleX(${fill})` : undefined,
                    }}
                  />
                ))}
              </div>
            </article>
            <div className={styles.badge} style={badgeStyle}>
              <span className={styles.badgeSizer}>
                <Check size={14} strokeWidth={2.4} />
                {BADGE_SIZER}
              </span>
              <span className={styles.badgeLabel}>
                {showDone ? (
                  <Check className={styles.checkIcon} size={14} strokeWidth={2.4} aria-hidden />
                ) : null}
                {showWaiting ? scene.waiting : scene.done}
              </span>
            </div>
          </div>
          <div className={styles.search}>
            <Search className={styles.searchIcon} size={18} aria-hidden />
            <span className={styles.searchText} style={searchTextStyle}>
              {typed}
              {typing ? <span className={styles.caret} /> : null}
            </span>
          </div>
        </div>
        <button
          type="button"
          className={styles.pauseBtn}
          onClick={() => setUserPaused((value) => !value)}
          aria-label={userPaused ? 'Lire l’animation' : 'Mettre l’animation en pause'}
          aria-pressed={userPaused}
        >
          {userPaused ? <Play size={18} aria-hidden /> : <Pause size={18} aria-hidden />}
        </button>
      </div>
    </div>
  );
}
