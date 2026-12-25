/**
 * Menu « Entreprises » — intra, diagnostic, financement, devis.
 */
import type { HeaderNavLink } from '@/lib/header-nav';
import { LINKS } from '@/lib/internal-links';

export const ENTREPRISES_NAV_CHILDREN: readonly HeaderNavLink[] = [
  {
    href: LINKS.formationIaIntraEntrepriseBtp,
    label: 'Formation intra-entreprise',
    title: 'Organiser une formation IA intra-entreprise BTP',
  },
  {
    href: LINKS.diagnostic,
    label: 'Diagnostic IA BTP',
    title: 'Auto-diagnostic — maturité IA de votre entreprise',
  },
  {
    href: LINKS.formations,
    label: 'Parcours de formation',
    title: 'Catalogue des formations IA BTP',
  },
  {
    href: LINKS.simulateurCoutFormation,
    label: 'Simulateur de coût',
    title: 'Estimer le coût d’une formation IA BTP',
  },
  {
    href: LINKS.simulateurRoiFormationIaBtp,
    label: 'Simulateur ROI',
    title: 'Estimer le retour sur investissement d’une formation IA BTP',
  },
  {
    href: LINKS.financement,
    label: 'Financement',
    title: 'Financement OPCO selon éligibilité — sans garantie de prise en charge',
  },
  {
    href: LINKS.contact,
    label: 'Demande de devis',
    title: 'Demander un devis de formation IA BTP',
  },
] as const;
