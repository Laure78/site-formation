import type { ReactNode } from 'react';
import { RevealShell } from '@/components/motion/RevealShell';
import { cn } from '@/lib/cn';
import { Section } from '@/components/ui/Section';
import { OFC_TYPE_H2 } from '@/lib/ofc-interaction-classes';
import { ACCUEIL_MOTION_REVEAL } from '@/components/landing/accueil/accueil-maquette-icons';

type AccueilMaquetteSectionProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  id?: string;
  'aria-labelledby'?: string;
  tone?: 'white' | 'muted' | 'canvas';
};

/** Section accueil — rythme compact maquette (sans mesh / filets). */
export function AccueilMaquetteSection({
  children,
  className,
  innerClassName,
  id,
  'aria-labelledby': ariaLabelledBy,
  tone = 'white',
}: AccueilMaquetteSectionProps) {
  return (
    <Section
      id={id}
      aria-labelledby={ariaLabelledBy}
      tone={tone}
      size="compact"
      className={cn('ofc-section--divide-0 ofc-section--mesh-0 accueil-maquette__section', className)}
      innerClassName={cn('accueil-maquette__inner px-4 sm:px-6 lg:px-8', innerClassName)}
    >
      {children}
    </Section>
  );
}

type AccueilMaquetteHeadingProps = {
  id: string;
  title: string;
  description?: string;
  /** Label type mister-ia (`/ Catalogue`) — décoratif. */
  eyebrow?: string;
  align?: 'center' | 'start';
};

export function AccueilMaquetteEyebrow({ children }: { children: string }) {
  return (
    <p className="ofc-eyebrow mb-3 text-[#8190A8]">
      <span className="font-semibold text-[#377CF3]" aria-hidden>
        /
      </span>
      {children}
    </p>
  );
}

export function AccueilMaquetteHeading({
  id,
  title,
  description,
  eyebrow,
  align = 'center',
}: AccueilMaquetteHeadingProps) {
  const isStart = align === 'start';
  return (
    <RevealShell
      as="header"
      className={isStart ? 'max-w-3xl text-left' : 'mx-auto max-w-2xl text-center'}
      distance={ACCUEIL_MOTION_REVEAL.distance}
    >
      {eyebrow ? (
        <AccueilMaquetteEyebrow>{eyebrow}</AccueilMaquetteEyebrow>
      ) : null}
      <h2
        id={id}
        className={`${OFC_TYPE_H2} font-semibold tracking-tight text-[#081A3D] ${
          isStart
            ? 'text-[clamp(1.625rem,1.15rem+1.4vw,2.5rem)] leading-[1.18] md:font-medium'
            : 'text-xl font-extrabold md:text-2xl'
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`mt-3 max-w-xl text-base leading-relaxed text-ofc-ink-muted ${isStart ? '' : 'mx-auto'}`}>
          {description}
        </p>
      ) : null}
    </RevealShell>
  );
}
