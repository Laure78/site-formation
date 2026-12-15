export const revalidate = 3600;

/**
 * Layout catalogue / fiches `/formations/*`.
 * Typographie = Inter + Outfit du layout racine (pas de Poppins supplémentaire :
 * 4 graisses ~50 Ko bloquaient LCP/FCP sur mobile).
 */
export default function FormationsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
