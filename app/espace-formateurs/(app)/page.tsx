import { permanentRedirect } from 'next/navigation';
import { LINKS } from '@/lib/internal-links';

/** Accueil → Mes interventions (page d’arrivée après connexion). */
export default function EspaceFormateursAccueilPage() {
  permanentRedirect(LINKS.espaceFormateursInterventions);
}
