import { getFormateursHubProfiles } from '@/lib/formateurs';
import type { FormateurProfile } from '@/lib/formateurs';
import { formateurPublicProfileHref } from '@/lib/formateurs/formateur-profile-href';
import { FormateurShowcaseCard } from '@/components/formateurs/FormateurShowcaseCard';
import { LINKS } from '@/lib/internal-links';
import Link from 'next/link';
import { OFC_LINK, OFC_TYPE_H2 } from '@/lib/ofc-interaction-classes';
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
      className={ofcSectionClasses({ tone: 'muted', size: 'compact', divide: true })}
      aria-labelledby="formateur-autres-profiles-heading"
    >
      <div className={`${OFC_SECTION_INNER} max-w-6xl`}>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="formateur-autres-profiles-heading" className={OFC_TYPE_H2}>
            Découvrir les autres formateurs
          </h2>
          <Link href={LINKS.formateurs} className={`${OFC_LINK} text-sm font-semibold`}>
            Voir tous nos formateurs
          </Link>
        </div>
        <ul className="mt-8 grid list-none grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {peers.slice(0, 4).map((f, index) => (
            <li key={f.id} className="min-w-0">
              <FormateurShowcaseCard formateur={f} portraitPriority={index < 2} />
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