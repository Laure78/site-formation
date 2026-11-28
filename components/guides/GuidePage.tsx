import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { GuideCtaVisio } from '@/components/guides/GuideCtaVisio';
import { GuideDownloadButton } from '@/components/guides/GuideDownloadButton';
import { OFC_LINK } from '@/lib/ofc-interaction-classes';
import type { SiteGuideEntry, SiteGuideId } from '@/lib/site-config';
import { siteGuideAuthorLine, siteGuideOgAlt } from '@/lib/schema/guide';

export type GuidePageSection = {
  readonly title: string;
  readonly content: ReactNode;
};

export type GuidePageFaqItem = {
  readonly question: string;
  readonly answer: ReactNode;
};

export type GuideRelatedLink = {
  readonly href: string;
  readonly label: string;
};

type GuidePageProps = {
  guide: SiteGuideEntry;
  guideId: SiteGuideId;
  enBref: string;
  sections: readonly GuidePageSection[];
  faq: readonly GuidePageFaqItem[];
  relatedLinks: readonly GuideRelatedLink[];
};

const AUTHOR_BIO =
  'Laure Olivié est la fondatrice de l’organisme de formation OFC Création d’Entreprise, certifié Qualiopi. Ex-dirigeante d’ALIA BTP, elle a 7 ans d’expérience dans le BTP et est instructrice LinkedIn Learning. Avec son équipe, elle forme les PME du BTP à l’IA, en présentiel en Île-de-France.';

export function GuidePage({ guide, guideId, enBref, sections, faq, relatedLinks }: GuidePageProps) {
  const h1 = `${guide.title} — ${guide.subtitle}`;
  const ctaClass =
    'inline-flex min-h-11 items-center justify-center rounded-[8px] bg-[#377CF3] px-8 py-3.5 text-base font-semibold text-white shadow-sm transition hover:bg-[#2f6bd4]';

  return (
    <main className="bg-white">
      <article className="ofc-section-inner mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
        <header>
          <h1 className="font-display text-3xl font-bold leading-tight text-slate-900 md:text-4xl">{h1}</h1>
          <p className="mt-3 text-sm text-slate-600">{siteGuideAuthorLine(guide)}</p>
        </header>

        <div className="mt-8 rounded-xl border border-slate-200 bg-[#F2F2F2] px-5 py-4 text-slate-800">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#377CF3]">En bref</p>
          <p className="mt-2 text-base leading-relaxed">{enBref}</p>
        </div>

        <section
          className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6 md:flex md:items-center md:gap-8"
          aria-labelledby="guide-download"
        >
          <div className="relative mx-auto aspect-[1200/630] w-full max-w-sm shrink-0 overflow-hidden rounded-lg shadow-md md:max-w-xs">
            <Image
              src={guide.ogImage}
              alt={siteGuideOgAlt(guide)}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 320px"
              priority
            />
          </div>
          <div className="mt-6 md:mt-0">
            <h2 id="guide-download" className="font-display text-xl font-bold text-slate-900">
              Téléchargement gratuit
            </h2>
            <p className="mt-2 text-slate-600">
              {guide.pages} pages · {guide.version} · PDF avec captures d&apos;écran et exemples terrain.
            </p>
            <div className="mt-5">
              <GuideDownloadButton guide={guide} guideId={guideId} />
            </div>
            <p className="mt-3 text-sm text-slate-500">Gratuit, sans inscription</p>
          </div>
        </section>

        {sections.map((section) => (
          <section key={section.title} className="mt-12">
            <h2 className="font-display text-2xl font-bold text-slate-900">{section.title}</h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-700">{section.content}</div>
          </section>
        ))}

        <div className="mt-12 rounded-2xl border border-[#377CF3]/20 bg-[#F2F2F2] px-6 py-8 text-center">
          <GuideCtaVisio src={guide.slug} className={ctaClass} />
        </div>

        <section className="mt-12" aria-labelledby="guide-faq">
          <h2 id="guide-faq" className="font-display text-2xl font-bold text-slate-900">
            Questions fréquentes
          </h2>
          <GuideFaqList faq={faq} />
        </section>

        <section className="mt-12 rounded-xl border border-slate-200 bg-white p-6" aria-labelledby="guide-author">
          <h2 id="guide-author" className="font-display text-xl font-bold text-slate-900">
            Qui a écrit ce guide ?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700">{AUTHOR_BIO}</p>
        </section>

        {relatedLinks.length > 0 ? (
          <section className="mt-12" aria-labelledby="guide-related">
            <h2 id="guide-related" className="font-display text-xl font-bold text-slate-900">
              Pour aller plus loin
            </h2>
            <ul className="mt-4 space-y-2 text-base">
              {relatedLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={OFC_LINK}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <div className="mt-12 flex justify-center pb-6">
          <GuideCtaVisio src={guide.slug} className={ctaClass} />
        </div>
      </article>
    </main>
  );
}

function GuideFaqList({ faq }: { faq: readonly GuidePageFaqItem[] }) {
  return (
    <dl className="mt-6 space-y-8">
      {faq.map((item) => (
        <div key={item.question}>
          <dt>
            <h3 className="font-display text-lg font-semibold text-slate-900">{item.question}</h3>
          </dt>
          <dd className="mt-2 text-base leading-relaxed text-slate-700">{item.answer}</dd>
        </div>
      ))}
    </dl>
  );
}