import { GraduationCap, Layers, MapPin } from 'lucide-react';
import type { FormateurProfile } from '@/lib/formateurs';
import { getFormateurProfileComputedStats } from '@/lib/formateurs/formateur-profile-computed-stats';
import { FORMATEUR_PROFILE_REASSURANCE_STRIP } from '@/components/formateurs/profile/formateur-profile-section-styles';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';

type Props = {
  formateur: FormateurProfile;
};

export function FormateurProfileStats({ formateur }: Props) {
  const stats = getFormateurProfileComputedStats(formateur);

  const items = [
    { Icon: GraduationCap, label: stats.formationCountLabel },
    { Icon: Layers, label: stats.niveauxLabel },
    { Icon: MapPin, label: stats.zoneCountLabel },
  ] as const;

  return (
    <div className={FORMATEUR_PROFILE_REASSURANCE_STRIP}>
      <div className={`${OFC_SECTION_INNER} py-5 sm:py-6`}>
        <ul className="grid gap-4 sm:grid-cols-3 sm:gap-0">
          {items.map(({ Icon, label }, index) => {
            const isLast = index === items.length - 1;
            return (
              <li
                key={label}
                className={`flex items-center justify-center gap-3 px-3 py-1 text-center ${
                  !isLast ? 'sm:border-r sm:border-slate-200/90' : ''
                }`}
              >
                <Icon className="h-6 w-6 shrink-0 text-[#377CF3]" strokeWidth={2} aria-hidden />
                <span className="text-sm font-semibold text-[#101936] sm:text-[15px]">{label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}