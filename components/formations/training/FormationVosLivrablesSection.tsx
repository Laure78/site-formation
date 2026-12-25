import { Check } from 'lucide-react';
import { FORMATION_SECTION_VOS_LIVRABLES } from '@/lib/formation-pedagogy-sections';
import { TRAINING_ANCHOR } from '@/lib/training-fiche-nav';

type Props = {
  items: readonly string[];
  titleId: string;
  id?: string;
};

/** Bloc « Vos livrables » — uniquement les productions déjà saisies dans les modules. */
export function FormationVosLivrablesSection({
  items,
  titleId,
  id = TRAINING_ANCHOR.atouts,
}: Props) {
  if (items.length === 0) return null;
  return (
    <section
      id={id}
      className="scroll-mt-24"
      aria-labelledby={titleId}
    >
      <h2 id={titleId} className="ofc-type-h2 text-[#101936]">
        {FORMATION_SECTION_VOS_LIVRABLES}
      </h2>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex h-full gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm md:px-5"
          >
            <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#377CF3]" strokeWidth={2} aria-hidden />
            <span className="text-base font-medium leading-snug text-slate-800">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
