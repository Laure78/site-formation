import Link from 'next/link';
import { CalendarDays } from 'lucide-react';
import { TrainingSection } from '@/components/formations/training/TrainingSection';
import { TRAINING_ANCHOR } from '@/lib/training-fiche-nav';
import { LINKS } from '@/lib/internal-links';
import { OFC_CTA_PRIMARY, OFC_CTA_SECONDARY } from '@/lib/ofc-interaction-classes';
import {
  formatSessionDateFr,
  getCataloguePublicSessionsForSlug,
  type CataloguePublicSession,
} from '@/lib/catalogue-public-sessions';
import { trainingDevisHref } from '@/lib/training-page-helpers';
import { CtaDevis } from '@/components/CtaDevis';
import { SITE_FORMATION_MODALITE_ENCART } from '@/lib/site-config';

type Props = {
  formationTitle: string;
  formationSlug: string;
  /** Sans enveloppe de section — déjà placé dans un volet. */
  embedded?: boolean;
};

function SessionRow({ session, formationTitle }: { session: CataloguePublicSession; formationTitle: string }) {
  const contactHref = `${LINKS.contact}?objet=inscription&formation=${encodeURIComponent(formationTitle)}&message=${encodeURIComponent(`Inscription session du ${formatSessionDateFr(session.sessionEndsOn)}`)}`;

  return (
    <li className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="font-semibold text-slate-900">{formatSessionDateFr(session.sessionEndsOn)}</p>
        <p className="mt-1 text-sm text-slate-600">{SITE_FORMATION_MODALITE_ENCART}</p>
      </div>
      <Link
        href={contactHref}
        className={`${OFC_CTA_PRIMARY} inline-flex min-h-11 shrink-0 items-center justify-center px-5 py-2.5 text-sm`}
      >
        S&apos;inscrire
      </Link>
    </li>
  );
}

/**
 * Sessions collectives — dates issues du LMS (`courses.session_ends_on`) lorsqu’elles sont publiées.
 */
export async function TrainingSessionsSection({
  formationTitle,
  formationSlug,
  embedded = false,
}: Props) {
  const sessions = await getCataloguePublicSessionsForSlug(formationSlug);
  const devisHref = trainingDevisHref(formationTitle);

  const body = (
    <>
      {sessions.length > 0 ? (
        <ul className="space-y-3">
          {sessions.map((s) => (
            <SessionRow key={s.courseId} session={s} formationTitle={formationTitle} />
          ))}
        </ul>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center">
          <p className="text-base text-slate-700">
            Aucune date de session collective publiée pour le moment. Demandez un devis pour convenir
            d&apos;une session collective ou intra dans votre entreprise.
          </p>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <CtaDevis href={devisHref} className={`${OFC_CTA_SECONDARY} inline-flex min-h-11 px-5 py-2.5 text-sm`} />
          </div>
        </div>
      )}
    </>
  );

  if (embedded) {
    return <div id={TRAINING_ANCHOR.sessions}>{body}</div>;
  }

  return (
    <TrainingSection
      id={TRAINING_ANCHOR.sessions}
      title="Sessions et inscription"
      description="Dates en présentiel en Île-de-France — inscription après confirmation des places."
      tone="white"
      icon={CalendarDays}
    >
      {body}
    </TrainingSection>
  );
}
