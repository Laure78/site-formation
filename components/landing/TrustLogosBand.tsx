import { ClientsLogosMarquee } from '@/components/landing/ClientsLogosMarquee';

/**
 * Bandeau logos partenaires — sous le hero, même rythme que l’accueil.
 * Server Component : le marquee reste client.
 */
export function TrustLogosBand() {
  return (
    <div data-trust-logos-band="">
      <ClientsLogosMarquee placement="hero" />
    </div>
  );
}
