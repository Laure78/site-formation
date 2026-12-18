import Link from 'next/link';
import { CalendarDays } from 'lucide-react';
import { TrainingSection } from '@/components/formations/training/TrainingSection';
import { CtaVisio } from '@/components/CtaVisio';
import { CATALOGUE_EFFECTIF_MIN_NIVEAU_2 } from '@/data/formations';
import { SITE_SIEGE_LIEU_COURT } from '@/lib/site-config';
import {
  formatSessionDateFr,
  getCataloguePublicSessionsForSlug,
} from '@/lib/catalogue-public-sessions';

type Props = {
  formationSlug: string;
};

/**
 * Prochaine session collective MOE — Paris 12e ou fallback visio pour caler une date.
 */
export async function FormationMoeNextInterSessionBlock({ formationSlug }: Props) {
  const sessions = await getCataloguePublicSessionsForSlug(formationSlug);
  const next = sessions[0];

  const sectionTitle = next
    ? 'Prochaine session collective à Paris 12e'
    : 'Sessions collectives et intra : nous contacter';

  return (
    <TrainingSection
      id="prochaine-session-moe"
      title={sectionTitle}
      tone="white"
      icon={CalendarDays}
    >
      {next ? (
        <p className="text-base leading-relaxed text-slate-700">
          Prochaine date ouverte :{' '}
          <strong className="text-slate-900">{formatSessionDateFr(next.sessionEndsOn)}</strong> —{' '}
          {SITE_SIEGE_LIEU_COURT}, sessions collectives en présentiel. Inscription via la section
          «&nbsp;Sessions et inscription&nbsp;» ou{' '}
          <Link href="/contact" className="font-medium text-[#377CF3] underline hover:no-underline">
            demande de devis
          </Link>
          .
        </p>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-6">
          <p className="text-base leading-relaxed text-slate-700">
            Session intra possible dès {CATALOGUE_EFFECTIF_MIN_NIVEAU_2} participants — demandez une date.
          </p>
          <div className="mt-4">
            <CtaVisio src="fiche-moe-date" variant="primary" />
          </div>
        </div>
      )}
    </TrainingSection>
  );
}