import type { FormateurProfileStatItem } from '@/lib/formateurs/formateur-profile-page-spec';
import { FORMATEUR_PROFILE_REASSURANCE_STRIP } from '@/components/formateurs/profile/formateur-profile-section-styles';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';

type Props = {
  items: readonly FormateurProfileStatItem[];
  /** Variante cartes (Louis) vs bandeau (Christophe). */
  variant?: 'cards' | 'strip';
};

/** Jusqu’à 3 indicateurs vérifiés — ne jamais inventer un chiffre. */
export function FormateurProfileKeyStats({ items, variant = 'cards' }: Props) {
  const visible = items.slice(0, 3);
  if (visible.length === 0) return null;

  if (variant === 'strip') {
    return (
      <div className={FORMATEUR_PROFILE_REASSURANCE_STRIP} aria-label="Indicateurs profil formateur">
        <div className={`${OFC_SECTION_INNER} max-w-6xl py-5 md:py-6`}>
          <ul className="grid gap-5 sm:grid-cols-3 sm:gap-6">
            {visible.map((item) => (
              <li key={item.key}>
                <p className="font-display text-base font-bold text-[#101936] md:text-lg">
                  {item.value}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className={`${OFC_SECTION_INNER} max-w-6xl -mt-1 pb-2`}>
      <ul className="grid gap-3 sm:grid-cols-3" aria-label="Points de réassurance">
        {visible.map((item) => (
          <li
            key={item.key}
            className="rounded-2xl border border-[#377CF3]/15 bg-[#EAF3FF] px-4 py-4 shadow-sm"
          >
            <p className="font-display text-base font-bold text-[#081A3D]">{item.value}</p>
            <p className="mt-0.5 text-sm leading-snug text-slate-600">{item.label}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
