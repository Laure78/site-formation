import { FormateurProfilePageLayout } from '@/components/formateurs/profile/FormateurProfilePageLayout';
import type { FormateurProfile } from '@/lib/formateurs';
import { buildLouisNdamPageSpec } from '@/lib/formateurs/louis-ndam/louis-ndam-page-spec';

type Props = {
  formateur: FormateurProfile;
};

export function FormateurLouisNdamPage({ formateur }: Props) {
  return (
    <FormateurProfilePageLayout
      formateur={formateur}
      spec={buildLouisNdamPageSpec(formateur)}
    />
  );
}
