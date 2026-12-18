import Link from 'next/link';
import { CtaDevis } from '@/components/CtaDevis';
import { CtaVisio } from '@/components/CtaVisio';
import {
  FORMATEUR_PROFILE_CLOSING_CTA_PRIMARY,
  FORMATEUR_PROFILE_CLOSING_CTA_SECONDARY,
} from '@/components/formateurs/profile/formateur-profile-section-styles';
import type { FormateurProfileClosingMode } from '@/lib/formateurs/formateur-profile-page-spec';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';

type Props = {
  headingId: string;
  closing: FormateurProfileClosingMode;
};

/** Bloc final bleu marine — formations dispo (RDV + devis) ou modules annoncés. */
export function FormateurProfileClosingMarine({ headingId, closing }: Props) {
  return (
    <section className="bg-[#081A3D] py-10 md:py-12" aria-labelledby={headingId}>
      <div className={`${OFC_SECTION_INNER} max-w-3xl text-center`}>
        <h2
          id={headingId}
          className="font-display text-2xl font-bold text-white text-pretty md:text-3xl"
        >
          {closing.title}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-white/80">
          {closing.body}
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {closing.kind === 'available' ? (
            <>
              <CtaVisio
                src={closing.visioSrc}
                className={FORMATEUR_PROFILE_CLOSING_CTA_PRIMARY}
              />
              <CtaDevis
                variant="secondary"
                className={FORMATEUR_PROFILE_CLOSING_CTA_SECONDARY}
              />
            </>
          ) : (
            <>
              <Link
                href={closing.informHref}
                className={FORMATEUR_PROFILE_CLOSING_CTA_PRIMARY}
              >
                {closing.informLabel ?? "Être informé de l'ouverture"}
              </Link>
              <Link
                href={closing.programmeHref}
                className={FORMATEUR_PROFILE_CLOSING_CTA_SECONDARY.replace(
                  '!border !border-white/80 !bg-transparent',
                  'border border-white/80 bg-transparent',
                )}
              >
                {closing.programmeLabel ?? 'Demander le programme'}
              </Link>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
