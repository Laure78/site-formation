import { CasClientFichePremium } from '@/components/cas-clients/CasClientFichePremium';
import type { CasClientFiche } from '@/lib/cas-clients';

type Props = {
  fiche: CasClientFiche;
};

/**
 * Point d’entrée fiche cas client — layout premium unique (maquette DA).
 * Les contenus spécifiques sont centralisés dans `lib/cas-clients-premium.ts`.
 */
export function CasClientFicheContent({ fiche }: Props) {
  if (!fiche.premium) {
    throw new Error(
      `Cas client « ${fiche.slug} » : contenu premium manquant dans lib/cas-clients-premium.ts`,
    );
  }
  return <CasClientFichePremium fiche={fiche} />;
}
