import { GuideChatgptBtpLandingPage } from '@/components/guides/GuideChatgptBtpLandingPage';
import { JsonLd } from '@/components/JsonLd';
import { buildGuideResourceMetadata, guideResourceMetaDescription } from '@/lib/guide-resource-metadata';
import { GUIDE_CHATGPT_BTP_FAQ } from '@/lib/guide-chatgpt-btp-landing-content';
import { buildGuidePageGraphJsonLd } from '@/lib/schema/guide';
import { GUIDES } from '@/lib/site-config';

const guide = GUIDES.chatgpt;
const META_DESCRIPTION = guideResourceMetaDescription('chatgpt');

export const metadata = buildGuideResourceMetadata('chatgpt');

const jsonLd = buildGuidePageGraphJsonLd({
  guideId: 'chatgpt',
  headline: `${guide.title} : ${guide.subtitle}`,
  description: META_DESCRIPTION,
  faq: GUIDE_CHATGPT_BTP_FAQ,
});

export default function GuideChatgptBtpPage() {
  return (
    <>
      <JsonLd id="schema-guide-chatgpt-btp" schema={jsonLd} />
      <GuideChatgptBtpLandingPage />
    </>
  );
}