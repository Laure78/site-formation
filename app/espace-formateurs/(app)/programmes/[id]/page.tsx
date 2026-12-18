import { permanentRedirect } from 'next/navigation';
import { LINKS } from '@/lib/internal-links';

export default function EspaceFormateursProgrammeDetailRedirectPage() {
  permanentRedirect(LINKS.espaceFormateursSupports);
}
