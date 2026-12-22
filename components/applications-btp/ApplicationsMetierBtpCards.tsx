import Link from 'next/link';
import { CalendarDays, Clock3, FilePenLine, ScanText, ArrowRight } from 'lucide-react';
import { ApplicationMetierDemoLink } from '@/components/applications-btp/ApplicationMetierDemoLink';
import { ApplicationMetierPreview } from '@/components/applications-btp/ApplicationMetierPreview';
import {
  APPLICATIONS_METIER_BTP,
  APPLICATIONS_METIER_BTP_HUB,
  getApplicationsMetierBtp,
  type ApplicationMetierBtp,
  type ApplicationMetierBtpIcon,
  type ApplicationMetierBtpId,
  type DemoBtpPlacement,
} from '@/lib/applications-metier-btp';
import { OFC_CTA_PRIMARY, OFC_CTA_SECONDARY } from '@/lib/ofc-interaction-classes';

const ICONS: Record<ApplicationMetierBtpIcon, typeof Clock3> = {
  clock: Clock3,
  calendar: CalendarDays,
  'file-pen': FilePenLine,
  'scan-text': ScanText,
};

type CardsProps = {
  placement: DemoBtpPlacement;
  ids?: readonly ApplicationMetierBtpId[];
  compact?: boolean;
  headingLevel?: 'h3' | 'h4';
};

export function ApplicationsMetierBtpCards({
  placement,
  ids,
  compact = false,
  headingLevel = 'h3',
}: CardsProps) {
  const tools = ids ? getApplicationsMetierBtp(ids) : [...APPLICATIONS_METIER_BTP];
  const Heading = headingLevel;
  const gridClass = compact
    ? 'grid gap-4 sm:grid-cols-2'
    : 'grid gap-4 sm:grid-cols-2 xl:grid-cols-4';

  return (
    <ul className={gridClass}>
      {tools.map((tool) => (
        <li key={tool.id} className="min-w-0">
          <ApplicationMetierCard
            tool={tool}
            placement={placement}
            compact={compact}
            Heading={Heading}
          />
        </li>
      ))}
    </ul>
  );
}

function ApplicationMetierCard({
  tool,
  placement,
  compact,
  Heading,
}: {
  tool: ApplicationMetierBtp;
  placement: DemoBtpPlacement;
  compact: boolean;
  Heading: 'h3' | 'h4';
}) {
  const Icon = ICONS[tool.icon];

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-[#DAE3F0] bg-white p-4 shadow-sm motion-safe:transition-[border-color,box-shadow] motion-safe:duration-200 hover:border-[#377CF3] hover:shadow-md motion-reduce:transition-none md:p-5">
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#377CF3]">
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        <span className="rounded-full bg-[#EFF6FF] px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-wide text-[#1D4ED8]">
          Interactif
        </span>
      </div>
      {compact ? null : (
        <div className="mt-4">
          <ApplicationMetierPreview id={tool.id} alt={tool.previewAlt} />
        </div>
      )}
      <Heading className="mt-4 font-display text-lg font-semibold leading-snug text-[#0B1220]">
        {tool.title}
      </Heading>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-[#42526B]">{tool.description}</p>
      <ApplicationMetierDemoLink
        href={tool.href}
        toolId={tool.id}
        placement={placement}
        className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#377CF3] underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
      >
        {tool.ctaLabel}
        <ArrowRight className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden />
      </ApplicationMetierDemoLink>
    </article>
  );
}

export function ApplicationsMetierBtpHubActions({
  placement,
}: {
  placement: DemoBtpPlacement;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <ApplicationMetierDemoLink
        href={APPLICATIONS_METIER_BTP_HUB.href}
        toolId="toutes_les_demos"
        placement={placement}
        className={`${OFC_CTA_PRIMARY} inline-flex min-h-11 items-center justify-center gap-2`}
      >
        {APPLICATIONS_METIER_BTP_HUB.primaryCtaLabel}
        <ArrowRight className="h-4 w-4" aria-hidden />
      </ApplicationMetierDemoLink>
      <Link
        href={APPLICATIONS_METIER_BTP_HUB.formationHref}
        className={`${OFC_CTA_SECONDARY} inline-flex min-h-11 items-center justify-center gap-2`}
        data-demo-btp-formation=""
        data-placement={placement}
      >
        {APPLICATIONS_METIER_BTP_HUB.formationCtaLabel}
        <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
    </div>
  );
}
