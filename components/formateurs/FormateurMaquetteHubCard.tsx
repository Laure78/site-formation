import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { FormateurHubMaquettePortrait } from '@/components/formateurs/FormateurHubMaquettePortrait';
import { formateurHubCardExpertise } from '@/lib/formateurs/formateur-hub-card-specialty';
import { formateurPublicProfileHref } from '@/lib/formateurs/formateur-profile-href';
import type { FormateurProfile } from '@/lib/formateurs';

type Props = {
  formateur: FormateurProfile;
  portraitPriority?: boolean;
};

export function FormateurMaquetteHubCard({ formateur, portraitPriority = false }: Props) {
  const fullName = `${formateur.prenom} ${formateur.nom}`;
  const expertise = formateurHubCardExpertise(formateur);
  const href = formateurPublicProfileHref(formateur);
  const opensHubAnchor = href.includes('#');

  const portraitAlt =
    formateur.portrait.kind === 'photo'
      ? formateur.portrait.alt
      : `Portrait de ${fullName}, ${expertise.savoirFaire}`;

  return (
    <article
      className="flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-sm"
      aria-labelledby={`hub-card-${formateur.id}-name`}
      data-formateur-hub-card={formateur.id}
    >
      <FormateurHubMaquettePortrait
        formateurId={formateur.id}
        portrait={
          formateur.portrait.kind === 'photo'
            ? { ...formateur.portrait, alt: portraitAlt }
            : formateur.portrait
        }
        alt={portraitAlt}
        priority={portraitPriority}
      />

      <div className="flex flex-1 flex-col gap-1 px-2.5 pb-2.5 pt-2.5 sm:px-3 sm:pb-3">
        <h3
          id={`hub-card-${formateur.id}-name`}
          className="font-display text-sm font-bold leading-snug text-[#101936] text-pretty sm:text-[0.95rem]"
        >
          {fullName}
        </h3>
        <div className="space-y-0.5">
          <p className="text-xs font-semibold leading-snug text-[#101936] text-pretty sm:text-sm">
            {expertise.savoirFaire}
          </p>
          <p className="text-xs leading-snug text-slate-600 text-pretty sm:text-[0.8125rem]">
            {expertise.casUsage}
          </p>
        </div>
        <p className="mt-auto pt-2">
          <Link
            href={href}
            {...(opensHubAnchor ? { scroll: false } : {})}
            className="inline-flex min-h-10 items-center gap-1 text-xs font-semibold text-[#377CF3] underline decoration-[#377CF3]/35 underline-offset-2 hover:decoration-[#377CF3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3] sm:text-sm"
          >
            Voir le profil
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
          </Link>
        </p>
      </div>
    </article>
  );
}