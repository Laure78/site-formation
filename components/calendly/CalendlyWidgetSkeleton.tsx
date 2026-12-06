import type { CSSProperties } from 'react';
import { CALENDLY_INLINE_DEFAULT_HEIGHT_PX } from '@/lib/calendly-embed-config';

type CalendlyWidgetSkeletonProps = {
  heightPx?: number;
  containerStyle?: CSSProperties;
  className?: string;
};

/** Placeholder SSR — sans texte « Chargement… » (crawlers et no-JS). */
export function CalendlyWidgetSkeleton({
  heightPx = CALENDLY_INLINE_DEFAULT_HEIGHT_PX,
  containerStyle,
  className = '',
}: CalendlyWidgetSkeletonProps) {
  const minHeight = containerStyle?.minHeight ?? containerStyle?.height ?? heightPx;

  return (
    <div
      className={`animate-pulse overflow-hidden rounded-xl border border-slate-200 bg-slate-100/90 ${className}`.trim()}
      style={{ minHeight, ...containerStyle }}
      aria-busy="true"
      aria-label="Agenda de réservation"
    >
      <div className="flex h-full min-h-[inherit] flex-col gap-3 p-4">
        <div className="h-4 w-2/5 max-w-[12rem] rounded bg-slate-200/90" />
        <div className="grid flex-1 grid-cols-7 gap-2">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="rounded-md bg-slate-200/80" />
          ))}
        </div>
        <div className="space-y-2">
          <div className="h-3 w-full rounded bg-slate-200/70" />
          <div className="h-3 w-4/5 rounded bg-slate-200/70" />
        </div>
      </div>
    </div>
  );
}