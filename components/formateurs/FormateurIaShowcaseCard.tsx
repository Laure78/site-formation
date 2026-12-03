import type { ReactNode } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import {
  formateurPrimarySpecialty,
  type FormateurProfile,
} from '@/lib/formateurs';
import { getFormateurFormationsGroupedByNiveau } from '@/lib/formateurs/formateur-formations-by-niveau';
import { FORMATEUR_HUB_CARD_AVATAR_BAND } from '@/lib/formateurs/formateur-showcase-portrait';
import { formateurPublicProfileHref } from '@/lib/formateurs/formateur-profile-href';
import {
  formatFormateurZonesLabel,
  getFormateurAssignedFormationCodes,
  getFormateurInterventionNiveaux,
  getFormateurZonesIntervention,
} from '@/lib/formateurs/ia-formateurs-config';
import { formationNiveauOfficielLabel } from '@/lib/formation-niveaux-officiels';
import {
  FormateurShowcaseCardOverlayLink,
  formateurShowcaseCardInteractiveClassName,
} from '@/components/formateurs/FormateurShowcaseCardOverlayLink';
import { FormateurPortraitView } from '@/components/formateurs/FormateurPortrait';
import { cn } from '@/lib/cn';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';

type Props = {
  formateur: FormateurProfile;
  portraitPriority?: boolean;
  className?: string;
};

const MAX_SPECIALITES_INLINE = 4;

export function FormateurIaShowcaseCard({
  formateur,
  portraitPriority = false,
  className,
}: Props) {
  const fullName = `${formateur.prenom} ${formateur.nom}`;
  const specialty = formateurPrimarySpecialty(formateur);
  const portraitAlt =
    formateur.portrait.kind === 'photo'
      ? formateur.portrait.alt
      : `Portrait de ${fullName}, ${specialty}`;
  const specialitesLine = formateur.specialites.slice(0, MAX_SPECIALITES_INLINE).join(' · ');
  const href = formateurPublicProfileHref(formateur);
  const opensHubAnchor = href.includes('#');
  const niveaux = getFormateurInterventionNiveaux(formateur);
  const zonesLabel = formatFormateurZonesLabel(getFormateurZonesIntervention(formateur));
  const formationCount = getFormateurAssignedFormationCodes(formateur).length;
  const grouped = getFormateurFormationsGroupedByNiveau(formateur);
  const accordionLabel = `Voir les ${formationCount} formations animées`;
  const detailsId = `showcase-${formateur.id}-formations-panel`;

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm cursor-pointer',
        'motion-safe:transition-[transform,box-shadow,border-color] motion-safe:duration-200',
        'motion-safe:hover:-translate-y-1 motion-safe:hover:border-[#377CF3]/25 motion-safe:hover:shadow-lg',
        className,
      )}
      aria-labelledby={`showcase-${formateur.id}-name`}
      data-formateur-ia-card={formateur.id}
      data-formateur-niveaux={niveaux.join(',')}
      data-formateur-zones={getFormateurZonesIntervention(formateur).join(',')}
      data-formateur-formations={getFormateurAssignedFormationCodes(formateur).join(',')}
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
        <p className="mt-1.5 text-sm font-semibold leading-snug text-[#377CF3] text-pretty line-clamp-3">
          {specialty}
        </p>

        <p className="mt-3 text-sm leading-snug text-slate-600 text-pretty line-clamp-4">
          {formateur.parcours}
        </p>

        {specialitesLine ? (
          <p
            className="mt-3 border-l-[3px] border-[#F59E0B] pl-3 text-sm leading-snug text-slate-600 text-pretty"
            aria-label={`Domaines d’expertise — ${fullName}`}
          >
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Expertise ·{' '}
            </span>
            {specialitesLine}
          </p>
        ) : null}

        <CardMetaRow label="Niveaux d’intervention">
          <ul className="mt-1.5 flex flex-wrap gap-1.5">
            {niveaux.map((n) => (
              <li key={n}>
                <span className="inline-flex rounded-md bg-[#EAF3FF] px-2 py-0.5 text-xs font-semibold text-[#377CF3]">
                  {formationNiveauOfficielLabel(n)}
                </span>
              </li>
            ))}
          </ul>
        </CardMetaRow>

        {zonesLabel ? (
          <CardMetaRow label="Zones d’intervention">
            <p className="mt-1 text-sm leading-snug text-slate-700 text-pretty">{zonesLabel}</p>
          </CardMetaRow>
        ) : null}

        <CardMetaRow label="Formations">
          <p className="mt-1 text-sm font-semibold text-slate-800">
            {formationCount} formation{formationCount > 1 ? 's' : ''} animée
            {formationCount > 1 ? 's' : ''}
          </p>
        </CardMetaRow>

        {grouped.length > 0 ? (
          <details
            className={`group/details mt-3 border-t border-slate-200/90 pt-3 ${formateurShowcaseCardInteractiveClassName()}`}
          >
            <summary
              className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-semibold text-[#377CF3] marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3] [&::-webkit-details-marker]:hidden"
            >
              <span>{accordionLabel}</span>
              <ChevronDown
                className="h-4 w-4 shrink-0 motion-safe:transition-transform motion-safe:group-open/details:rotate-180"
                aria-hidden
              />
            </summary>
            <div
              id={detailsId}
              className="mt-3 space-y-4 border-l border-slate-200 pl-3"
              role="region"
              aria-label={`Formations animées par ${fullName}`}
            >
              {grouped.map((group) => (
                <div key={group.niveau}>
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    {group.label}
                  </p>
                  <ul className="mt-2 space-y-2">
                    {group.links.map((item) => (
                      <li key={item.key} className="min-w-0">
                        <Link
                          href={item.href}
                          className={`${OFC_LINK} text-sm font-medium leading-snug text-[#101936] text-pretty`}
                        >
                          {item.titre}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </details>
        ) : null}

        {formateur.portrait.kind === 'initials' ? (
          <p className="mt-3 rounded-lg border border-amber-200/80 bg-amber-50 px-3 py-2 text-xs text-amber-950">
            Portrait professionnel à venir.
          </p>
        ) : null}

        <div className={`mt-auto pt-5 ${formateurShowcaseCardInteractiveClassName()}`}>
          <Link
            href={href}
            {...(opensHubAnchor ? { scroll: false } : {})}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#377CF3] px-4 py-2.5 text-sm font-semibold text-white shadow-sm motion-safe:transition-[background-color,transform] motion-safe:duration-200 motion-safe:hover:bg-[#2d6ad8] motion-safe:scale-[1.01] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
          >
            Découvrir son profil
          </Link>
        </div>
      </div>
    </article>
  );
}

function CardMetaRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mt-3">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
      {children}
    </div>
  );
}
