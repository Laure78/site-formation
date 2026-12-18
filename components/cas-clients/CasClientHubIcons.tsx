import type { LucideIcon } from 'lucide-react';
import {
  BadgeCheck,
  Building2,
  ClipboardList,
  FileText,
  HardHat,
  Landmark,
  Layers,
  MapPin,
  Ruler,
  Target,
  Trees,
  Users,
} from 'lucide-react';
import type {
  CasClientCardIcon,
  CasClientsTrustItem,
} from '@/lib/cas-clients-hub-presentation';

const CARD_ICONS: Record<CasClientCardIcon, LucideIcon> = {
  building: Building2,
  blueprint: Ruler,
  hardhat: HardHat,
  shield: BadgeCheck,
  landmark: Landmark,
  clipboard: ClipboardList,
  users: Users,
  wood: Trees,
  layers: Layers,
};

export function CasClientCardCategoryIcon({
  icon,
  className = 'h-4 w-4',
}: {
  icon: CasClientCardIcon;
  className?: string;
}) {
  const Icon = CARD_ICONS[icon];
  return <Icon className={className} aria-hidden strokeWidth={1.75} />;
}

export function CasClientsTrustIcon({
  icon,
  className = 'h-5 w-5',
}: {
  icon: CasClientsTrustItem['icon'];
  className?: string;
}) {
  if (icon === 'hardhat') return <HardHat className={className} aria-hidden strokeWidth={1.75} />;
  if (icon === 'badge') return <BadgeCheck className={className} aria-hidden strokeWidth={1.75} />;
  if (icon === 'map') return <MapPin className={className} aria-hidden strokeWidth={1.75} />;
  return <Layers className={className} aria-hidden strokeWidth={1.75} />;
}

export function CasClientsPedagogyIcon({
  icon,
  className = 'h-6 w-6',
}: {
  icon: 'file' | 'target' | 'layers' | 'users';
  className?: string;
}) {
  if (icon === 'file') return <FileText className={className} aria-hidden strokeWidth={1.75} />;
  if (icon === 'target') return <Target className={className} aria-hidden strokeWidth={1.75} />;
  if (icon === 'users') return <Users className={className} aria-hidden strokeWidth={1.75} />;
  return <Layers className={className} aria-hidden strokeWidth={1.75} />;
}
