import { FormateurProfilePageLayout } from '@/components/formateurs/profile/FormateurProfilePageLayout';
import type { FormateurProfile } from '@/lib/formateurs';
import { buildChristopheDelgeryPageSpec } from '@/lib/formateurs/christophe-delgery/christophe-delgery-page-spec';

type Props = {
  formateur: FormateurProfile;
};

export function FormateurChristopheDelgeryPage({ formateur }: Props) {
  return (
    <FormateurProfilePageLayout
      formateur={formateur}
      spec={buildChristopheDelgeryPageSpec(formateur)}
      statsVariant="strip"
    />
  );
}
