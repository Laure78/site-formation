import Link from 'next/link';
import { Calendar, Download } from 'lucide-react';
import { CtaVisio } from '@/components/CtaVisio';
import { CtaDevis } from '@/components/CtaDevis';
import { CTA_RECEVOIR_PROGRAMME_LABEL, CTA_VOIR_PROGRAMME_PDF_LABEL } from '@/lib/cta-programme-label';
import { contactDevisHref } from '@/lib/contact-href';
import { cn } from '@/lib/cn';
import { OFC_CTA_PRIMARY, OFC_CTA_SECONDARY } from '@/lib/ofc-interaction-classes';
import { trainingDevisHref } from '@/lib/training-page-helpers';

type Props = {
  formationTitle: string;
  pdfHref?: string;
  /** Suivi GA4 — query `?src=` (ex. `formation-niv02-ao-hero`). */
  ctaSrc?: string;
  className?: string;
  /** Libellé court pour la barre sticky mobile. */
  programmeShortLabel?: string;
  /** Encadré format court : bouton programme seul (réf. IA appels d’offres). */
  variant?: 'full' | 'programme-only';
  /** Hero catalogue : visio + programme (défaut), programme + devis, ou devis + PDF (IA appels d’offres). */
  ctaMode?: 'visio-programme' | 'programme-devis' | 'devis-programme' | 'devis-visio';
  /** Libellé du bouton PDF — défaut : « Télécharger le programme ». */
  programmeCtaLabel?: string;
};

/**
 * CTA hero catalogue — « Prendre RDV » + « Télécharger le programme » (réf. IA appels d’offres).
 */
export function TrainingFormationHeroActions({
  formationTitle,
  pdfHref,
  ctaSrc = 'formation-catalogue-unspecified',
  className,
  programmeShortLabel = 'Programme',
  variant = 'full',
  ctaMode = 'visio-programme',
  programmeCtaLabel = CTA_RECEVOIR_PROGRAMME_LABEL,
}: Props) {
  const programmeButton = pdfHref ? (
    <a
      href={pdfHref}
      download
      className={`${OFC_CTA_SECONDARY} inline-flex min-h-11 w-full items-center justify-center gap-2 px-5 py-3 sm:w-auto`}
    >
      <Download className="h-4 w-4 shrink-0" aria-hidden />
      <span className="hidden sm:inline">{programmeCtaLabel}</span>
      <span className="sm:hidden">{programmeShortLabel}</span>
    </a>
  ) : (
    <Link
      href={contactDevisHref({ formation: formationTitle })}
      className={`${OFC_CTA_SECONDARY} inline-flex min-h-11 w-full items-center justify-center gap-2 px-5 py-3 sm:w-auto`}
    >
      <Download className="h-4 w-4 shrink-0" aria-hidden />
      <span className="hidden sm:inline">{programmeCtaLabel}</span>
      <span className="sm:hidden">{programmeShortLabel}</span>
    </Link>
  );

  if (variant === 'programme-only') {
    return <div className={cn('flex', className)}>{programmeButton}</div>;
  }

  if (ctaMode === 'devis-visio') {
    return (
      <div className={cn('flex flex-col gap-3 sm:flex-row sm:flex-wrap', className)}>
        <CtaDevis
          href={trainingDevisHref(formationTitle)}
          className={`${OFC_CTA_PRIMARY} inline-flex min-h-11 w-full items-center justify-center px-5 py-3 sm:w-auto`}
        />
        <CtaVisio
          src={ctaSrc}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 px-5 py-3 sm:w-auto"
          leadingAdornment={<Calendar className="h-4 w-4 shrink-0" aria-hidden />}
        />
      </div>
    );
  }

  if (ctaMode === 'devis-programme') {
    const pdfButton = pdfHref ? (
      <a
        href={pdfHref}
        download
        className={`${OFC_CTA_SECONDARY} inline-flex min-h-11 w-full items-center justify-center gap-2 px-5 py-3 sm:w-auto`}
      >
        <Download className="h-4 w-4 shrink-0" aria-hidden />
        {CTA_VOIR_PROGRAMME_PDF_LABEL}
      </a>
    ) : (
      programmeButton
    );
    return (
      <div className={cn('flex flex-col gap-3 sm:flex-row sm:flex-wrap', className)}>
        <CtaDevis
          href={trainingDevisHref(formationTitle)}
          className={`${OFC_CTA_PRIMARY} inline-flex min-h-11 w-full items-center justify-center px-5 py-3 sm:w-auto`}
        />
        {pdfButton}
        <CtaVisio
          src={ctaSrc}
          variant="inline"
          className="inline-flex min-h-11 items-center justify-center px-2 py-2 text-sm"
          leadingAdornment={<Calendar className="h-4 w-4 shrink-0" aria-hidden />}
        />
      </div>
    );
  }

  if (ctaMode === 'programme-devis') {
    return (
      <div className={cn('flex flex-col gap-3 sm:flex-row sm:flex-wrap', className)}>
        {programmeButton}
        <CtaDevis
          href={trainingDevisHref(formationTitle)}
          className={`${OFC_CTA_PRIMARY} inline-flex min-h-11 w-full items-center justify-center px-5 py-3 sm:w-auto`}
        />
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col gap-3 sm:flex-row sm:flex-wrap', className)}>
      <CtaVisio
        src={ctaSrc}
        className="inline-flex min-h-11 w-full items-center justify-center gap-2 px-5 py-3 sm:w-auto"
        leadingAdornment={<Calendar className="h-4 w-4 shrink-0" aria-hidden />}
      />
      {programmeButton}
    </div>
  );
}
