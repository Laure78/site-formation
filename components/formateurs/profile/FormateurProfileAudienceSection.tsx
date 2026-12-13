import { FormateurProfileSectionHeading } from '@/components/formateurs/profile/FormateurProfileSectionHeading';
import { OFC_SECTION_INNER, ofcSectionClasses } from '@/lib/ofc-section-classes';

type Props = {
  headingId: string;
  title: string;
  audience: readonly string[];
  modaliteLine: string;
  tone?: 'white' | 'muted';
};

export function FormateurProfileAudienceSection({
  headingId,
  title,
  audience,
  modaliteLine,
  tone = 'muted',
}: Props) {
  return (
    <section
      className={ofcSectionClasses({ tone, size: 'compact' })}
      aria-labelledby={headingId}
    >
      <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
        <FormateurProfileSectionHeading id={headingId}>{title}</FormateurProfileSectionHeading>
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {audience.map((item) => (
            <li
              key={item}
              className="rounded-full border border-[#DAE3F0] bg-white px-3.5 py-1.5 text-sm font-medium text-[#101936] shadow-sm"
            >
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-base leading-relaxed text-slate-600">{modaliteLine}</p>
      </div>
    </section>
  );
}
