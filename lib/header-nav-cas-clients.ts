import type { HeaderNavLink } from '@/lib/header-nav';
import { LINKS } from '@/lib/internal-links';

export const CAS_CLIENTS_NAV_CHILDREN: readonly HeaderNavLink[] = [
  {
    href: LINKS.casClients,
    label: 'Cas clients',
    title: 'Cas clients anonymisés — formations IA BTP',
  },
  {
    href: LINKS.retoursFormations,
    label: 'Retours de formation',
    title: 'Interventions, ateliers et références IA BTP',
  },
  {
    href: LINKS.avisClients,
    label: 'Avis clients',
    title: 'Avis et témoignages — formations IA BTP',
  },
] as const;
