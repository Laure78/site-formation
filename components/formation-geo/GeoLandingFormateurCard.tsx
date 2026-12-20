import Link from 'next/link';
import { formateurPrimarySpecialty, type FormateurProfile } from '@/lib/formateurs';
import { formateurHubCardExpertise } from '@/lib/formateurs/formateur-hub-card-specialty';
import { formateurPublicProfileHref } from '@/lib/formateurs/formateur-profile-href';
import { getFormateurInterventionNiveaux } from '@/lib/formateurs/ia-formateurs-config';
import { formationNiveauOfficielLabel } from '@/lib/formation-niveaux-officiels';
import { FormateurPortraitView } from '@/components/formateurs/FormateurPortrait';

type Props = {
  formateur: FormateurProfile;
};

export function GeoLandingFormateurCard({ formateur }: Props) {
  const fullName = `${formateur.prenom} ${formateur.nom}`;
  const specialty = formateurPrimarySpecialty(formateur);
  const expertise = formateurHubCardExpertise(formateur);
  const href = formateurPublicProfileHref(formateur);
  const niveaux = getFormateurInterventionNiveaux(formateur);
  const portraitAlt =
    formateur.portrait.kind === 'photo'
      ? formateur.portrait.alt
      : `Portrait de ${fullName}, ${specialty}`;

  return (
    <article className="flex h-full flex-col rounded-[8px] border border-[#DAE3F0] bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.04)]">
      <div className="flex gap-4">
        <FormateurPortraitView
          portrait={
            formateur.portrait.kind === 'photo'
              ? { ...formateur.portrait, alt: portraitAlt }
              : formateur.portrait
          }
          shape="square"
        />
        <div className="min-w-0">
          <h3 className="font-display text-base font-bold text-[#0B1220]">{fullName}</h3>
          <p className="mt-1 text-sm font-medium text-[#377CF3]">{specialty}</p>
          <p className="mt-1 text-sm leading-snug text-[#42526B]">{expertise.savoirFaire}</p>
        </div>
      </div>
      {niveaux.length > 0 ? (
        <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Niveaux animés ·{' '}
          <span className="normal-case tracking-normal text-[#0B1220]">
            {niveaux.map((n) => formationNiveauOfficielLabel(n)).join(' · ')}
          </span>
        </p>
      ) : null}
      <p className="mt-auto pt-4">
        <Link
          href={href}
          className="inline-flex min-h-11 items-center justify-center rounded-[8px] bg-[#377CF3] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#2D66D6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
        >
          Découvrir le profil
        </Link>
      </p>
    </article>
  );
}
