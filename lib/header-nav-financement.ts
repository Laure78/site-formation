/**
 * Sous-menu « Financement » — hub et ancres OPCO / FSE+.
 */
import type { HeaderNavLink } from '@/lib/header-nav';
import { LINKS } from '@/lib/internal-links';

export const FINANCEMENT_NAV_CHILDREN: readonly HeaderNavLink[] = [
  {
    href: LINKS.financement,
    label: 'Financement et prise en charge',
    title: 'Financement OPCO selon éligibilité — sans garantie de prise en charge',
  },
  {
    href: LINKS.financementConstructys,
    label: 'OPCO Constructys',
    title: 'Barèmes Constructys, démarches et reste à charge — entreprises du BTP',
  },
  {
    href: `${LINKS.financement}#atlas-detail-heading`,
    label: 'OPCO Atlas',
    title: 'Atlas — bureaux d’études, ingénierie, MOE',
  },
  {
    href: `${LINKS.financement}#fse-heading`,
    label: 'Financement FSE+',
    title: 'FSE+ selon éligibilité — Atlas et dispositifs publics',
  },
] as const;