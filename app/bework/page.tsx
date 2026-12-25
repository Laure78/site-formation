import { permanentRedirect } from 'next/navigation';
import { LINKS } from '@/lib/internal-links';

/**
 * Ancienne landing BeWork — redirige vers la fiche catalogue OFC
 * application métier BTP — Créer des applications métier BTP avec l’IA.
 */
export default function BeworkRedirectPage() {
  permanentRedirect(LINKS.formationDeveloppementWebIaSansCoder);
}
