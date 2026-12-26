import Image from 'next/image';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { CopyLinkButton } from '@/components/mes-outils-ia/CopyLinkButton';
import { MesOutilsIaIconMark } from '@/components/mes-outils-ia/MesOutilsIaIcons';
import type { MesOutilIa } from '@/lib/mes-outils-ia/catalog';
import {
  MES_OUTILS_IA_DIAGNOSTIC_PATH,
  MES_OUTILS_IA_DIAGNOSTIC_PUBLIC_URL,
  isMesOutilsIaDiagnosticTool,
} from '@/lib/mes-outils-ia/paths';

export function MesOutilsIaCard({
  outil,
  presentation,
}: {
  outil: MesOutilIa;
  presentation: boolean;
}) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[24px] bg-[#F2F2F2] transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(33,37,44,0.08)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div
        className={`relative overflow-hidden bg-white ${presentation ? 'aspect-[16/9] min-h-[220px] sm:min-h-[280px]' : 'aspect-[16/10]'}`}
      >
        <Image
          src={outil.imageSrc}
          alt={outil.imageAlt}
          fill
          sizes={presentation ? '(min-width: 1024px) 33vw, 100vw' : '(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw'}
          className="object-cover object-top"
        />
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-5 sm:px-6 sm:pb-6">
        <div className="flex items-center gap-2 text-[#377CF3]">
          <MesOutilsIaIconMark name={outil.icon} className="h-4 w-4" />
          <p className="text-xs font-semibold uppercase tracking-[0.12em]">{outil.category}</p>
        </div>
        <h2 className="mt-3 text-xl font-extrabold leading-tight text-[#21252C] sm:text-[1.35rem]">
          {outil.name}
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[#565B62]">{outil.description}</p>

        <ul className="mt-4 space-y-2">
          {outil.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-sm leading-relaxed text-[#21252C]">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#377CF3]" strokeWidth={2} aria-hidden />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {outil.secondaryLinks.length > 0 && !presentation ? (
          <p className="mt-4 text-sm leading-relaxed text-[#565B62]">
            {outil.secondaryLinks.map((link, index) => (
              <span key={link.href}>
                {index > 0 ? ' · ' : null}
                <a
                  href={link.href}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="font-medium text-[#377CF3] underline-offset-2 hover:underline"
                >
                  {link.label}
                </a>
              </span>
            ))}
          </p>
        ) : null}

        <div className="mt-auto flex flex-col gap-2 pt-6 sm:flex-row">
          {isMesOutilsIaDiagnosticTool(outil) ? (
            <Link
              href={MES_OUTILS_IA_DIAGNOSTIC_PATH}
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg bg-[#377CF3] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2D66D6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
            >
              {outil.ctaLabel}
            </Link>
          ) : (
            <a
              href={outil.url}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg bg-[#377CF3] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2D66D6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
            >
              {outil.ctaLabel}
            </a>
          )}
          {presentation ? null : (
            <CopyLinkButton
              url={
                isMesOutilsIaDiagnosticTool(outil)
                  ? MES_OUTILS_IA_DIAGNOSTIC_PUBLIC_URL
                  : outil.url
              }
              label={outil.name}
            />
          )}
        </div>
      </div>
    </article>
  );
}
