import { FAQSection } from '@/components/landing/FAQSection';
import { AoEncartIa } from '@/components/appels-offres/AoEncartIa';
import { AoSourcesMention } from '@/components/appels-offres/AoSourcesMention';
import { AO_CTA_SRC } from '@/lib/ao/routes';
import type { FAQItem } from '@/lib/faq';

/** Pied de page veille AO : un CTA (dans l’encart) + FAQ optionnelle + sources. */
export function AoClosingSection({
  src = AO_CTA_SRC,
  faq,
}: {
  src?: string;
  faq?: FAQItem[];
}) {
  return (
    <div className="mt-12">
      <AoEncartIa src={src} />
      {faq && faq.length > 0 ? (
        <div className="mt-10 overflow-hidden rounded-2xl border border-ofc-border bg-white px-5 py-6 shadow-ofc-sm md:px-8 md:py-8">
          <FAQSection items={faq} title="Questions fréquentes" className="!bg-transparent !py-0" />
        </div>
      ) : null}
      <div className="mt-8 border-t border-ofc-border pt-5">
        <AoSourcesMention />
      </div>
    </div>
  );
}
