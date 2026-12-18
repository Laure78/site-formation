import { permanentRedirect } from 'next/navigation';
import { LINKS } from '@/lib/internal-links';

export default function EspaceFormateursProfilRedirectPage() {
  permanentRedirect(LINKS.espaceFormateursDocuments);
}
