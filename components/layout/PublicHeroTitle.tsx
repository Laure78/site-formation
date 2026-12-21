import type { ReactNode } from 'react';
import { splitPublicHeroTitle } from '@/lib/public-hero-title';
import { PUBLIC_HERO_H1 } from '@/lib/public-hero-frame';
import { cn } from '@/lib/cn';

type PublicHeroTitleTextProps = {
  title: string;
  accent?: string;
};

/** Texte du H1 : seconde phrase en bleu OFC, comme `/cas-clients`. */
export function PublicHeroTitleText({ title, accent }: PublicHeroTitleTextProps) {
  const parts = splitPublicHeroTitle(title, accent);
  return (
    <>
      {parts.before}
      {parts.accent ? <span className="text-[#377CF3]">{parts.accent}</span> : null}
      {parts.after}
    </>
  );
}

type PublicHeroTitleProps = PublicHeroTitleTextProps & {
  id?: string;
  className?: string;
  children?: ReactNode;
};

/** H1 public homogène — typo et accent du hero `/cas-clients`. */
export function PublicHeroTitle({
  title,
  accent,
  id,
  className,
  children,
}: PublicHeroTitleProps) {
  return (
    <h1 id={id} className={cn(PUBLIC_HERO_H1, className)}>
      {children ?? <PublicHeroTitleText title={title} accent={accent} />}
    </h1>
  );
}
