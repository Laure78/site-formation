import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { FormateurProfileSectionHeading } from '@/components/formateurs/profile/FormateurProfileSectionHeading';
import { OFC_SECTION_INNER, ofcSectionClasses } from '@/lib/ofc-section-classes';

type LinkItem = { href: string; label: string };

type Props = {
  title?: string;
  links: readonly LinkItem[];
  tone?: 'white' | 'muted';
};

export function FormateurProfileMaillageSection({
  title = 'Pour aller plus loin',
  links,
  tone = 'muted',
}: Props) {
  return (
    <section className={ofcSectionClasses({ tone, size: 'compact' })}>
      <div className={`${OFC_SECTION_INNER} max-w-3xl`}>
        <FormateurProfileSectionHeading>{title}</FormateurProfileSectionHeading>
        <ul className="mt-5 flex flex-wrap gap-2.5">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#DAE3F0] bg-white px-4 py-2 text-sm font-semibold text-[#377CF3] shadow-sm hover:border-[#377CF3]/40 hover:bg-[#F5F9FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
              >
                {link.label}
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
