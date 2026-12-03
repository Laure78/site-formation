import {
  Bot,
  FileSearch,
  HardHat,
  ShieldCheck,
  Truck,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { FormateurProfileIaPage } from '@/components/formateurs/profile/FormateurProfileIaPage';
import type { FormateurProfile } from '@/lib/formateurs';
import {
  CHRISTOPHE_FORMATEUR_IA_PAGE_CONTENT,
  CHRISTOPHE_INTERVENTION_CARDS,
  CHRISTOPHE_MAILLAGE,
} from '@/lib/formateurs/christophe-delgery/christophe-delgery-content';
import { getChristopheDelgeryPageJsonLd } from '@/lib/formateurs/christophe-delgery/christophe-delgery-schema';

const EXPERTISE_ICONS: Record<(typeof CHRISTOPHE_INTERVENTION_CARDS)[number]['key'], LucideIcon> = {
  ao: FileSearch,
  terrain: HardHat,
  cctp: FileSearch,
  logistique: Truck,
  auto: Workflow,
  securite: ShieldCheck,
};

type Props = {
  formateur: FormateurProfile;
};

export function FormateurChristopheDelgeryPage({ formateur }: Props) {
  return (
    <FormateurProfileIaPage
      formateur={formateur}
      content={CHRISTOPHE_FORMATEUR_IA_PAGE_CONTENT}
      expertiseIcons={EXPERTISE_ICONS}
      getPageJsonLd={getChristopheDelgeryPageJsonLd}
      mailage={CHRISTOPHE_MAILLAGE}
    />
  );
}