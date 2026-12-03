import { OFC_TYPE_H2 } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER, ofcSectionClasses } from '@/lib/ofc-section-classes';

type Props = {
  headingId: string;
  title: string;
  items: readonly string[];
  tone?: 'white' | 'muted';
};

export function FormateurProfilePedagogySection({
  headingId,
  title,
  items,
  tone = 'white',
}: Props) {
  if (items.length === 0) return null;
  return (
    <section
      className={ofcSectionClasses({ tone, size: 'compact' })}
      aria-labelledby={headingId}
    >
      <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
        <h2 id={headingId} className={OFC_TYPE_H2}>
          {title}
        </h2>
        <ul className="mt-6 list-disc space-y-2 pl-5 text-base text-slate-700">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}