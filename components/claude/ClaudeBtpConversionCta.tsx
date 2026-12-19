import { PillarConversionCta } from '@/components/pillar/PillarConversionCta';
import { CTA_RDV_LABEL } from '@/components/CtaRdv';
import { calendlyClaudeBtpGuideUrl } from '@/lib/calendly';
import { LINKS } from '@/lib/internal-links';

/**
 * Bloc conversion fin de page — CTA Calendly avec UTM bottom-cta (texte inchangé).
 */
export function ClaudeBtpConversionCta() {
  return (
    <PillarConversionCta
      titleId="formation-ofc"
      title="Formation Claude AI avec OFC"
      description={
        <>
          4 h — Qualiopi — financement possible selon éligibilité. Chat, Projets, Cowork, Code, Chrome : intra (dans vos locaux) ou en session collective,
          exclusivement en présentiel, en session collective ou dans vos locaux.
        </>
      }
      bullets={[
        'Financement Constructys selon éligibilité et barèmes en vigueur',
        'Dépôt eGestion : anticipez le dossier avant le début de session',
      ]}
      footnote="FFB Grand Paris, FFB IDF, CSFE, Le Moniteur Formations"
      primaryCta={{ href: calendlyClaudeBtpGuideUrl('bottom-cta'), label: CTA_RDV_LABEL }}
      secondaryCta={{ href: LINKS.contact, label: 'Contact formation IA appliquée au bâtiment', external: false }}
    />
  );
}
