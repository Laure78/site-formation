import Link from 'next/link';
import { FormateurPortraitView } from '@/components/formateurs/FormateurPortrait';
import { TrainingSection } from '@/components/formations/training/TrainingSection';
import {
  getFormateursForFormationCode,
  type FormateurProfile,
} from '@/lib/formateurs';
import { LINKS } from '@/lib/internal-links';
import { TRAINING_ANCHOR } from '@/lib/training-fiche-nav';
import { formateurPublicProfileHref } from '@/lib/formateurs/formateur-profile-href';
import {
  formatFormateurZonesLabel,
  getFormateurZonesIntervention,
} from '@/lib/formateurs/ia-formateurs-config';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';

type Props = {
  /** Code catalogue NIV-* de la fiche. */
  formationCode: string;
  title?: string;
  /** Sans enveloppe de section — déjà placé dans un volet. */
  embedded?: boolean;
};

function IntervenantRow({ formateur }: { formateur: FormateurProfile }) {
  const fullName = `${formateur.prenom} ${formateur.nom}`;
  const zones = formatFormateurZonesLabel(getFormateurZonesIntervention(formateur));
  return (
    <div className="grid items-start gap-6 sm:grid-cols-[minmax(0,6.5rem)_minmax(0,1fr)] sm:gap-8">
      <div className="mx-auto sm:mx-0">
        <FormateurPortraitView portrait={formateur.portrait} size="md" />
      </div>
      <div className="min-w-0">
        <p className="font-display text-base font-bold text-ofc-ink md:text-lg">{fullName}</p>
        <p className="mt-1 text-sm font-medium text-ofc-accent">{formateur.intitule}</p>
        {zones ? (
          <p className="mt-2 text-sm text-ofc-ink-muted">
            <span className="font-semibold text-ofc-ink">Zones :</span> {zones}
          </p>
        ) : null}
        <p className="mt-4 text-sm">
          <Link href={formateurPublicProfileHref(formateur)} className={OFC_LINK}>
            Découvrir son profil
          </Link>
        </p>
      </div>
    </div>
  );
}

/**
 * Bloc intervenant(s) sur fiche formation.
 * Public : formateurs pouvant animer le programme (sans affectation session).
 */
export function FormateurIntervenantBlock({
  formationCode,
  title = 'Les formateurs qui peuvent animer cette formation',
  embedded = false,
}: Props) {
  const formateurs = getFormateursForFormationCode(formationCode);
  if (formateurs.length === 0) return null;

  const body = (
    <>
      <p className="mb-8 text-sm leading-relaxed text-ofc-ink-muted">
        Selon les dates et lieux, l’un de ces intervenants peut animer votre session — confirmation
        lors de la planification, sans engagement sur une affectation précise à l’avance.
      </p>
      <ul className="space-y-10">
        {formateurs.map((f) => (
          <li key={f.id}>
            <IntervenantRow formateur={f} />
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm">
        <Link href={LINKS.formateurs} className={OFC_LINK}>
          Nos formateurs
        </Link>
      </p>
    </>
  );

  if (embedded) return body;

  return (
    <TrainingSection id={TRAINING_ANCHOR.formateurs} title={title} tone="white">
      {body}
    </TrainingSection>
  );
}