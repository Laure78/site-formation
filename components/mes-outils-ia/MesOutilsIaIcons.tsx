import {
  Calendar,
  Clock,
  FilePen,
  GraduationCap,
  LayoutGrid,
  ScanText,
  Search,
  type LucideIcon,
} from 'lucide-react';
import type { MesOutilIaIcon } from '@/lib/mes-outils-ia/catalog';

const ICONS: Record<MesOutilIaIcon, LucideIcon> = {
  search: Search,
  'graduation-cap': GraduationCap,
  'layout-grid': LayoutGrid,
  clock: Clock,
  calendar: Calendar,
  'file-pen': FilePen,
  'scan-text': ScanText,
};

export function MesOutilsIaIconMark({
  name,
  className,
}: {
  name: MesOutilIaIcon;
  className?: string;
}) {
  const Icon = ICONS[name] ?? LayoutGrid;
  return <Icon className={className} strokeWidth={1.75} aria-hidden />;
}
