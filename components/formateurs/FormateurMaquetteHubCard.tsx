import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { FormateurHubMaquettePortrait } from '@/components/formateurs/FormateurHubMaquettePortrait';
import { formateurHubCardExpertise } from '@/lib/formateurs/formateur-hub-card-specialty';
import { formateurPublicProfileHref } from '@/lib/formateurs/formateur-profile-href';
import type { FormateurProfile } from '@/lib/formateurs';
import { isIaHubFormateurId } from '@/lib/formateurs/ia-formateurs-config';

type Props = {
  formateur: FormateurProfile;
  portraitPriority?: boolean;
};

function formateurTypeLabel(formateur: FormateurProfile): string {
  if (formateur.id === 'laure-olivie') return 'Formatrice IA BTP';
  if (isIaHubFormateurId(formateur.id)) return 'Formateur IA BTP';
  return 'Formateur métier BTP';
}

export function FormateurMaquetteHubCard({ formateur, portraitPriority = false }: Props) {
  const fullName = `${formateur.prenom} ${formateur.nom}`;
  const expertise = formateurHubCardExpertise(formateur);
  const href = formateurPublicProfileHref(formateur);
  const opensHubAnchor = href.includes('#');
  const typeLabel = formateurTypeLabel(formateur);

  const portraitAlt =
    formateur.portrait.kind === 'photo'
      ? formateur.portrait.alt
      : `Portrait de ${fullName}, ${expertise.savoirFaire}`;

  return (
    <article
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#DAE3F0] bg-white shadow-sm motion-safe:transition-[transform,box-shadow,border-color] motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:hover:border-[#377CF3]/35 motion-safe:hover:shadow-md motion-reduce:transition-none"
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

      <div className="flex flex-1 flex-col gap-1.5 px-4 pb-4 pt-3.5 sm:px-5 sm:pb-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#377CF3]">
          {typeLabel}
        </p>
        <h3
          id={`hub-card-${formateur.id}-name`}
          className="font-display text-base font-bold leading-snug text-[#101936] text-pretty sm:text-[1.0625rem]"
        >
          {fullName}
        </h3>
        <div className="space-y-1">
          <p className="text-sm font-semibold leading-snug text-[#101936] text-pretty">
            {expertise.savoirFaire}
          </p>
          <p className="text-sm leading-snug text-slate-600 text-pretty">
            {expertise.casUsage}
          </p>
        </div>
        <p className="mt-auto pt-3">
          <Link
            href={href}
            {...(opensHubAnchor ? { scroll: false } : {})}
            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[#377CF3] underline decoration-[#377CF3]/35 underline-offset-2 hover:decoration-[#377CF3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
          >
            Découvrir son profil
            <ArrowUpRight
              className="h-3.5 w-3.5 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              aria-hidden
            />
          </Link>
        </p>
      </div>
    </article>
  );
}
