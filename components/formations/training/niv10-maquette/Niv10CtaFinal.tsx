import { CtaVisio } from '@/components/CtaVisio';
import { OFC_CTA_SECONDARY } from '@/lib/ofc-interaction-classes';
import { NIV10_CTA_FINAL, NIV10_PDF_HREF, NIV10_PROGRAMME_PDF_CTA } from '@/lib/formation-niv10';
import { Download } from 'lucide-react';

export function Niv10CtaFinal() {
  return (
    <section
      aria-labelledby="niv10-cta-final-title"
      className="rounded-2xl bg-[#0B1F4F] px-6 py-10 text-center md:px-10"
    >
      <h2
        id="niv10-cta-final-title"
        className="font-display text-2xl font-bold text-balance text-white"
      >
        {NIV10_CTA_FINAL.title}
      </h2>
      <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/90 md:text-base">
        {NIV10_CTA_FINAL.texte}
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <CtaVisio src="formation-niv10-dev-web-final" />
        <a
          href={NIV10_PDF_HREF}
          download
          className={`${OFC_CTA_SECONDARY} inline-flex min-h-11 items-center justify-center gap-2 bg-white px-5 py-3 text-sm`}
        >
          <Download className="h-4 w-4 shrink-0" aria-hidden />
          {NIV10_PROGRAMME_PDF_CTA}
        </a>
      </div>
    </section>
  );
}
