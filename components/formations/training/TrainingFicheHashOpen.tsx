'use client';

import { useEffect } from 'react';

function openDetailsForHash() {
  const id = window.location.hash.replace(/^#/, '');
  if (!id) return;
  const target = document.getElementById(id);
  if (!target) return;

  let node: HTMLElement | null = target;
  while (node) {
    if (node instanceof HTMLDetailsElement) {
      node.open = true;
    }
    node = node.parentElement;
  }

  if (target instanceof HTMLDetailsElement) {
    target.open = true;
  }

  target.scrollIntoView({ block: 'start' });
}

/** Ouvre les volets `<details>` lorsqu’un lien pointe vers une ancre interne. */
export function TrainingFicheHashOpen() {
  useEffect(() => {
    openDetailsForHash();
    window.addEventListener('hashchange', openDetailsForHash);
    return () => window.removeEventListener('hashchange', openDetailsForHash);
  }, []);

  return null;
}
