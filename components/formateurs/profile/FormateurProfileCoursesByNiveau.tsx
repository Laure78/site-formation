import Link from 'next/link';
import { Clock, Euro } from 'lucide-react';
import type { FormationNiveau } from '@/data/formations';
import { formationHref, getFormationByCode } from '@/data/formations';
import type { FormateurProfile } from '@/lib/formateurs';
import { FormateurProfileSectionHeading } from '@/components/formateurs/profile/FormateurProfileSectionHeading';
import {
  getFormateurCatalogueRefsByNiveau,
  getFormateurDisplayNiveaux,
} from '@/lib/formateurs/formateur-catalogue-by-niveau';
import { getFormateurFormationLinks } from '@/lib/formateurs';
import { OFC_LINK, OFC_TYPE_BODY } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER, ofcSectionClasses } from '@/lib/ofc-section-classes';
import { formationNiveauOfficielLabel } from '@/lib/formation-niveaux-officiels';
import {
  libelleTarifParticipantCatalogue,
  TARIF_PARTICIPANT_NIV01_HT,
  TARIF_PARTICIPANT_NIV02_HT,
  TARIF_PARTICIPANT_NIV10_14H_HT,
} from '@/lib/tarifs-catalogue-participant';

const NIVEAU_HEADER_CLASS: Record<FormationNiveau, string> = {
  1: 'bg-[#EAF3FF] text-[#101936]',
  2: 'bg-[#377CF3] text-white',
  3: 'bg-[#101936] text-white',
};

const NIVEAU_DUREE: Record<FormationNiveau, string> = {
  1: '4 h',
  2: '7 h',
  3: '14 h',
};

const NIVEAU_TARIF_HT: Record<FormationNiveau, number> = {
  1: TARIF_PARTICIPANT_NIV01_HT,
  2: TARIF_PARTICIPANT_NIV02_HT,
  3: TARIF_PARTICIPANT_NIV10_14H_HT,
};

type Props = {
  formateur: FormateurProfile;
  sectionId: string;
  headingId: string;
  title: string;
  intro: string;
};

export function FormateurProfileCoursesByNiveau({
  formateur,
  sectionId,
  headingId,
  title,
  intro,
}: Props) {
  const at = new Date();
  const byNiveau = getFormateurCatalogueRefsByNiveau(formateur, at);
  const niveaux = getFormateurDisplayNiveaux(formateur).filter((n) => byNiveau[n].length > 0);
  const linksByCode = new Map(getFormateurFormationLinks(formateur, at).map((l) => [l.code, l]));

  if (niveaux.length === 0) return null;

  const gridCols =
    niveaux.length === 1
      ? 'lg:grid-cols-1 lg:max-w-md'
      : niveaux.length === 2
        ? 'lg:grid-cols-2'
        : 'lg:grid-cols-3';

  return (
    <section
      id={sectionId}
      className={ofcSectionClasses({ tone: 'muted', size: 'compact', divide: true })}
      aria-labelledby={headingId}
    >
      <div className={`${OFC_SECTION_INNER} max-w-6xl`}>
        <FormateurProfileSectionHeading id={headingId}>{title}</FormateurProfileSectionHeading>
        <p className={`${OFC_TYPE_BODY} mt-4 max-w-3xl text-ofc-ink-muted`}>{intro}</p>

        <ul className={`mt-10 grid list-none gap-6 ${gridCols}`}>
          {niveaux.map((niveau) => {
            const refs = byNiveau[niveau];
            const tarifLabel = libelleTarifParticipantCatalogue(NIVEAU_TARIF_HT[niveau]);
            return (
              <li
                key={niveau}
                className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm"
              >
                <div className={`px-4 py-3 ${NIVEAU_HEADER_CLASS[niveau]}`}>
                  <p className="font-display text-base font-bold">{formationNiveauOfficielLabel(niveau)}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium opacity-95">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-4 w-4 shrink-0" aria-hidden />
                      {NIVEAU_DUREE[niveau]}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Euro className="h-4 w-4 shrink-0" aria-hidden />
                      {tarifLabel} HT / participant
                    </span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <ul className="space-y-3 text-sm text-slate-700">
                    {refs.map((code) => {
                      const formation = getFormationByCode(code);
                      const link = linksByCode.get(code);
                      if (!formation || !link) return null;
                      return (
                        <li key={code} className="min-w-0">
                          <Link
                            href={formationHref(formation)}
                            className={`${OFC_LINK} font-medium leading-snug text-[#101936] text-pretty`}
                          >
                            {formation.titre}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                  {refs.length === 1 && refs[0] ? (
                    <p className="mt-4">
                      <Link
                        href={formationHref(getFormationByCode(refs[0])!)}
                        className={`${OFC_LINK} text-sm font-semibold`}
                      >
                        Voir le programme →
                      </Link>
                    </p>
                  ) : (
                    <p className="mt-auto pt-4 text-xs text-slate-500">
                      Chaque fiche du catalogue détaille le programme officiel.
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}