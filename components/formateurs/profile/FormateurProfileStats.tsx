import { GraduationCap, Layers, MapPin } from 'lucide-react';
import type { FormateurProfile } from '@/lib/formateurs';
import { getFormateurProfileComputedStats } from '@/lib/formateurs/formateur-profile-computed-stats';
import { FORMATEUR_PROFILE_REASSURANCE_STRIP } from '@/components/formateurs/profile/formateur-profile-section-styles';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';

type Props = {
  formateur: FormateurProfile;
};

const ICON_STROKE = 1.875;

export function FormateurProfileStats({ formateur }: Props) {
  const stats = getFormateurProfileComputedStats(formateur);

  const items = [
    { Icon: GraduationCap, label: stats.formationCountLabel },
    { Icon: Layers, label: stats.niveauxLabel },
    { Icon: MapPin, label: stats.zoneCountLabel },
  ] as const;

  return (
    <div
      className={FORMATEUR_PROFILE_REASSURANCE_STRIP}
      aria-label="Indicateurs profil formateur"
    >
      <div className={`${OFC_SECTION_INNER} max-w-6xl px-4 py-4 sm:px-6 md:py-5 lg:px-8`}>
        <ul className="grid gap-4 sm:grid-cols-3 sm:gap-5">
          {items.map(({ Icon, label }) => (
            <li key={label} className="flex min-w-0 items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#377CF3] shadow-sm ring-1 ring-[#377CF3]/15">
                <Icon className="h-5 w-5" strokeWidth={ICON_STROKE} aria-hidden />
              </span>
              <span className="font-display text-sm font-bold text-[#101936] md:text-[0.9375rem]">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
