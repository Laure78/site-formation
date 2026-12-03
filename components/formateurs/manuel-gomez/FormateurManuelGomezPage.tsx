import {
  Bot,
  BriefcaseBusiness,
  Calculator,
  FileSearch,
  HardHat,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { FormateurProfileIaPage } from '@/components/formateurs/profile/FormateurProfileIaPage';
import type { FormateurProfile } from '@/lib/formateurs';
import {
  MANUEL_FORMATEUR_IA_PAGE_CONTENT,
  MANUEL_INTERVENTION_CARDS,
  MANUEL_MAILLAGE,
} from '@/lib/formateurs/manuel-gomez/manuel-gomez-content';
import { getManuelGomezPageJsonLd } from '@/lib/formateurs/manuel-gomez/manuel-gomez-schema';

const EXPERTISE_ICONS: Record<(typeof MANUEL_INTERVENTION_CARDS)[number]['key'], LucideIcon> = {
  ao: FileSearch,
  devis: Calculator,
  travaux: HardHat,
  gestion: BriefcaseBusiness,
  assistants: Bot,
  auto: Workflow,
};

type Props = {
  formateur: FormateurProfile;
};

export function FormateurManuelGomezPage({ formateur }: Props) {
  return (
    <FormateurProfileIaPage
      formateur={formateur}
      content={MANUEL_FORMATEUR_IA_PAGE_CONTENT}
      expertiseIcons={EXPERTISE_ICONS}
      getPageJsonLd={getManuelGomezPageJsonLd}
      mailage={MANUEL_MAILLAGE}
    />
  );
}