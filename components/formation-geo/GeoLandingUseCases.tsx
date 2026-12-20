import Link from 'next/link';
import {
  ClipboardList,
  FileSearch,
  FolderKanban,
  HardHat,
  PenLine,
  Sparkles,
} from 'lucide-react';
import type { GeoLandingUseCase, GeoLandingUseCaseIcon } from '@/lib/geo-landing-config';
import { OFC_LINK, OFC_TYPE_H2, OFC_TYPE_LEAD } from '@/lib/ofc-interaction-classes';
import { OFC_SEC, OFC_SECTION_INNER } from '@/lib/ofc-section-classes';

const ICONS: Record<GeoLandingUseCaseIcon, typeof FileSearch> = {
  ao: FileSearch,
  devis: PenLine,
  chantier: HardHat,
  moe: ClipboardList,
  admin: FolderKanban,
  assistants: Sparkles,
};

type Props = {
  items: readonly GeoLandingUseCase[];
  heading: string;
  intro: string;
};

export function GeoLandingUseCases({ items, heading, intro }: Props) {
  return (
    <section
      id="cas-usage"
      className={`${OFC_SEC.white} scroll-mt-[calc(var(--site-header-height)+0.75rem)]`}
      aria-labelledby="geo-cas-usage-titre"
    >
      <div className={OFC_SECTION_INNER}>
        <h2 id="geo-cas-usage-titre" className={OFC_TYPE_H2}>
          {heading}
        </h2>
        <p className={`mt-3 max-w-3xl ${OFC_TYPE_LEAD}`}>{intro}</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <li
                key={item.id}
                className="flex h-full flex-col rounded-[8px] border border-[#DAE3F0] bg-white p-5 shadow-[0_4px_18px_rgba(15,23,42,0.04)]"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] bg-[#EFF6FF] text-[#377CF3]">
                  <Icon className="h-5 w-5" aria-hidden strokeWidth={1.75} />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-[#0B1220]">{item.title}</h3>
                <ul className="mt-3 flex-1 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-[#42526B]">
                  {item.examples.map((example) => (
                    <li key={example}>{example}</li>
                  ))}
                </ul>
                <p className="mt-4">
                  <Link href={item.href} className={OFC_LINK}>
                    {item.linkLabel}
                  </Link>
                </p>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-sm text-slate-600">
          L’IA prépare, le professionnel du BTP valide. Ces exemples sont pédagogiques : ils ne
          décrivent pas une statistique d’activité locale.
        </p>
      </div>
    </section>
  );
}
