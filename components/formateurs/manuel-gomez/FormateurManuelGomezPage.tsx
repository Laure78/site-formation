import { FormateurProfilePageLayout } from '@/components/formateurs/profile/FormateurProfilePageLayout';
import type { FormateurProfile } from '@/lib/formateurs';
import { buildManuelGomezPageSpec } from '@/lib/formateurs/manuel-gomez/manuel-gomez-page-spec';

type Props = {
  formateur: FormateurProfile;
};

export function FormateurManuelGomezPage({ formateur }: Props) {
  return (
    <FormateurProfilePageLayout
      formateur={formateur}
      spec={buildManuelGomezPageSpec(formateur)}
    />
  );
}
