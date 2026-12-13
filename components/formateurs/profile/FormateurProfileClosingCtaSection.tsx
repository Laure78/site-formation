import Link from 'next/link';
import type { ReactNode } from 'react';
import { FORMATEUR_PROFILE_ACCENT_CTA } from '@/components/formateurs/profile/formateur-profile-section-styles';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';

type Props = {
  headingId: string;
  title: string;
  body: string;
  /** Bouton conversion principal (souvent visio). */
  primaryCta?: ReactNode;
  /** Bouton secondaire (souvent devis). */
  secondaryCta?: ReactNode;
  /** @deprecated Préférer primaryCta + secondaryCta */
  visioCta?: ReactNode;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function FormateurProfileClosingCtaSection({
  headingId,
  title,
  body,
  primaryCta,
  secondaryCta,
  visioCta,
  secondaryHref,
  secondaryLabel,
}: Props) {
  const legacyPrimary = visioCta;
  const legacySecondary =
    secondaryHref && secondaryLabel ? (
      <Link
        href={secondaryHref}
        className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/80 bg-transparent px-6 py-2.5 text-base font-semibold text-white hover:bg-white/10"
      >
        {secondaryLabel}
      </Link>
    ) : null;

  return (
    <section className={FORMATEUR_PROFILE_ACCENT_CTA} aria-labelledby={headingId}>
      <div className={`${OFC_SECTION_INNER} max-w-6xl px-4 sm:px-6 lg:px-8`}>
        <div className="relative overflow-hidden rounded-2xl bg-[#377CF3]">
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-25"
            aria-hidden
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120' fill='none'%3E%3Cpath d='M0 60h120M60 0v120' stroke='%23ffffff' stroke-width='0.5'/%3E%3C/svg%3E")`,
            }}
          />
          <div className="relative mx-auto max-w-3xl px-6 py-8 text-center text-white md:px-10 md:py-10">
            <h2 id={headingId} className="font-display text-2xl font-bold text-pretty md:text-3xl">
              {title}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-white/90">{body}</p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
              {primaryCta ?? legacyPrimary}
              {secondaryCta ?? legacySecondary}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
