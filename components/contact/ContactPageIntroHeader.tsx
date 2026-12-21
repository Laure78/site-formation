import { PublicHeroTitleText } from '@/components/layout/PublicHeroTitle';
import { Badge } from '@/components/ui/Badge';
import {
  CONTACT_PAGE_H1,
  CONTACT_PAGE_PROOF_LINE,
  CONTACT_PAGE_SUBTITLE,
} from '@/lib/contact-page-config';
import { TrainingDeliveryInfo } from '@/components/formations/TrainingDeliveryInfo';
import { PUBLIC_HERO_H1, PUBLIC_HERO_LEAD } from '@/lib/public-hero-frame';

/** En-tête contact rendu côté serveur — H1 indexable sans dépendre de `useSearchParams`. */
export function ContactPageIntroHeader() {
  return (
    <div className="min-w-0 space-y-4">
      <Badge>Contact</Badge>
      <h1
        id="contact-hero-title"
        className={PUBLIC_HERO_H1}
      >
              <PublicHeroTitleText title={CONTACT_PAGE_H1} />
            </h1>
      <p className={PUBLIC_HERO_LEAD}>{CONTACT_PAGE_SUBTITLE}</p>
      <p className="text-sm font-medium text-ofc-ink-subtle">{CONTACT_PAGE_PROOF_LINE}</p>
      <TrainingDeliveryInfo variant="inline" className="text-ofc-ink-muted" />
    </div>
  );
}
