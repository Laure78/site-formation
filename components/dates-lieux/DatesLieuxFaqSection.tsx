import { FAQAccordion } from '@/components/a-propos/FAQAccordion';
import { DATES_LIEUX_FAQ } from '@/lib/dates-lieux/faq';

export function DatesLieuxFaqSection() {
  return (
    <section className="mx-auto max-w-[80rem] ofc-px py-12 lg:py-16">
      <FAQAccordion
        id="dates-lieux-faq"
        title="Inscription et modalités"
        subtitle="Présentiel en Île-de-France uniquement — pas de date fictive sur cette page."
        items={DATES_LIEUX_FAQ.map((f) => ({ q: f.q, a: f.a }))}
        framedList
      />
    </section>
  );
}
