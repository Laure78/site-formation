import type { FormateurProfile } from '@/lib/formateurs';
import { FormateurProfileCoursesByNiveau } from '@/components/formateurs/profile/FormateurProfileCoursesByNiveau';

type Props = {
  formateur: FormateurProfile;
  sectionId: string;
  headingId: string;
  title: string;
  intro: string;
};

export function FormateurProfileCatalogueNivSection(props: Props) {
  return <FormateurProfileCoursesByNiveau {...props} />;
}