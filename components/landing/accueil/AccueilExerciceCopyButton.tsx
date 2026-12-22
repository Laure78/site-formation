'use client';

import { useId, useRef, useState } from 'react';
import { Check, Clipboard } from 'lucide-react';
import styles from './AccueilExerciceCrChantier.module.css';

type Props = {
  text: string;
  label: string;
  successLabel?: string;
};

export function AccueilExerciceCopyButton({
  text,
  label,
  successLabel = 'Prompt copié',
}: Props) {
  const statusId = useId();
  const fallbackId = useId();
  const fallbackRef = useRef<HTMLTextAreaElement>(null);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('success');
    } catch {
      setStatus('error');
      window.setTimeout(() => {
        fallbackRef.current?.focus();
        fallbackRef.current?.select();
      }, 0);
    }
  }

  return (
    <div>
      <button type="button" className={`${styles.btn} ${styles.btnSecondary}`} onClick={() => void copy()}>
        {status === 'success' ? <Check size={16} aria-hidden /> : <Clipboard size={16} aria-hidden />}
        {status === 'success' ? successLabel : label}
      </button>
      <p id={statusId} className={styles.copyStatus} role="status" aria-live="polite">
        {status === 'success'
          ? successLabel
          : status === 'error'
            ? 'La copie automatique a échoué. Sélectionnez le texte puis copiez-le manuellement.'
            : ''}
      </p>
      {status === 'error' ? (
        <textarea
          id={fallbackId}
          ref={fallbackRef}
          className={styles.fallback}
          readOnly
          value={text}
          aria-label="Texte à copier manuellement"
        />
      ) : null}
    </div>
  );
}
