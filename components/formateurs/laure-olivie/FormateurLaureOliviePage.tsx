import {
  Bot,
  BriefcaseBusiness,
  Calculator,
  FileSearch,
  HardHat,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { FormateurLaureOlivieExtras } from '@/components/formateurs/laure-olivie/FormateurLaureOlivieExtras';
import { FormateurProfileIaPage } from '@/components/formateurs/profile/FormateurProfileIaPage';
import { LinkedInButton } from '@/components/LinkedInButton';
import type { FormateurProfile } from '@/lib/formateurs';
import {
  LAURE_EXPERTISE_CARDS,
  LAURE_FORMATEUR_IA_PAGE_CONTENT,
  LAURE_MAILLAGE,
} from '@/lib/formateurs/laure-olivie/laure-olivie-content';
import { getLaureOliviePageJsonLd } from '@/lib/formateurs/laure-olivie/laure-olivie-schema';

const EXPERTISE_ICONS: Record<(typeof LAURE_EXPERTISE_CARDS)[number]['key'], LucideIcon> = {
  ao: FileSearch,
  travaux: HardHat,
  devis: Calculator,
  gestion: BriefcaseBusiness,
  assistants: Bot,
  auto: Workflow,
};

type Props = {
  formateur: FormateurProfile;
};

export function FormateurLaureOliviePage({ formateur }: Props) {
  return (
    <FormateurProfileIaPage
      formateur={formateur}
      content={LAURE_FORMATEUR_IA_PAGE_CONTENT}
      expertiseIcons={EXPERTISE_ICONS}
      getPageJsonLd={getLaureOliviePageJsonLd}
      mailage={LAURE_MAILLAGE}
      afterPresentation={<LinkedInButton variant="button" />}
      extraSections={<FormateurLaureOlivieExtras />}
    />
  );
}