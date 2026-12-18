import Link from 'next/link';
import { cn } from '@/lib/cn';
import { Card } from '@/components/ui/Card';
import { OFC_CTA_PRIMARY, OFC_TYPE_H3 } from '@/lib/ofc-interaction-classes';

type TrainingCardProps = {
  href: string;
  titre: string;
  benefice: string;
  niveau?: string;
  duree: string;
  publicCible?: string;
  format?: string;
  benefices?: readonly string[];
  featured?: boolean;
  ctaLabel?: string;
  /** Libellé accessible du lien CTA (unique hors contexte visuel). */
  ctaAriaLabel?: string;
  /** Ex. « À partir de 450 € HT / participant (session collective) » */
  prixLabel?: string;
  className?: string;
  /** Niveau de titre — défaut h3 ; utiliser h4 sous un H3 de section. */
  titleAs?: 'h3' | 'h4';
};

/** Carte formation catalogue — niveau, durée, objectif, CTA. */
export function TrainingCard({
  href,
  titre,
  benefice,
  niveau,
  duree,
  publicCible,
  format,
  benefices,
  featured = false,
  ctaLabel = 'Voir le programme',
  ctaAriaLabel,
  prixLabel,
  className,
  titleAs = 'h3',
}: TrainingCardProps) {
  const TitleTag = titleAs;
  return (
    <Card
      className={cn(
        'flex flex-col p-6 sm:p-7 md:p-8',
        featured && 'border-ofc-accent/35 shadow-ofc-md ring-1 ring-ofc-accent/20',
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-ofc-accent">
        {niveau ? <span>{niveau}</span> : null}
        {niveau ? (
          <span className="text-ofc-ink-subtle" aria-hidden>
            ·
          </span>
        ) : null}
        <span className="font-medium normal-case tracking-normal text-ofc-ink-subtle">{duree}</span>
        {featured ? (
          <span className="rounded-full bg-ofc-accent-soft px-2.5 py-0.5 text-[0.65rem] font-semibold text-ofc-accent">
            Recommandé
          </span>
        ) : null}
      </div>
      <TitleTag className={`${OFC_TYPE_H3} mt-4 text-pretty`}>{titre}</TitleTag>
      <p className="mt-3 text-base leading-[1.65] text-ofc-ink-muted">{benefice}</p>
      {prixLabel ? (
        <p className="mt-4 text-sm font-semibold text-ofc-ink">{prixLabel}</p>
      ) : null}
      {publicCible || format ? (
        <dl className="mt-4 space-y-2 text-sm text-ofc-ink-muted">
          {publicCible ? (
            <div className="text-pretty">
              <dt className="font-semibold text-ofc-ink">Public</dt>
              <dd className="mt-0.5 leading-snug">{publicCible}</dd>
            </div>
          ) : null}
          {format ? (
            <div className="text-pretty">
              <dt className="font-semibold text-ofc-ink">Format</dt>
              <dd className="mt-0.5 leading-snug">{format}</dd>
            </div>
          ) : null}
        </dl>
      ) : null}
      {benefices?.length ? (
        <ul className="mt-4 space-y-2 text-sm text-ofc-ink-muted">
          {benefices.slice(0, 3).map((b) => (
            <li key={b} className="flex gap-2">
              <span className="text-ofc-accent" aria-hidden>
                ✓
              </span>
              {b}
            </li>
          ))}
        </ul>
      ) : null}
      <div className="mt-auto pt-7">
        <Link
          href={href}
          aria-label={ctaAriaLabel}
          className={`${OFC_CTA_PRIMARY} inline-flex min-h-11 w-full items-center justify-center px-5 py-3 text-sm sm:w-auto`}
        >
          {ctaLabel}
        </Link>
      </div>
    </Card>
  );
}
