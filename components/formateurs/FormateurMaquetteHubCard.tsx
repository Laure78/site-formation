import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { FormateurHubMaquettePortrait } from '@/components/formateurs/FormateurHubMaquettePortrait';
import { formateurHubCardSpecialty } from '@/lib/formateurs/formateur-hub-card-specialty';
import { formateurPublicProfileHref } from '@/lib/formateurs/formateur-profile-href';
import type { FormateurProfile } from '@/lib/formateurs';

type Props = {
  formateur: FormateurProfile;
  portraitPriority?: boolean;
};

export function FormateurMaquetteHubCard({ formateur, portraitPriority = false }: Props) {
  const fullName = `${formateur.prenom} ${formateur.nom}`;
  const specialty = formateurHubCardSpecialty(formateur);
  const href = formateurPublicProfileHref(formateur);
  const opensHubAnchor = href.includes('#');

  const portraitAlt =
    formateur.portrait.kind === 'photo'
      ? formateur.portrait.alt
      : `Portrait de ${fullName}, ${specialty}`;

  return (
    <article
      className="flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-sm"
      aria-labelledby={`hub-card-${formateur.id}-name`}
      data-formateur-hub-card={formateur.id}
    >
      <FormateurHubMaquettePortrait
        portrait={
          formateur.portrait.kind === 'photo'
            ? { ...formateur.portrait, alt: portraitAlt }
            : formateur.portrait
        }
        alt={portraitAlt}
        priority={portraitPriority}
      />

      <div className="flex flex-1 flex-col gap-2 px-4 pb-4 pt-4 sm:px-5 sm:pb-5">
        <h3
          id={`hub-card-${formateur.id}-name`}
          className="font-display text-lg font-bold leading-snug text-[#101936] text-pretty"
        >
          {fullName}
        </h3>
        <p className="text-sm leading-snug text-slate-600 text-pretty">{specialty}</p>
        <p className="mt-auto pt-4">
          <Link
            href={href}
            {...(opensHubAnchor ? { scroll: false } : {})}
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#377CF3] underline decoration-[#377CF3]/35 underline-offset-2 hover:decoration-[#377CF3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
          >
            Voir le profil
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
          </Link>
        </p>
      </div>
    </article>
  );
}