import { Badge } from '@/components/ui/Badge';
import {
  CONTACT_PAGE_H1,
  CONTACT_PAGE_PROOF_LINE,
  CONTACT_PAGE_SUBTITLE,
} from '@/lib/contact-page-config';
import { TrainingDeliveryInfo } from '@/components/formations/TrainingDeliveryInfo';
import { OFC_TYPE_LEAD } from '@/lib/ofc-interaction-classes';

/** En-tête contact rendu côté serveur — H1 indexable sans dépendre de `useSearchParams`. */
export function ContactPageIntroHeader() {
  return (
    <div className="min-w-0 space-y-4">
      <Badge>Contact</Badge>
      <h1
        id="contact-hero-title"
        className="font-display text-[clamp(1.65rem,2.8vw,2.35rem)] font-bold leading-[1.12] tracking-tight text-ofc-ink"
      >
        {CONTACT_PAGE_H1}
      </h1>
      <p className={`${OFC_TYPE_LEAD} max-w-xl text-base text-ofc-ink-muted`}>{CONTACT_PAGE_SUBTITLE}</p>
      <p className="text-sm font-medium text-ofc-ink-subtle">{CONTACT_PAGE_PROOF_LINE}</p>
      <TrainingDeliveryInfo variant="inline" className="text-ofc-ink-muted" />
    </div>
  );
}
