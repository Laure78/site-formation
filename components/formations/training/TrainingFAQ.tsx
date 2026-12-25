import { FAQSection } from '@/components/landing/FAQSection';
import { FAQAnswer } from '@/components/landing/FAQAnswer';
import type { FAQItem } from '@/lib/faq';

type Props = {
  items: readonly FAQItem[];
  title?: string;
  subtitle?: string;
  id?: string;
  /** Sans titre de section — déjà placé dans un volet. */
  hideTitle?: boolean;
};

/** FAQ design commun — accordéons SSR, contenu indexable. */
export function TrainingFAQ({
  items,
  title = 'Questions fréquentes',
  subtitle,
  id = 'faq',
  hideTitle = false,
}: Props) {
  if (items.length === 0) return null;
  if (hideTitle) {
    return (
      <div id={id} className="space-y-3">
        {items.map((item) => (
          <details
            key={item.q}
            className="rounded-xl border border-slate-200 bg-white p-4 [&_summary::-webkit-details-marker]:hidden"
          >
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-left font-medium text-slate-900">
              {item.q}
            </summary>
            <div className="mt-3 border-t border-slate-100 pt-3 text-base leading-relaxed text-slate-600">
              <FAQAnswer content={item.a} />
            </div>
          </details>
        ))}
      </div>
    );
  }
  return (
    <FAQSection
      title={title}
      subtitle={subtitle}
      items={[...items]}
      id={id}
      className="scroll-mt-[calc(var(--site-header-height)+3.25rem)] border-b border-slate-200 bg-slate-50 px-4 py-12 md:py-16"
    />
  );
}
