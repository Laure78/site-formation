import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  formateurPrimarySpecialty,
  getFormateurModuleLinks,
  type FormateurProfile,
} from '@/lib/formateurs';
import { getFormateurProfileComputedStats } from '@/lib/formateurs/formateur-profile-computed-stats';
import {
  formatFormateurZonesLabel,
  getFormateurInterventionNiveaux,
  getFormateurZonesIntervention,
} from '@/lib/formateurs/ia-formateurs-config';
import { formationNiveauOfficielLabel } from '@/lib/formation-niveaux-officiels';
import { FORMATEUR_HUB_CARD_AVATAR_BAND } from '@/lib/formateurs/formateur-showcase-portrait';
import { formateurPublicProfileHref } from '@/lib/formateurs/formateur-profile-href';
import { FormateurShowcaseAnimatedFormations } from '@/components/formateurs/FormateurShowcaseAnimatedFormations';
import {
  FormateurShowcaseCardOverlayLink,
  formateurShowcaseCardInteractiveClassName,
} from '@/components/formateurs/FormateurShowcaseCardOverlayLink';
import { FormateurPortraitView } from '@/components/formateurs/FormateurPortrait';
import { cn } from '@/lib/cn';

type Props = {
  formateur: FormateurProfile;
  portraitPriority?: boolean;
};

const MAX_SPECIALITES_INLINE = 4;


/** Carte formateur — photo en tête, style landing /formateurs (maquette). */
export function FormateurShowcaseCard({ formateur, portraitPriority = false }: Props) {
  const fullName = `${formateur.prenom} ${formateur.nom}`;
  const specialty = formateurPrimarySpecialty(formateur);
  const portraitAlt =
    formateur.portrait.kind === 'photo'
      ? formateur.portrait.alt
      : `Portrait de ${fullName}, ${specialty}`;
  const specialitesLine = formateur.specialites.slice(0, MAX_SPECIALITES_INLINE).join(' · ');
  const href = formateurPublicProfileHref(formateur);
  const opensHubAnchor = href.includes('#');
  const stats = getFormateurProfileComputedStats(formateur);
  const niveaux = getFormateurInterventionNiveaux(formateur);
  const zonesLabel = formatFormateurZonesLabel(getFormateurZonesIntervention(formateur));
  const moduleCount = getFormateurModuleLinks(formateur, { includeOuverture2027: true }).length;

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm cursor-pointer',
        'motion-safe:transition-[transform,box-shadow,border-color] motion-safe:duration-200',
        'motion-safe:hover:-translate-y-1 motion-safe:hover:border-[#377CF3]/25 motion-safe:hover:shadow-lg',
      )}
      aria-labelledby={`showcase-${formateur.id}-name`}
    >
      <FormateurShowcaseCardOverlayLink
        href={href}
        fullName={fullName}
        opensHubAnchor={opensHubAnchor}
      />
      <div className={FORMATEUR_HUB_CARD_AVATAR_BAND}>
        <FormateurPortraitView
          portrait={
            formateur.portrait.kind === 'photo'
              ? { ...formateur.portrait, alt: portraitAlt }
              : formateur.portrait
          }
          shape="circle"
          size="sm"
          priority={portraitPriority}
          className="shadow-md ring-2 ring-white motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3
          id={`showcase-${formateur.id}-name`}
          className="font-display text-lg font-bold leading-snug text-[#101936] text-pretty"
        >
          {fullName}
        </h3>
        <p className="mt-1.5 text-sm font-semibold leading-snug text-[#377CF3] text-pretty line-clamp-2">
          {specialty}
        </p>
        {specialitesLine ? (
          <p
            className="mt-3 border-l-[3px] border-[#F59E0B] pl-3 text-sm leading-snug text-slate-600 text-pretty line-clamp-3"
            aria-label={`Spécialités — ${fullName}`}
          >
            {specialitesLine}
          </p>
        ) : null}
        <p className="mt-3 text-sm leading-snug text-slate-600 text-pretty line-clamp-4">
          {formateur.parcours}
        </p>

        {niveaux.length > 0 ? (
          <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Niveaux ·{' '}
            <span className="normal-case text-slate-700">
              {niveaux.map((n) => formationNiveauOfficielLabel(n)).join(' · ')}
            </span>
          </p>
        ) : moduleCount > 0 ? (
          <p className="mt-3 text-sm font-semibold text-slate-800">
            {moduleCount} module{moduleCount > 1 ? 's' : ''} parcours métiers
          </p>
        ) : null}

        {zonesLabel ? (
          <p className="mt-2 text-sm text-slate-700 text-pretty">{zonesLabel}</p>
        ) : (
          <p className="mt-2 text-sm text-slate-700">Île-de-France</p>
        )}

        <p className="mt-2 text-sm font-semibold text-slate-800">{stats.formationCountLabel}</p>
        <div className={formateurShowcaseCardInteractiveClassName()}>
          <FormateurShowcaseAnimatedFormations formateur={formateur} />
        </div>
        <div className={`mt-auto pt-5 ${formateurShowcaseCardInteractiveClassName()}`}>
          <Link
            href={href}
            {...(opensHubAnchor ? { scroll: false } : {})}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#377CF3] px-4 py-2.5 text-sm font-semibold text-white shadow-sm motion-safe:transition-[background-color,transform] motion-safe:duration-200 motion-safe:hover:bg-[#2d6ad8] motion-safe:scale-[1.01] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
          >
            Découvrir le profil
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}
