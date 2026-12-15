import { LINKS } from '@/lib/internal-links';
import { CSFE_NOM_LIBRE } from '@/lib/csfe';
import { PHOTOS } from '@/lib/photos';
import type { SitePhotoAsset } from '@/lib/photo-seo';

/**
 * Cartes études de cas — affichées sur le hub `/cas-clients`.
 * Fiches détail : `/etudes-de-cas/ffb-csfe`, `/etudes-de-cas/compte-rendu-vocal-chantier-btp`.
 * L’ancien hub `/etudes-de-cas` redirige en 301 vers `/cas-clients`.
 */

export type EtudeDeCasHubCard = {
  href: typeof LINKS.etudesCasFfbCsfe | typeof LINKS.etudesCasCrVocalChantier;
  category: string;
  title: string;
  description: string;
  keyFacts: readonly string[];
  linkLabel: string;
  photo: SitePhotoAsset;
  /** `photo` = session réelle ; `illustration` = schéma d'usage (pas une séance client). */
  visualKind: 'photo' | 'illustration';
  formationHref: string;
  formationLabel: string;
  /** Afficher le disclaimer Qualiopi sur les ordres de grandeur chiffrés. */
  showGainsDisclaimer: boolean;
};

export const ETUDES_DE_CAS_HUB_CARDS: readonly EtudeDeCasHubCard[] = [
  {
    href: LINKS.etudesCasFfbCsfe,
    category: 'Formation IA BTP',
    title: 'Former les professionnels du bâtiment à l\'IA',
    description:
      'Sessions en présentiel pour le réseau FFB et la filière étanchéité : mémoires, dossiers marchés, devis et tâches administratives avec validation humaine.',
    keyFacts: [
      `Partenaires : FFB (Grand Paris, IDF) et ${CSFE_NOM_LIBRE}`,
      'Cinq modules — documents et administratif',
      'Ordre de grandeur observé : 3 à 5 h / semaine sur l\'administratif après mise en pratique',
    ],
    linkLabel: 'Découvrir l\'étude de cas →',
    photo: PHOTOS.etudesCasHubFormationIaBtp2026,
    visualKind: 'photo',
    formationHref: LINKS.formationIaBtp,
    formationLabel: 'Formation intelligence artificielle BTP',
    showGainsDisclaimer: true,
  },
  {
    href: LINKS.etudesCasCrVocalChantier,
    category: 'Conduite de travaux',
    title: 'Rédiger un compte rendu de chantier avec l\'IA',
    description:
      'Retour d\'expérience en PME gros œuvre : transformer des notes vocales en compte rendu structuré, puis relire avant diffusion aux équipes et à la MOE.',
    keyFacts: [
      'Public : conducteurs de travaux et adjoints',
      'Méthode : dictée terrain → structuration IA → relecture',
      'Rédaction observée : 45–60 min → 15–20 min ; CR souvent diffusé le jour même',
    ],
    linkLabel: 'Découvrir l\'étude de cas →',
    photo: PHOTOS.etudesCasHubCompteRenduVocal2026,
    visualKind: 'photo',
    formationHref: LINKS.formationIaConducteurDeTravaux,
    formationLabel: 'IA et conduite de travaux',
    showGainsDisclaimer: true,
  },
] as const;
