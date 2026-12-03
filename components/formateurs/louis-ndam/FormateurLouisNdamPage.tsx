import { BarChart3, Bot, GraduationCap, HardHat, Shield, type LucideIcon } from 'lucide-react';
import { FormateurProfileIaPage } from '@/components/formateurs/profile/FormateurProfileIaPage';
import type { FormateurProfile } from '@/lib/formateurs';
import {
  LOUIS_EXPERTISE_CARDS,
  LOUIS_FORMATEUR_IA_PAGE_CONTENT,
  LOUIS_MAILLAGE,
} from '@/lib/formateurs/louis-ndam/louis-ndam-content';
import { getLouisNdamPageJsonLd } from '@/lib/formateurs/louis-ndam/louis-ndam-schema';

const EXPERTISE_ICONS: Record<(typeof LOUIS_EXPERTISE_CARDS)[number]['key'], LucideIcon> = {
  reporting: BarChart3,
  moa: HardHat,
  ia: Bot,
  risques: Shield,
  pedagogie: GraduationCap,
};

type Props = {
  formateur: FormateurProfile;
};

export function FormateurLouisNdamPage({ formateur }: Props) {
  return (
    <FormateurProfileIaPage
      formateur={formateur}
      content={LOUIS_FORMATEUR_IA_PAGE_CONTENT}
      expertiseIcons={EXPERTISE_ICONS}
      getPageJsonLd={getLouisNdamPageJsonLd}
      mailage={LOUIS_MAILLAGE}
    />
  );
}