import { DatesLieuxAlerteForm } from '@/components/dates-lieux/DatesLieuxAlerteForm';
import { CtaDevis } from '@/components/CtaDevis';
import { contactDevisHref } from '@/lib/contact-href';

type Props = {
  formationOptions: { slug: string; title: string }[];
  showDevis?: boolean;
};

export function DatesLieuxAlerteBlock({ formationOptions, showDevis = false }: Props) {
  return (
    <section
      id="etre-prevenu"
      className="scroll-mt-24"
      aria-labelledby="dates-lieux-alerte-h2"
    >
      <div className="mx-auto max-w-[80rem] ofc-px py-12 lg:py-16">
        <div className="mx-auto max-w-2xl rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm md:p-8">
          <h2 id="dates-lieux-alerte-h2" className="font-display text-2xl font-bold text-[#101936]">
            Être prévenu de la prochaine session
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Indiquez la formation souhaitée et votre email. Nous vous préviendrons dès qu’une session
            collective en présentiel à Paris 12e sera publiée.
          </p>
          <div className="mt-6">
            <DatesLieuxAlerteForm formationOptions={formationOptions} />
          </div>
          {showDevis ? (
            <div className="mt-6 border-t border-slate-100 pt-6">
              <CtaDevis
                href={contactDevisHref({ src: 'dates-et-lieux' })}
                className="inline-flex min-h-11 items-center justify-center rounded-[8px] px-5 py-2.5 text-sm font-semibold"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
