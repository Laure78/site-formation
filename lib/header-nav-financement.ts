/**
 * Sous-menu « Financement » — hub, Constructys, Atlas et simulateur.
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
    href: LINKS.simulateurCoutFormation,
    label: 'Simulateur de coût',
    title: 'Estimer le tarif et le reste à charge OPCO selon éligibilité',
  },
] as const;
