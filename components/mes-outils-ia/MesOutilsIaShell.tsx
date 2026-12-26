'use client';

import { useCallback, useEffect, useState, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Maximize2, Minimize2, Presentation } from 'lucide-react';
import { CopyLinkButton } from '@/components/mes-outils-ia/CopyLinkButton';
import { MesOutilsIaCard } from '@/components/mes-outils-ia/MesOutilsIaCard';
import { MesOutilsIaFooter } from '@/components/mes-outils-ia/MesOutilsIaFooter';
import type { MesOutilIa } from '@/lib/mes-outils-ia/catalog';
import { MES_OUTILS_IA_PATH, MES_OUTILS_IA_PUBLIC_URL } from '@/lib/mes-outils-ia/paths';
import { SITE_BRAND_LOGO, SITE_BRAND_LOGO_IMAGE_CLASS, SITE_LOGO_TITLE } from '@/lib/photos';

export function MesOutilsIaShell({
  outils,
  children,
}: {
  outils?: MesOutilIa[];
  children?: ReactNode;
}) {
  const [presentation, setPresentation] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  const exitPresentation = useCallback(() => {
    setPresentation(false);
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => undefined);
    }
  }, []);

  const enterPresentation = useCallback(() => {
    setPresentation(true);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      // Plein écran refusé par le navigateur — le mode présentation reste actif.
    }
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape' && presentation) {
        exitPresentation();
      }
    }
    function onFullscreen() {
      setFullscreen(Boolean(document.fullscreenElement));
    }
    document.addEventListener('keydown', onKey);
    document.addEventListener('fullscreenchange', onFullscreen);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('fullscreenchange', onFullscreen);
    };
  }, [presentation, exitPresentation]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#21252C]">
      <header className="border-b border-[#F2F2F2] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="shrink-0" title={SITE_LOGO_TITLE}>
            <Image
              src={SITE_BRAND_LOGO.src}
              alt={SITE_BRAND_LOGO.alt}
              width={SITE_BRAND_LOGO.width}
              height={SITE_BRAND_LOGO.height}
              className={SITE_BRAND_LOGO_IMAGE_CLASS}
              priority
            />
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            {presentation ? null : (
              <span className="hidden rounded-full bg-[#F2F2F2] px-3 py-1.5 text-xs font-semibold text-[#21252C] sm:inline-flex">
                Lien non public
              </span>
            )}
            {presentation ? (
              <>
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#377CF3]/25 bg-white px-3 py-2 text-sm font-semibold text-[#21252C] hover:border-[#377CF3] hover:text-[#377CF3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
                >
                  {fullscreen ? (
                    <Minimize2 size={16} strokeWidth={1.75} aria-hidden />
                  ) : (
                    <Maximize2 size={16} strokeWidth={1.75} aria-hidden />
                  )}
                  <span className="hidden sm:inline">{fullscreen ? 'Quitter le plein écran' : 'Plein écran'}</span>
                </button>
                <button
                  type="button"
                  onClick={exitPresentation}
                  className="inline-flex min-h-11 items-center rounded-lg bg-[#377CF3] px-3 py-2 text-sm font-semibold text-white hover:bg-[#2D66D6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
                >
                  Quitter
                </button>
              </>
            ) : (
              <>
                <CopyLinkButton url={MES_OUTILS_IA_PUBLIC_URL} label="cette page" />
                <button
                  type="button"
                  onClick={enterPresentation}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#377CF3] px-3 py-2 text-sm font-semibold text-white hover:bg-[#2D66D6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3] sm:px-4"
                >
                  <Presentation size={16} strokeWidth={1.75} aria-hidden />
                  Mode présentation
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {children ? (
          <>
            {presentation ? null : (
              <p className="mb-4">
                <Link
                  href={MES_OUTILS_IA_PATH}
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-[#377CF3] underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#377CF3]"
                >
                  ← Retour aux outils IA BTP
                </Link>
              </p>
            )}
            {children}
          </>
        ) : (
          <>
            <div className={presentation ? 'mb-8 max-w-3xl' : 'mb-8 max-w-3xl lg:mb-10'}>
              <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[#21252C] sm:text-4xl lg:text-[2.75rem]">
                Mes <span className="text-[#377CF3]">outils IA</span> pour le BTP
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#565B62] sm:text-lg">
                Un diagnostic pour identifier vos tâches prioritaires, puis des applications pour
                rechercher des marchés, se former et gérer ses chantiers.
              </p>
            </div>

            {!outils || outils.length === 0 ? (
              <p className="rounded-[24px] bg-[#F2F2F2] px-6 py-10 text-[#565B62]">
                Aucun outil actif pour le moment.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {outils.map((outil) => (
                  <MesOutilsIaCard key={outil.id} outil={outil} presentation={presentation} />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      <MesOutilsIaFooter presentation={presentation} />
    </div>
  );
}
