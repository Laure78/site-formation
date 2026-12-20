import { CtaDevis } from '@/components/CtaDevis';
import { CtaVisio } from '@/components/CtaVisio';
import { OFC_SECTION_INNER } from '@/lib/ofc-section-classes';

type Props = {
  lead: string;
  devisHref: string;
  campaign: string;
};

export function GeoLandingFinalCta({ lead, devisHref, campaign }: Props) {
  return (
    <section className="bg-[#081A3D]" aria-labelledby="geo-cta-final-titre">
      <div className={`${OFC_SECTION_INNER} py-10 md:py-12`}>
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="geo-cta-final-titre"
            className="font-display text-2xl font-bold leading-snug text-white text-balance md:text-[1.75rem]"
          >
            Formez vos équipes du BTP à l’intelligence artificielle
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 md:text-base">
            {lead}
          </p>
          <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <CtaDevis
              href={devisHref}
              className="!bg-white !text-[#081A3D] hover:!bg-slate-100"
            />
            <CtaVisio
              src={`${campaign}-fin`}
              variant="secondary"
              className="!border-white/70 !bg-transparent !text-white hover:!bg-white/10"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
