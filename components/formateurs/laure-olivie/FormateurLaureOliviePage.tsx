import { FormateurProfilePageLayout } from '@/components/formateurs/profile/FormateurProfilePageLayout';
import type { FormateurProfile } from '@/lib/formateurs';
import { buildLaureOliviePageSpec } from '@/lib/formateurs/laure-olivie/laure-olivie-page-spec';

type Props = {
  formateur: FormateurProfile;
};

export function FormateurLaureOliviePage({ formateur }: Props) {
  return (
    <FormateurProfilePageLayout
      formateur={formateur}
      spec={buildLaureOliviePageSpec(formateur)}
    />
  );
}
