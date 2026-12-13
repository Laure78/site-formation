import { getFormateursHubProfiles } from '@/lib/formateurs';
import type { FormateurProfile } from '@/lib/formateurs';
import { formateurPublicProfileHref } from '@/lib/formateurs/formateur-profile-href';
import { FormateurMaquetteHubCard } from '@/components/formateurs/FormateurMaquetteHubCard';
import { FormateurProfileSectionHeading } from '@/components/formateurs/profile/FormateurProfileSectionHeading';
import { LINKS } from '@/lib/internal-links';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER, ofcSectionClasses } from '@/lib/ofc-section-classes';

function sortFormateursNeutre(list: readonly FormateurProfile[]): FormateurProfile[] {
  return [...list].sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));
}

type Props = {
  currentFormateurId: string;
};

export function FormateurProfileOtherTrainersSection({ currentFormateurId }: Props) {
  const peers = sortFormateursNeutre(getFormateursHubProfiles()).filter(
    (f) => f.id !== currentFormateurId,
  );
  if (peers.length === 0) return null;

  return (
    <section
      className={`${ofcSectionClasses({ tone: 'muted', size: 'compact', divide: true })} bg-[#F8FAFC]`}
      aria-labelledby="formateur-autres-profiles-heading"
    >
      <div className={`${OFC_SECTION_INNER} max-w-6xl`}>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <FormateurProfileSectionHeading id="formateur-autres-profiles-heading">
            Découvrir les autres formateurs
          </FormateurProfileSectionHeading>
          <Link
            href={LINKS.formateurs}
            className={`${OFC_LINK} inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold`}
          >
            Voir tous nos formateurs
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <ul className="mt-8 grid list-none grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {peers.slice(0, 4).map((f, index) => (
            <li key={f.id} className="min-w-0">
              <FormateurMaquetteHubCard formateur={f} portraitPriority={index < 2} />
            </li>
          ))}
        </ul>
        <p className="sr-only">
          Profils :{' '}
          {peers.map((f) => `${f.prenom} ${f.nom} (${formateurPublicProfileHref(f)})`).join(' · ')}
        </p>
      </div>
    </section>
  );
}
