import type { FormateurProfileNavItem } from '@/lib/formateurs/formateur-profile-page-spec';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';

type Props = {
  items: readonly FormateurProfileNavItem[];
  ariaLabel?: string;
};

export function FormateurProfileAnchorNav({
  items,
  ariaLabel = 'Sections du profil',
}: Props) {
  if (items.length === 0) return null;

  return (
    <nav
      className="sticky top-0 z-20 border-b border-[#DAE3F0] bg-white/95 backdrop-blur-sm"
      aria-label={ariaLabel}
    >
      <div className={`${OFC_SECTION_INNER} max-w-6xl`}>
        <ul className="flex gap-1 overflow-x-auto py-2.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((item) => (
            <li key={item.href} className="shrink-0">
              <a
                href={item.href}
                className="inline-flex min-h-10 items-center rounded-lg px-3.5 text-sm font-semibold text-[#42526B] transition-colors hover:bg-[#EAF3FF] hover:text-[#377CF3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#377CF3]/40"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
