import { FormateurProfilePageLayout } from '@/components/formateurs/profile/FormateurProfilePageLayout';
import type { FormateurProfile } from '@/lib/formateurs';
import { buildMarcDelcourtPageSpec } from '@/lib/formateurs/marc-delcourt/marc-delcourt-page-spec';

type Props = {
  formateur: FormateurProfile;
};

export function FormateurMarcDelcourtPage({ formateur }: Props) {
  return (
    <FormateurProfilePageLayout
      formateur={formateur}
      spec={buildMarcDelcourtPageSpec(formateur)}
    />
  );
}
