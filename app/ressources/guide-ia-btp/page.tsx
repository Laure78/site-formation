import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { GuideIaBtpLandingPage } from '@/components/guides/GuideIaBtpLandingPage';
import {
  GUIDE_IA_BTP,
  GUIDE_IA_BTP_META_DESCRIPTION,
  GUIDE_IA_BTP_META_TITLE,
  GUIDE_IA_BTP_PATH,
} from '@/lib/guide-ia-btp';
import { buildGuideIaBtpPageGraphJsonLd } from '@/lib/schema-guide-ia-btp-jsonld';
import { createPageMetadata, SITE_CONFIG } from '@/lib/seo';

const baseUrl = SITE_CONFIG.url.replace(/\/$/, '');
const canonical = `${baseUrl}${GUIDE_IA_BTP_PATH}`;

export const metadata: Metadata = {
  ...createPageMetadata({
    title: GUIDE_IA_BTP_META_TITLE,
    titleAbsolute: GUIDE_IA_BTP_META_TITLE,
    description: GUIDE_IA_BTP_META_DESCRIPTION,
    descriptionFinal: true,
    path: GUIDE_IA_BTP_PATH,
    appendAuthorSuffix: false,
    openGraphType: 'article',
    openGraphTitle: GUIDE_IA_BTP_META_TITLE,
    openGraphDescription: GUIDE_IA_BTP_META_DESCRIPTION,
    article: {
      publishedTime: `${GUIDE_IA_BTP.datePublished}T12:00:00.000Z`,
      modifiedTime: `${GUIDE_IA_BTP.dateModified}T12:00:00.000Z`,
      author: 'Laure Olivié',
      section: 'Ressources IA BTP',
    },
    image: {
      url: GUIDE_IA_BTP.ogPath,
      width: GUIDE_IA_BTP.ogWidth,
      height: GUIDE_IA_BTP.ogHeight,
      alt: GUIDE_IA_BTP.ogAlt,
    },
    robots: { index: true, follow: true },
    keywords: [
      'guide IA BTP',
      'prompts ChatGPT BTP',
      'IA bâtiment',
      'formation IA BTP Île-de-France',
    ],
  }),
  alternates: {
    canonical,
    languages: { 'fr-FR': canonical },
  },
};

const jsonLd = buildGuideIaBtpPageGraphJsonLd();

export default function GuideIaBtpPage() {
  return (
    <>
      <JsonLd id="schema-guide-ia-btp" schema={jsonLd} />
      <GuideIaBtpLandingPage />
    </>
  );
}
