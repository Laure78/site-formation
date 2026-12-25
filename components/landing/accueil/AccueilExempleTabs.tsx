'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import styles from './AccueilVente.module.css';

export type AccueilExempleTab = {
  id: string;
  label: string;
  panel: ReactNode;
};

type Props = {
  items: readonly AccueilExempleTab[];
};

/** Onglets d’exemples métiers — les panneaux restent dans le HTML serveur. */
export function AccueilExempleTabs({ items }: Props) {
  const [active, setActive] = useState(0);
  const [enhanced, setEnhanced] = useState(false);
  const tablistId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    setEnhanced(true);
  }, []);

  const select = (index: number, focus = false) => {
    const next = (index + items.length) % items.length;
    setActive(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      select(index + 1, true);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      select(index - 1, true);
    } else if (event.key === 'Home') {
      event.preventDefault();
      select(0, true);
    } else if (event.key === 'End') {
      event.preventDefault();
      select(items.length - 1, true);
    }
  };

  return (
    <div className={styles.exempleTabs} data-enhanced={enhanced ? 'true' : undefined}>
      <div
        role="tablist"
        id={tablistId}
        aria-label="Choisir un document métier"
        className={styles.exempleTablist}
      >
        {items.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${tablistId}-${item.id}`}
              aria-selected={selected}
              aria-controls={`${tablistId}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              className={styles.exempleTab}
              onClick={() => select(index)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {items.map((item, index) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`${tablistId}-panel-${item.id}`}
          aria-labelledby={`${tablistId}-${item.id}`}
          hidden={enhanced && index !== active}
          className={styles.exemplePanel}
        >
          {item.panel}
        </div>
      ))}
      <noscript>
        <style>{`.${styles.exemplePanel}{display:block!important}`}</style>
      </noscript>
    </div>
  );
}
