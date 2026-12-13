import type { Metadata } from 'next';
import { AccueilHeroSection } from '@/components/landing/AccueilHeroSection';
import { AccueilEnBrefSection } from '@/components/landing/accueil/AccueilEnBrefSection';
import { AccueilBandeauReassuranceSection } from '@/components/landing/accueil/AccueilBandeauReassuranceSection';
import { AccueilDiagnosticIaBtpSection } from '@/components/landing/accueil/AccueilDiagnosticIaBtpSection';
import { AccueilDeuxOffresSection } from '@/components/landing/accueil/AccueilDeuxOffresSection';
import { AccueilFormationsIaMaquetteSection } from '@/components/landing/accueil/AccueilFormationsIaMaquetteSection';
import { AccueilParcoursMetiersMaquetteSection } from '@/components/landing/accueil/AccueilParcoursMetiersMaquetteSection';
import { AccueilPositionnementTerrainSection } from '@/components/landing/accueil/AccueilPositionnementTerrainSection';
import { AccueilResultatsPourquoiSection } from '@/components/landing/accueil/AccueilResultatsPourquoiSection';
import { AccueilRessourcesGratuitesSection } from '@/components/landing/accueil/AccueilRessourcesGratuitesSection';
import { AccueilMethodeAccompagnementSection } from '@/components/landing/accueil/AccueilMethodeAccompagnementSection';
import { AccueilPreuvesConfianceSection } from '@/components/landing/accueil/AccueilPreuvesConfianceSection';
import { AccueilFaqSection } from '@/components/landing/accueil/AccueilFaqSection';
import { AccueilCtaFinalSection } from '@/components/landing/accueil/AccueilCtaFinalSection';
import { RevealShell } from '@/components/motion/RevealShell';
import { ACCUEIL_MOTION_REVEAL } from '@/components/landing/accueil/accueil-maquette-icons';
import { buildMetadata } from '@/lib/seo';
import { buildHomeFAQPageJsonLd } from '@/lib/faq';
import { JsonLd } from '@/components/JsonLd';
import { PHOTOS } from '@/lib/photos';
import { buildHomeUnifiedGraphJsonLd } from '@/lib/schema-home-unified-graph';

const HOME_META_TITLE_ABSOLUTE =
  'Formations IA BTP en Île-de-France | Laure Olivié';
const HOME_META_DESCRIPTION =
  'Formation IA pour le BTP : devis, DCE, chantier en présentiel. Inter IDF, intra dans vos locaux. Qualiopi, OPCO selon éligibilité. Réservez une visio gratuite.';

const HOME_FAQ_PAGE_JSON_LD = buildHomeFAQPageJsonLd();

export const revalidate = 3600;

const homeMetadata = buildMetadata({
  title: 'Formations IA pour le BTP',
  description: HOME_META_DESCRIPTION,
  descriptionFinal: true,
  path: '/',
  keywords: [
    'formation IA pour le BTP',
    'formation IA appliquée au bâtiment',
    'formation IA bâtiment',
    'formation IA construction',
    'formation intelligence artificielle BTP',
    'formation IA par des professionnels du BTP',
    'formatrice IA bâtiment',
    'formateur IA spécialisé BTP',
    'expert IA BTP',
    'formation IA BTP Île-de-France',
    'formation IA BTP Yvelines',
    'formation IA travaux publics',
    'formation IA entreprise du bâtiment',
    'intelligence artificielle bâtiment',
    'ChatGPT BTP',
    'devis BTP',
    'appels d\'offres BTP',
    'compte rendu chantier IA',
    'Qualiopi formation IA pour le BTP',
    'organisme de formation IA BTP',
    'organisme de formation IA bâtiment',
    'parcours métiers BTP',
  ],
  category: 'education',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  image: {
    url: PHOTOS.accueilHeroEquipeBtp.src,
    width: PHOTOS.accueilHeroEquipeBtp.width,
    height: PHOTOS.accueilHeroEquipeBtp.height,
    alt: PHOTOS.accueilHeroEquipeBtp.alt,
  },
});

export const metadata: Metadata = {
  ...homeMetadata,
  title: { absolute: HOME_META_TITLE_ABSOLUTE },
  openGraph: {
    ...homeMetadata.openGraph,
    title: HOME_META_TITLE_ABSOLUTE,
  },
  twitter: {
    ...homeMetadata.twitter,
    title: HOME_META_TITLE_ABSOLUTE,
  },
};

export default function HomePage() {
  return (
    <div className="accueil-maquette accueil-home">
      <AccueilHeroSection />
      <AccueilEnBrefSection />
      <AccueilBandeauReassuranceSection />
      <AccueilPositionnementTerrainSection />
      <AccueilDiagnosticIaBtpSection />
      <AccueilDeuxOffresSection />
      <AccueilFormationsIaMaquetteSection />
      <AccueilParcoursMetiersMaquetteSection />
      <AccueilResultatsPourquoiSection />
      <AccueilRessourcesGratuitesSection />
      <AccueilMethodeAccompagnementSection />
      <AccueilPreuvesConfianceSection />
      <AccueilFaqSection />
      <RevealShell distance={ACCUEIL_MOTION_REVEAL.distance}>
        <AccueilCtaFinalSection />
      </RevealShell>

      <JsonLd id="schema-home-unified-graph" schema={buildHomeUnifiedGraphJsonLd()} />
      <JsonLd id="faq-schema-home" schema={HOME_FAQ_PAGE_JSON_LD} />
    </div>
  );
}
