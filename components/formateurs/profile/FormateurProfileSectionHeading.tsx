import type { ReactNode } from 'react';
import { OFC_TYPE_H2 } from '@/lib/ofc-interaction-classes';
import { cn } from '@/lib/cn';

type Props = {
  id?: string;
  children: ReactNode;
  className?: string;
};

export function FormateurProfileSectionHeading({ id, children, className }: Props) {
  return (
    <h2
      id={id}
      className={cn('flex items-center gap-3 text-pretty', OFC_TYPE_H2, className)}
    >
      <span className="h-8 w-1 shrink-0 rounded-full bg-[#377CF3]" aria-hidden />
      <span>{children}</span>
    </h2>
  );
}