import { Bot } from 'lucide-react';
import { FormateurProfileSectionHeading } from '@/components/formateurs/profile/FormateurProfileSectionHeading';
import type {
  FormateurProfileOutilSpec,
  FormateurProfilePedagogieCardSpec,
} from '@/lib/formateurs/formateur-profile-page-spec';
import { OFC_TYPE_BODY, OFC_TYPE_H2 } from '@/lib/ofc-interaction-classes';
import { OFC_SECTION_INNER, ofcSectionClasses } from '@/lib/ofc-section-classes';

type Props = {
  sectionId?: string;
  outils?: {
    headingId: string;
    title: string;
    intro?: string;
    items: readonly FormateurProfileOutilSpec[];
    secondaryTitle?: string;
    secondaryItems?: readonly FormateurProfileOutilSpec[];
  };
  pedagogie?: {
    headingId: string;
    title: string;
    cards?: readonly FormateurProfilePedagogieCardSpec[];
    items?: readonly string[];
    asideNote?: string;
  };
};

export function FormateurProfileOutilsPedagogieSection({
  sectionId,
  outils,
  pedagogie,
}: Props) {
  const hasOutils = Boolean(outils && outils.items.length > 0);
  const hasPedagogie = Boolean(
    pedagogie &&
      ((pedagogie.cards && pedagogie.cards.length > 0) ||
        (pedagogie.items && pedagogie.items.length > 0)),
  );

  if (!hasOutils && !hasPedagogie) return null;

  const dual = hasOutils && hasPedagogie;

  return (
    <section
      id={sectionId}
      className={`${ofcSectionClasses({ tone: 'white', size: 'compact' })}${sectionId ? ' scroll-mt-[calc(var(--site-header-height,4rem)+0.5rem)]' : ''}`}
      aria-labelledby={outils?.headingId ?? pedagogie?.headingId}
    >
      <div className={`${OFC_SECTION_INNER} max-w-6xl`}>
        <div className={dual ? 'grid gap-12 lg:grid-cols-2' : undefined}>
          {hasOutils && outils ? (
            <div>
              <h2 id={outils.headingId} className={OFC_TYPE_H2}>
                {outils.title}
              </h2>
              {outils.intro ? (
                <p className={`${OFC_TYPE_BODY} mt-3 text-ofc-ink-muted`}>{outils.intro}</p>
              ) : null}
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {outils.items.map((outil) => (
                  <li
                    key={outil.label}
                    className="rounded-2xl border border-[#DAE3F0] bg-[#F5F9FF] px-4 py-3.5 shadow-sm"
                  >
                    <p className="flex items-center gap-2 font-display text-base font-bold text-[#101936]">
                      {outil.label === 'ChatGPT' || outil.label === 'Claude' || outil.label === 'Claude AI' ? (
                        <Bot className="h-4 w-4 text-[#377CF3]" aria-hidden />
                      ) : null}
                      {outil.label}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{outil.hint}</p>
                  </li>
                ))}
              </ul>
              {outils.secondaryTitle && outils.secondaryItems?.length ? (
                <>
                  <h3 className="mt-10 font-display text-lg font-bold text-[#101936]">
                    {outils.secondaryTitle}
                  </h3>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {outils.secondaryItems.map((outil) => (
                      <li
                        key={outil.label}
                        className="rounded-2xl border border-dashed border-[#DAE3F0] bg-white px-4 py-3.5"
                      >
                        <p className="font-display text-base font-bold text-[#101936]">
                          {outil.label}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">{outil.hint}</p>
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
            </div>
          ) : null}

          {hasPedagogie && pedagogie ? (
            <div>
              <FormateurProfileSectionHeading id={pedagogie.headingId}>
                {pedagogie.title}
              </FormateurProfileSectionHeading>
              {pedagogie.cards?.length ? (
                <ul className="mt-6 grid gap-4">
                  {pedagogie.cards.map((card) => (
                    <li
                      key={card.key}
                      className="rounded-2xl border border-[#DAE3F0] bg-white px-5 py-4 shadow-sm"
                    >
                      <h3 className="font-display text-base font-bold text-[#101936]">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.body}</p>
                    </li>
                  ))}
                </ul>
              ) : null}
              {pedagogie.items?.length ? (
                <ul className="mt-6 list-disc space-y-2 pl-5 text-sm text-slate-600 md:text-base">
                  {pedagogie.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {pedagogie.asideNote ? (
                <p className="mt-6 rounded-xl border border-[#377CF3]/20 bg-[#EAF3FF] px-4 py-3 text-sm leading-relaxed text-[#101936]">
                  {pedagogie.asideNote}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
