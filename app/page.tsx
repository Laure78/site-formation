import type { Metadata } from 'next';
import { ProfileSelector } from '@/components/profils/ProfileSelector';
import { AvisAccueil } from '@/components/landing/accueil/AvisAccueil';
import { NextAvailabilityBlock } from '@/components/booking/NextAvailabilityBlock';
import {
  AccueilHeroSection,
  AccueilChoixSection,
  AccueilCasClientsSection,
} from '@/components/landing/AccueilHeroSection';
import { AccueilDocumentsBtpSection } from '@/components/landing/accueil/AccueilDocumentsBtpSection';
import {
  AccueilTerrain, AccueilEquipe, AccueilZones, AccueilFormats, AccueilSimulateurSection, AccueilVeilleAoEncart, AccueilQuestions, AccueilContact,
} from '@/components/landing/accueil/AccueilVente';
import styles from '@/components/landing/accueil/AccueilVente.module.css';
import { buildMetadata } from '@/lib/seo';
import { buildHomeFAQPageJsonLd } from '@/lib/faq';
import { JsonLd } from '@/components/JsonLd';
import { PHOTOS } from '@/lib/photos';
import { buildHomeUnifiedGraphJsonLd } from '@/lib/schema-home-unified-graph';

/** Accueil = marque + conversion — ne pas reprendre le title exact du pilier `/formation-ia-btp`. */
const HOME_META_TITLE_ABSOLUTE =
  'Laure Olivié | Formation IA BTP et maîtrise d’œuvre';
const HOME_META_DESCRIPTION =
  'Formation IA BTP en présentiel : sessions collectives à Paris 12e, intra en Île-de-France et, sur demande, à Rennes, Nantes, Lyon et Bordeaux. Prenez RDV.';

const HOME_FAQ_PAGE_JSON_LD = buildHomeFAQPageJsonLd();

export const revalidate = 3600;

const homeMetadata = buildMetadata({
  title: 'Formation IA BTP et maîtrise d’œuvre',
  description: HOME_META_DESCRIPTION,
  descriptionFinal: true,
  path: '/',
  keywords: [
    'organisme formation IA BTP',
    'Laure Olivié Qualiopi',
    'formation ChatGPT Claude BTP',
    'formatrice IA bâtiment',
    'formateur IA spécialisé BTP',
    'expert IA BTP',
    'présentiel Île-de-France',
    'formation IA Yvelines',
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
    <div className={styles.page}>
      <AccueilHeroSection />
      <AvisAccueil />
      <NextAvailabilityBlock />
      <ProfileSelector />
      <AccueilChoixSection />
      <AccueilDocumentsBtpSection />
      <AccueilCasClientsSection />
      <AccueilTerrain />
      <AccueilEquipe />
      <AccueilZones />
      <AccueilFormats />
      <AccueilSimulateurSection />
      <AccueilVeilleAoEncart />
      <AccueilQuestions />
      <AccueilContact />

      <JsonLd id="schema-home-unified-graph" schema={buildHomeUnifiedGraphJsonLd()} />
      <JsonLd id="faq-schema-home" schema={HOME_FAQ_PAGE_JSON_LD} />
    </div>
  );
}
