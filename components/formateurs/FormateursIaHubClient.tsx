import { FormateurIaShowcaseCard } from '@/components/formateurs/FormateurIaShowcaseCard';
import type { FormateurProfile } from '@/lib/formateurs';

type Props = {
  formateurs: readonly FormateurProfile[];
};

/** Grille formateurs IA — hub /formateurs (sans filtres). */
export function FormateursIaHubClient({ formateurs }: Props) {
  return (
    <ul className="mt-10 grid list-none grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 lg:gap-5">
      {formateurs.map((f, index) => (
        <li
          key={f.id}
          id={f.slug}
          className="scroll-mt-[var(--site-header-height)] min-w-0"
        >
          <FormateurIaShowcaseCard formateur={f} portraitPriority={index < 4} />
        </li>
      ))}
    </ul>
  );
}