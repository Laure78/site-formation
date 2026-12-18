import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { FormationNiveau } from '@/data/formations';
import { formationHref, getFormationByCode } from '@/data/formations';
import { FormateurProfileSectionHeading } from '@/components/formateurs/profile/FormateurProfileSectionHeading';
import type { FormateurProfile } from '@/lib/formateurs';
import {
  getFormateurCatalogueRefsByNiveau,
  getFormateurDisplayNiveaux,
} from '@/lib/formateurs/formateur-catalogue-by-niveau';
import { getFormateurFormationLinks } from '@/lib/formateurs';
import { formationNiveauOfficielLabel } from '@/lib/formation-niveaux-officiels';
import { OFC_LINK, OFC_TYPE_BODY } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER, ofcSectionClasses } from '@/lib/ofc-section-classes';
import {
  libelleTarifParticipantCatalogue,
  TARIF_PARTICIPANT_NIV01_HT,
  TARIF_PARTICIPANT_NIV02_HT,
  TARIF_PARTICIPANT_NIV10_14H_HT,
} from '@/lib/tarifs-catalogue-participant';

const NIVEAU_BADGE: Record<FormationNiveau, string> = {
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

export function FormateurChristopheCatalogueGrid({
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

  const cards = niveaux.flatMap((niveau) =>
    byNiveau[niveau]
      .map((code) => {
        const formation = getFormationByCode(code);
        const link = linksByCode.get(code);
        if (!formation || !link) return null;
        return { niveau, formation, link };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null),
  );

  return (
    <section
      id={sectionId}
      className={ofcSectionClasses({ tone: 'muted', size: 'compact', divide: true })}
      aria-labelledby={headingId}
    >
      <div className={`${OFC_SECTION_INNER} max-w-6xl`}>
        <FormateurProfileSectionHeading id={headingId}>{title}</FormateurProfileSectionHeading>
        <p className={`${OFC_TYPE_BODY} mt-4 max-w-3xl text-ofc-ink-muted`}>{intro}</p>

        <ul className="mt-10 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ niveau, formation, link }) => {
            const href = formationHref(formation);
            const tarifLabel = libelleTarifParticipantCatalogue(NIVEAU_TARIF_HT[niveau]);
            return (
              <li key={link.code}>
                <article className="flex h-full flex-col rounded-2xl border border-[#DAE3F0] bg-white p-5 shadow-sm">
                  <span
                    className={`inline-flex w-fit rounded-md px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] ${NIVEAU_BADGE[niveau]}`}
                  >
                    {formationNiveauOfficielLabel(niveau)}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-[#101936] text-pretty">
                    {formation.titre}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    {NIVEAU_DUREE[niveau]} · {tarifLabel}
                  </p>
                  <p className="mt-auto pt-4">
                    <Link
                      href={href}
                      className={`${OFC_LINK} inline-flex items-center gap-1.5 text-sm font-semibold`}
                    >
                      Voir le programme
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                  </p>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
