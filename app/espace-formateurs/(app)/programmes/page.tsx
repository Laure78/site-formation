import { permanentRedirect } from 'next/navigation';
import { LINKS } from '@/lib/internal-links';

export default function EspaceFormateursProgrammesRedirectPage() {
  permanentRedirect(LINKS.espaceFormateursSupports);
}
