/** Coquille SSR — bande logos (contenu animé chargé au scroll). */
export function ClientsLogosMarqueePlaceholder() {
  return (
    <section
      className="scroll-mt-24 border-y border-[#E6E5E1] bg-white"
      aria-labelledby="clients-logos-heading"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-stretch gap-4 px-4 py-6 sm:px-8 sm:py-7 md:flex-row md:items-center md:gap-10">
        <p
          id="clients-logos-heading"
          className="shrink-0 whitespace-nowrap text-center font-mono text-[0.7rem] font-medium uppercase leading-4 tracking-[0.08em] text-slate-500 md:text-left md:text-xs"
        >
          Ils nous font confiance
        </p>
        <div
          className="flex min-h-10 min-w-0 flex-1 items-center justify-center rounded-md border border-dashed border-slate-200/90 bg-slate-50/60"
          aria-hidden
        >
          <span className="text-xs text-slate-400">Logos partenaires</span>
        </div>
      </div>
    </section>
  );
}
