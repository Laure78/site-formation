'use client';

import { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FAQAnswer } from '@/components/landing/FAQAnswer';
import type { FAQItem } from '@/lib/faq';
import type { GuideFaqItem } from '@/lib/schema/guide';

type AccueilFaqMaquetteListProps = {
  items: readonly (FAQItem | GuideFaqItem)[];
};

function faqMaquetteRow(item: FAQItem | GuideFaqItem): FAQItem {
  return 'q' in item ? item : { q: item.question, a: item.answer };
}

function FaqItem({
  item,
  open,
  onToggle,
  reduceMotion,
}: {
  item: FAQItem;
  open: boolean;
  onToggle: () => void;
  reduceMotion: boolean | null;
}) {
  const panelId = useId();
  const buttonId = useId();

  return (
    <div className="overflow-hidden rounded-2xl border border-[#DAE3F0] bg-white shadow-sm">
      <button
        type="button"
        id={buttonId}
        className="flex w-full cursor-pointer items-center gap-3 px-4 py-3.5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span className="min-w-0 flex-1 text-sm font-semibold leading-snug text-[#101936] sm:text-base">
          {item.q}
        </span>
        <span
          className="relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F2F2F2] text-[#0B1220]"
          aria-hidden
        >
          <span
            className={`absolute h-0.5 w-3 rounded-full bg-current transition-transform duration-300 ${
              open ? 'rotate-45' : ''
            }`}
          />
          <span
            className={`absolute h-3 w-0.5 rounded-full bg-current transition-transform duration-300 ${
              open ? 'rotate-45' : ''
            }`}
          />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-[#DAE3F0]/80 px-4 pb-4 pt-3 text-sm leading-relaxed text-[#42526B]">
              <FAQAnswer content={item.a} />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

/** FAQ accordéon — hauteur animée, icône + → ×, `aria-expanded`. */
export function AccueilFaqMaquetteList({ items }: AccueilFaqMaquetteListProps) {
  const reduceMotion = useReducedMotion();
  const [openKey, setOpenKey] = useState<string | null>(null);
  const rows = items.map(faqMaquetteRow);

  return (
    <div className="flex flex-col gap-2.5">
      {rows.map((item) => {
        const open = openKey === item.q;
        return (
          <FaqItem
            key={item.q}
            item={item}
            open={open}
            reduceMotion={reduceMotion}
            onToggle={() => setOpenKey(open ? null : item.q)}
          />
        );
      })}
    </div>
  );
}
