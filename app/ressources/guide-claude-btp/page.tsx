import { GuideClaudeBtpLandingPage } from '@/components/guides/GuideClaudeBtpLandingPage';
import { JsonLd } from '@/components/JsonLd';
import { buildGuideResourceMetadata, guideResourceMetaDescription } from '@/lib/guide-resource-metadata';
import { GUIDE_CLAUDE_BTP_FAQ, GUIDE_CLAUDE_BTP_SCHEMA_NAME } from '@/lib/guide-claude-btp-landing-content';
import { buildGuidePageGraphJsonLd } from '@/lib/schema/guide';

const H1_HEADLINE = GUIDE_CLAUDE_BTP_SCHEMA_NAME;

const META_DESCRIPTION = guideResourceMetaDescription('claude');

export const metadata = buildGuideResourceMetadata('claude');

const jsonLd = buildGuidePageGraphJsonLd({
  guideId: 'claude',
  headline: H1_HEADLINE,
  description: META_DESCRIPTION,
  faq: GUIDE_CLAUDE_BTP_FAQ,
});

export default function GuideClaudeBtpPage() {
  return (
    <>
      <JsonLd id="schema-guide-claude-btp" schema={jsonLd} />
      <GuideClaudeBtpLandingPage />
    </>
  );
}