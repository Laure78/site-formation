import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { createPageMetadata, SITE_CONFIG } from '@/lib/seo';
import { PHOTOS } from '@/lib/photos';
import { FormationsCatalogueMaquetteHero } from '@/components/formations/catalogue-2027/FormationsCatalogueMaquetteHero';
import { FormationsIaDisponibles } from '@/components/formations/catalogue-2027/FormationsIaDisponibles';
import { FormationsCatalogueMenuiserieBanner } from '@/components/formations/catalogue-2027/FormationsCatalogueMenuiserieBanner';
import { FormationsCatalogueMethodePedagogique } from '@/components/formations/catalogue-2027/FormationsCatalogueMethodePedagogique';
import { FormationsCatalogueModalitesBar } from '@/components/formations/catalogue-2027/FormationsCatalogueModalitesBar';
import { FormationsCatalogueEntrepriseCompact } from '@/components/formations/catalogue-2027/FormationsCatalogueEntrepriseCompact';
import { FormationsCatalogueFormateursTeaser } from '@/components/formations/catalogue-2027/FormationsCatalogueFormateursTeaser';
import { FormationsCatalogueFinancementEncadre } from '@/components/formations/catalogue-2027/FormationsCatalogueFinancementEncadre';
import { FormationsContact2027Deferred } from '@/components/formations/catalogue-2027/FormationsContact2027Deferred';
import { FormationsCatalogueConversionRdv } from '@/components/formations/catalogue-2027/FormationsCatalogueConversionRdv';
import { FormationsCatalogueFaqSection } from '@/components/formations/catalogue-2027/FormationsCatalogueFaqSection';
import { FormationsCatalogueTerrainBar } from '@/components/formations/catalogue-2027/FormationsCatalogueTerrainBar';
import { FormationsCatalogueBottomCta } from '@/components/formations/catalogue-2027/FormationsCatalogueBottomCta';
import { buildFormationsPageUnifiedGraphJsonLd } from '@/lib/schema-formations-page-graph';
import Link from 'next/link';
import { LINKS } from '@/lib/internal-links';
import { FormationsCatalogueMobileBarDeferred } from '@/components/formations/catalogue-2027/FormationsCatalogueMobileBarDeferred';
import { GuideIaBtpEncart } from '@/components/guides/GuideIaBtpEncart';
import { FormationCostCalculatorSection } from '@/components/simulateur-cout/FormationCostCalculatorSection';
import { TrustLogosBand } from '@/components/landing/TrustLogosBand';

const baseUrl = SITE_CONFIG.url.replace(/\/$/, '');

const CATALOGUE_TITLE = 'Catalogue des formations IA BTP | Laure Olivié';
const CATALOGUE_DESCRIPTION =
  'Catalogue IA BTP : devis, AO et chantier en présentiel. Intra dans vos locaux, sessions collectives en Île-de-France. Qualiopi. Visio découverte.';

export const revalidate = 3600;

export const metadata: Metadata = {
  ...createPageMetadata({
    title: CATALOGUE_TITLE,
    titleAbsolute: CATALOGUE_TITLE,
    description: CATALOGUE_DESCRIPTION,
    descriptionFinal: true,
    path: '/formations',
    appendAuthorSuffix: false,
    openGraphTitle: CATALOGUE_TITLE,
    openGraphDescription: CATALOGUE_DESCRIPTION,
    keywords: [
      'formation IA pour le BTP',
      'catalogue formation IA BTP',
      'formation IA Île-de-France',
      'ChatGPT BTP',
      'Claude AI BTP',
    ],
    image: {
      url: PHOTOS.formationsCatalogueHero2026.src,
      width: PHOTOS.formationsCatalogueHero2026.width,
      height: PHOTOS.formationsCatalogueHero2026.height,
      alt: PHOTOS.formationsCatalogueHero2026.alt,
    },
  }),
  alternates: {
    canonical: `${baseUrl}/formations`,
    languages: { 'fr-FR': `${baseUrl}/formations` },
  },
};

export default function FormationsPage() {
  return (
    <>
      <JsonLd id="schema-formations-page-graph" schema={buildFormationsPageUnifiedGraphJsonLd()} />
      <FormationsCatalogueMaquetteHero />

      <div className="mx-auto max-w-[80rem] space-y-12 ofc-px pb-10 pt-8 md:space-y-14 lg:pb-12">
        <p className="text-center text-sm text-slate-600">
          <Link href={LINKS.datesEtLieux} className="font-semibold text-[#377CF3] hover:underline">
            Dates et lieux des sessions collectives
          </Link>
          {' '}
          — présentiel en Île-de-France.
        </p>
        <FormationsIaDisponibles />
        <section aria-labelledby="catalogue-simulateur-title">
          <h2 id="catalogue-simulateur-title" className="sr-only">
            Simulateur de tarif
          </h2>
          <FormationCostCalculatorSection variant="full" />
        </section>
        <TrustLogosBand />
        <FormationsCatalogueTerrainBar />

        <div className="space-y-10 rounded-2xl border border-dashed border-[#E2E8F0] bg-[#FAFBFC] p-5 sm:p-6 md:space-y-12 md:p-8">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.1em] text-slate-500">
            Compléments d’information
          </p>
          <FormationsCatalogueMenuiserieBanner />
          <FormationsCatalogueMethodePedagogique />
          <FormationsCatalogueModalitesBar />
          <FormationsCatalogueEntrepriseCompact />
          <FormationsCatalogueFormateursTeaser />
          <FormationsCatalogueFinancementEncadre />

          <div className="grid gap-8 lg:grid-cols-[minmax(0,340px)_1fr] lg:items-start lg:gap-10">
            <FormationsCatalogueConversionRdv />
            <FormationsCatalogueFaqSection />
          </div>
        </div>

        <FormationsContact2027Deferred formationHint={null} />

        <GuideIaBtpEncart variant="guide-ia-btp-gratuit" />
      </div>

      <FormationsCatalogueBottomCta />

      <FormationsCatalogueMobileBarDeferred />
    </>
  );
}